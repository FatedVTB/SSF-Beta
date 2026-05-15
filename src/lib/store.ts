import { useEffect, useState, useCallback } from "react";
import {
  type Aspect, type Flaw, type SetLog, type TrueName,
  migrateAspect, migrateFlaw, migrateTrueName, upgradeAspect,
} from "./game";
import type { Memory } from "./memories";

export type Profile = {
  name: string;
  height: number;
  weight: number;
  trainingType: string;
  yearsTraining: number;
  constitution: string;
};

export type Workout = {
  id: string;
  date: number;
  day: string;
  sets: SetLog[];
  shardsEarned: number;
  drops?: Memory[];
};

export type Cohort = {
  code: string;
  name: string;
  joinedAt: number;
};

export type NightmareRecord = { nm: number; requiredPct: number; achievedPct: number };

export type GameState = {
  profile: Profile | null;
  firstNightmareSets: SetLog[] | null;
  lastNightmareSets: SetLog[] | null;
  nightmareHistory: NightmareRecord[];
  aspect: Aspect | null;
  flaw: Flaw | null;
  trueName?: TrueName;
  totalShards: number;
  workouts: Workout[];
  baselines: Record<string, number>;    // best weight per exercise
  repBaselines: Record<string, number>; // best reps at current baseline weight
  memories: Memory[];
  equippedMemoryIds: string[];
  cohort: Cohort | null;
  nightmaresPassed: number;
};

const KEY = "shadow-slave-state-v1";

const DEFAULT: GameState = {
  profile: null,
  firstNightmareSets: null,
  lastNightmareSets: null,
  nightmareHistory: [],
  aspect: null,
  flaw: null,
  totalShards: 0,
  workouts: [],
  baselines: {},
  repBaselines: {},
  memories: [],
  equippedMemoryIds: [],
  cohort: null,
  nightmaresPassed: 0,
};

function renameExercise(name: string): string {
  if (name === "Plank (kg)") return "Plank";
  return name;
}

const OLD_MEMORY_RANKS = new Set(["Lesser", "Common", "Greater", "Grand", "Legendary"]);

function migrateState(raw: Partial<GameState>): GameState {
  const s: GameState = { ...DEFAULT, ...raw };
  s.equippedMemoryIds = s.equippedMemoryIds ?? [];
  s.repBaselines = s.repBaselines ?? {};
  s.nightmareHistory = s.nightmareHistory ?? [];
  s.lastNightmareSets = s.lastNightmareSets ?? null;
  // Strip memories from before the rank/tier rewrite
  if (s.memories) {
    const validIds = new Set(s.memories.filter(m => !OLD_MEMORY_RANKS.has(m.rank) && (m as any).tier !== undefined).map(m => m.id));
    s.memories = s.memories.filter(m => validIds.has(m.id));
    s.equippedMemoryIds = s.equippedMemoryIds.filter(id => validIds.has(id));
  }
  if (s.aspect)    s.aspect   = migrateAspect(s.aspect);
  if (s.flaw)      s.flaw     = migrateFlaw(s.flaw);
  if (s.trueName)  s.trueName = migrateTrueName(s.trueName);
  // Rename renamed exercises in persisted data
  if (s.baselines) {
    const fixed: Record<string, number> = {};
    for (const [k, v] of Object.entries(s.baselines)) fixed[renameExercise(k)] = v;
    s.baselines = fixed;
  }
  if (s.firstNightmareSets) {
    s.firstNightmareSets = s.firstNightmareSets.map(sl => ({ ...sl, exercise: renameExercise(sl.exercise) }));
  }
  if (s.workouts) {
    s.workouts = s.workouts.map(w => ({ ...w, sets: w.sets.map(sl => ({ ...sl, exercise: renameExercise(sl.exercise) })) }));
  }
  if (s.aspect?.exercise) s.aspect.exercise = renameExercise(s.aspect.exercise);
  return s;
}

let listeners: Array<() => void> = [];
let state: GameState = (() => {
  if (typeof window === "undefined") return DEFAULT;
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? migrateState(JSON.parse(raw)) : DEFAULT;
  } catch { return DEFAULT; }
})();

function persist() {
  try { localStorage.setItem(KEY, JSON.stringify(state)); } catch {}
  listeners.forEach(l => l());
}

export function useGame() {
  const [, setTick] = useState(0);
  useEffect(() => {
    const l = () => setTick(t => t + 1);
    listeners.push(l);
    return () => { listeners = listeners.filter(x => x !== l); };
  }, []);

  const setProfile = useCallback((p: Profile) => {
    state = { ...state, profile: p }; persist();
  }, []);

  const completeFirstNightmare = useCallback(
    (sets: SetLog[], aspect: Aspect, flaw: Flaw, trueName?: TrueName) => {
      const baselines: Record<string, number> = { ...state.baselines };
      sets.forEach(s => { baselines[s.exercise] = s.weight; });
      state = {
        ...state,
        firstNightmareSets: sets, lastNightmareSets: sets, aspect, flaw, trueName, baselines,
        nightmaresPassed: 1,
        nightmareHistory: [...state.nightmareHistory, { nm: 1, requiredPct: 0, achievedPct: 100 }],
      };
      persist();
    }, []);

  const attemptNightmare = useCallback(
    (passed: boolean, shardPenalty: number, record?: NightmareRecord, newSets?: SetLog[], newTrueName?: TrueName) => {
      if (passed) {
        const newNm = state.nightmaresPassed + 1;
        state = {
          ...state,
          nightmaresPassed: newNm,
          aspect: state.aspect ? upgradeAspect(state.aspect, newNm) : state.aspect,
          ...(newTrueName ? { trueName: newTrueName } : {}),
          ...(newSets ? { lastNightmareSets: newSets } : {}),
          ...(record ? { nightmareHistory: [...state.nightmareHistory, record] } : {}),
        };
      } else {
        state = { ...state, totalShards: Math.max(0, state.totalShards - shardPenalty) };
      }
      persist();
    }, []);

  const logWorkout = useCallback((w: Workout) => {
    const baselines = { ...state.baselines };
    const repBaselines = { ...state.repBaselines };
    w.sets.forEach(s => {
      const curWeight = baselines[s.exercise];
      const curReps   = repBaselines[s.exercise];
      if (curWeight === undefined || s.weight > curWeight) {
        // Weight PR — reset both baselines to this set
        baselines[s.exercise]    = s.weight;
        repBaselines[s.exercise] = s.reps;
      } else if (s.weight >= curWeight && curReps !== undefined && s.reps >= curReps + 2) {
        // Rep PR — update rep baseline only
        repBaselines[s.exercise] = s.reps;
      }
    });
    state = {
      ...state,
      workouts: [w, ...state.workouts],
      totalShards: state.totalShards + w.shardsEarned,
      baselines,
      repBaselines,
      memories: [...(w.drops ?? []), ...state.memories],
    };
    persist();
  }, []);

  const equipMemory = useCallback((id: string) => {
    if (state.equippedMemoryIds.includes(id)) return;
    state = { ...state, equippedMemoryIds: [...state.equippedMemoryIds, id] };
    persist();
  }, []);

  const unequipMemory = useCallback((id: string) => {
    state = { ...state, equippedMemoryIds: state.equippedMemoryIds.filter(x => x !== id) };
    persist();
  }, []);

  const addMemories = useCallback((mems: Memory[]) => {
    if (!mems.length) return;
    state = { ...state, memories: [...mems, ...state.memories] };
    persist();
  }, []);

  const joinCohort  = useCallback((c: Cohort) => { state = { ...state, cohort: c }; persist(); }, []);
  const leaveCohort = useCallback(() => { state = { ...state, cohort: null }; persist(); }, []);
  const reset       = useCallback(() => { state = DEFAULT; persist(); }, []);
  const devOverride = useCallback((patches: Partial<GameState>) => {
    state = { ...state, ...patches };
    persist();
  }, []);

  return {
    state,
    setProfile,
    completeFirstNightmare,
    logWorkout,
    joinCohort,
    leaveCohort,
    reset,
    attemptNightmare,
    equipMemory,
    unequipMemory,
    addMemories,
    devOverride,
  };
}
