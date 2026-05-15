// Game logic + constants for the Shadow Slave Workout Game

export type MuscleGroup =
  | "Chest" | "Back" | "Shoulders" | "Biceps" | "Triceps" | "Legs" | "Core";

export const MUSCLE_GROUPS: MuscleGroup[] = [
  "Chest", "Back", "Shoulders", "Biceps", "Triceps", "Legs", "Core",
];

export const EXERCISES: Record<MuscleGroup, string[]> = {
  Chest: [
    "Bench Press", "Incline Bench Press", "Decline Bench Press",
    "Dumbbell Bench Press", "Incline Dumbbell Press",
    "Cable Fly", "Dumbbell Fly", "Low Cable Fly", "Pec Deck",
    "Push Up", "Chest Press Machine",
  ],
  Back: [
    "Lat Pulldown", "Barbell Row", "Seated Cable Row", "Pull Up", "Deadlift",
    "Single Arm Dumbbell Row", "Single Arm Cable Row",
    "T-Bar Row", "Chest Supported Row", "Cable Pullover",
    "Face Pull", "Rack Pull",
  ],
  Shoulders: [
    "Overhead Press", "Dumbbell Overhead Press",
    "Single Arm Overhead Press",
    "Lateral Raise", "Single Arm Lateral Raise", "Single Arm Cable Lateral",
    "Cable Lateral", "Rear Delt Fly", "Arnold Press",
    "Machine Shoulder Press", "Upright Row",
  ],
  Biceps: [
    "Barbell Curl", "EZ Bar Curl",
    "Dumbbell Curl", "Single Arm Dumbbell Curl",
    "Cable Curl", "Single Arm Cable Curl",
    "Hammer Curl", "Preacher Curl",
    "Incline Dumbbell Curl", "Concentration Curl",
  ],
  Triceps: [
    "Tricep Pushdown", "Rope Pushdown", "Single Arm Pushdown",
    "Skullcrusher", "Close Grip Bench Press",
    "Overhead Extension", "Single Arm Overhead Extension",
    "Dips", "Cable Kickback",
  ],
  Legs: [
    "Squat", "Hack Squat", "Goblet Squat",
    "Leg Press", "Single Leg Press",
    "Romanian Deadlift", "Single Leg Romanian Deadlift",
    "Leg Extension", "Leg Curl", "Single Leg Curl",
    "Bulgarian Split Squat", "Lunges",
    "Hip Thrust", "Calf Raise",
  ],
  Core: [
    "Hanging Leg Raise", "Cable Crunch", "Plank",
    "Ab Wheel", "Russian Twist",
    "Decline Sit Up", "Dragon Flag",
    "Pallof Press", "Dead Bug", "Hollow Body Hold",
  ],
};

// Exercises that work one limb at a time — weight is halved for scoring
// (bilateral equivalent = weight × 2)
export const UNILATERAL_EXERCISES = new Set<string>([
  "Single Arm Dumbbell Row", "Single Arm Cable Row",
  "Single Arm Overhead Press", "Single Arm Lateral Raise", "Single Arm Cable Lateral",
  "Single Arm Dumbbell Curl", "Single Arm Cable Curl", "Concentration Curl",
  "Single Arm Pushdown", "Single Arm Overhead Extension",
  "Single Leg Press", "Single Leg Romanian Deadlift", "Single Leg Curl",
  "Bulgarian Split Squat", "Lunges",
]);

export const BODYWEIGHT_EXERCISES = new Set<string>([
  "Push Up", "Pull Up", "Dips", "Plank",
  "Squat", "Hanging Leg Raise", "Ab Wheel", "Russian Twist",
  "Dragon Flag", "Dead Bug", "Hollow Body Hold", "Decline Sit Up",
  "Bulgarian Split Squat", "Lunges",
]);

// How many kg above baseline = 1 shard tier, scaled to each muscle's natural strength range.
// Unilateral exercises use half this value automatically.
export const MUSCLE_KG_PER_TIER: Record<MuscleGroup, number> = {
  Chest:     10,
  Back:      15,
  Shoulders:  8,
  Biceps:     5,
  Triceps:    6,
  Legs:      20,
  Core:       5,
};

export type Rank =
  | "Sleeper" | "Dormant" | "Awakened" | "Ascended"
  | "Transcended" | "Supreme" | "Sacred" | "Divine";

export const RANKS: Rank[] = [
  "Sleeper", "Dormant", "Awakened", "Ascended",
  "Transcended", "Supreme", "Sacred", "Divine",
];

// Minimum workout visits to unlock nightmare N (1-based index).
// Index 0 unused; nightmare 1 (first) always available.
export const NIGHTMARE_UNLOCK_AT: number[] = [0, 0, 25, 75, 150, 250, 475, 1000];

export function computeRank(nightmaresPassed: number, workoutCount: number): Rank {
  if (nightmaresPassed === 0) return "Sleeper";
  if (nightmaresPassed === 1 && workoutCount < 5) return "Dormant";
  if (nightmaresPassed === 1) return "Awakened"; // auto after 5 visits
  const tiers: Rank[] = ["Ascended", "Transcended", "Supreme", "Sacred", "Divine"];
  return tiers[Math.min(nightmaresPassed - 2, tiers.length - 1)];
}

export type CoreTier = { name: string; cost: number; multiplier: number };

export const CORES: CoreTier[] = [
  { name: "Beast",   cost: 1000, multiplier: 1.00 },
  { name: "Monster", cost: 2000, multiplier: 1.15 },
  { name: "Demon",   cost: 3000, multiplier: 1.30 },
  { name: "Devil",   cost: 4000, multiplier: 1.45 },
  { name: "Tyrant",  cost: 5000, multiplier: 1.60 },
  { name: "Terror",  cost: 6000, multiplier: 1.75 },
  { name: "Titan",   cost: 7000, multiplier: 1.90 },
];
export const TITAN_MAX_MULT = 2.05;

export type SetLog = {
  exercise: string;
  muscle: MuscleGroup;
  weight: number;
  reps: number;
};

export type AspectRank =
  | "Awakened" | "Ascended" | "Transcended"
  | "Supreme" | "Sacred" | "Divine";

export const ASPECT_RANKS: AspectRank[] = [
  "Awakened", "Ascended", "Transcended", "Supreme", "Sacred", "Divine",
];

const ASPECT_RANK_WEIGHTS: Record<AspectRank, number> = {
  Awakened: 35, Ascended: 25, Transcended: 20, Supreme: 10, Sacred: 5, Divine: 5,
};

export const ASPECT_RANK_MULT: Record<AspectRank, number> = {
  Awakened: 1.0, Ascended: 1.5, Transcended: 2.0, Supreme: 2.75, Sacred: 3.5, Divine: 4.0,
};

export type Aspect = {
  name: string;
  description: string;
  rank: AspectRank;
  // These fields drive the actual bonus — added in v2, migrated from old saves
  exercise: string;
  bonusKind: "pct" | "perRep" | "special";
  bonusValue: number;
  muscle?: MuscleGroup; // added in v3
};

// Derive exercise → muscle lookup from EXERCISES at runtime
export const EXERCISE_MUSCLE: Record<string, MuscleGroup> = Object.fromEntries(
  MUSCLE_GROUPS.flatMap(m => EXERCISES[m].map(ex => [ex, m] as [string, MuscleGroup]))
);

// Which muscle groups are "related" for aspect secondary bonus expansion
const MUSCLE_RELATED: Record<MuscleGroup, MuscleGroup[]> = {
  Chest:     ["Shoulders", "Triceps"],
  Back:      ["Biceps"],
  Shoulders: ["Chest", "Triceps"],
  Biceps:    ["Back"],
  Triceps:   ["Chest", "Shoulders"],
  Legs:      [],
  Core:      [],
};

const MUSCLE_CATEGORY_LABEL: Record<MuscleGroup, string> = {
  Chest: "pressing", Back: "pulling", Shoulders: "shoulder",
  Biceps: "biceps", Triceps: "triceps", Legs: "leg", Core: "core",
};

type SecondaryTier = { samePct: number; relatedPct: number; allPct: number };

const ASPECT_SECONDARY: Record<AspectRank, SecondaryTier> = {
  Awakened:    { samePct: 0,  relatedPct: 0,  allPct: 0 },
  Ascended:    { samePct: 5,  relatedPct: 0,  allPct: 0 },
  Transcended: { samePct: 8,  relatedPct: 3,  allPct: 0 },
  Supreme:     { samePct: 12, relatedPct: 5,  allPct: 0 },
  Sacred:      { samePct: 15, relatedPct: 8,  allPct: 0 },
  Divine:      { samePct: 20, relatedPct: 12, allPct: 2 },
};

export type FlawEffect = {
  shardMuscles?: MuscleGroup[]; // which muscles have shards reduced
  shardPct?: number;            // negative percentage, e.g. -15
  nmExtraPct?: number;          // extra % of current shards lost on NM fail
  nmExtraFlat?: number;         // extra flat shards lost on NM fail
};

export type Flaw = { name: string; description: string; effect: FlawEffect };

export type MemoryEffect = {
  allPct?: number;
  pressPct?: number;           // Chest / Shoulders / Triceps
  pullPct?: number;            // Back / Biceps
  armPct?: number;             // Biceps / Triceps
  legPct?: number;
  corePct?: number;
  shoulderPct?: number;
  bicepsPct?: number;
  chestPct?: number;           // Chest only
  backPct?: number;            // Back only
  tricepsPct?: number;         // Triceps only
  prPct?: number;
  prFlatPerRep?: number;
  legFlatPerRep?: number;
  shoulderFlatPerRep?: number;
  flatPerSet?: number;
  nmLossReduction?: number;    // % reduction of NM fail penalty
  memoryDropChancePct?: number;  // extra % added to PR and expedition drop roll chances
  bonusWeightMuscle?: MuscleGroup; // muscle group that receives virtual kg bonus
  bonusWeightKg?: number;          // kg added to effective weight for that muscle in calcShards
};

export type TrueNameEffect = {
  allPct?: number;
  prPct?: number;
  prFlatPerRep?: number;
  nmLossReduction?: number;
  stormcallerPct?: number;       // +X% on Back and Shoulders sets
  strongestMusclePct?: number;   // +X% on strongest muscle group
  nmThresholdReduction?: boolean; // lower threshold from 20% to 17%
  guaranteedMemory?: boolean;
  memoryRankBoost?: boolean;
};

export type TrueName = { name: string; description: string; effect: TrueNameEffect };

// Aggregated bonuses passed into calcShards and nightmare penalty calc
export type BonusCtx = {
  allPct: number;
  musclePct: Partial<Record<MuscleGroup, number>>;
  prPct: number;
  prFlatPerRep: number;
  legFlatPerRep: number;
  shoulderFlatPerRep: number;
  flatPerSet: number;
  nmLossReduction: number;
  nmExtraPct: number;
  nmExtraFlat: number;
  nmThreshold: number;
  guaranteedMemoryCount: number;
  memoryRankBoost: boolean;
  memoryDropChancePct: number;
  bonusWeightByMuscle: Partial<Record<MuscleGroup, number>>;
};

export const EMPTY_BONUS_CTX: BonusCtx = {
  allPct: 0, musclePct: {}, prPct: 0, prFlatPerRep: 0,
  legFlatPerRep: 0, shoulderFlatPerRep: 0, flatPerSet: 0,
  nmLossReduction: 0, nmExtraPct: 0, nmExtraFlat: 0,
  nmThreshold: 0.20, guaranteedMemoryCount: 0, memoryRankBoost: false,
  memoryDropChancePct: 0, bonusWeightByMuscle: {},
};

const PRESS_MUSCLES: MuscleGroup[] = ["Chest", "Shoulders", "Triceps"];
const PULL_MUSCLES:  MuscleGroup[] = ["Back", "Biceps"];
const ARM_MUSCLES:   MuscleGroup[] = ["Biceps", "Triceps"];

export function computeBonuses(
  flaw: Flaw | null,
  trueName: TrueName | null,
  memoryEffects: MemoryEffect[],
  strongestMuscle: MuscleGroup | null,
): BonusCtx {
  const ctx: BonusCtx = { ...EMPTY_BONUS_CTX, musclePct: {}, bonusWeightByMuscle: {} };

  if (flaw) {
    const e = flaw.effect;
    if (e.shardMuscles && e.shardPct !== undefined) {
      for (const m of e.shardMuscles) {
        ctx.musclePct[m] = (ctx.musclePct[m] ?? 0) + e.shardPct;
      }
    }
    if (e.nmExtraPct)  ctx.nmExtraPct  += e.nmExtraPct;
    if (e.nmExtraFlat) ctx.nmExtraFlat += e.nmExtraFlat;
  }

  if (trueName) {
    const e = trueName.effect;
    if (e.allPct)             ctx.allPct       += e.allPct;
    if (e.prPct)              ctx.prPct        += e.prPct;
    if (e.prFlatPerRep)       ctx.prFlatPerRep += e.prFlatPerRep;
    if (e.nmLossReduction)    ctx.nmLossReduction += e.nmLossReduction;
    if (e.stormcallerPct) {
      ctx.musclePct["Back"]      = (ctx.musclePct["Back"]      ?? 0) + e.stormcallerPct;
      ctx.musclePct["Shoulders"] = (ctx.musclePct["Shoulders"] ?? 0) + e.stormcallerPct;
    }
    if (e.strongestMusclePct && strongestMuscle) {
      ctx.musclePct[strongestMuscle] = (ctx.musclePct[strongestMuscle] ?? 0) + e.strongestMusclePct;
    }
    if (e.nmThresholdReduction) ctx.nmThreshold = 0.17;
    if (e.guaranteedMemory)     ctx.guaranteedMemoryCount++;
    if (e.memoryRankBoost)      ctx.memoryRankBoost  = true;
  }

  for (const me of memoryEffects) {
    if (me.allPct)          ctx.allPct            += me.allPct;
    if (me.prPct)           ctx.prPct             += me.prPct;
    if (me.prFlatPerRep)    ctx.prFlatPerRep       += me.prFlatPerRep;
    if (me.legFlatPerRep)   ctx.legFlatPerRep      += me.legFlatPerRep;
    if (me.shoulderFlatPerRep) ctx.shoulderFlatPerRep += me.shoulderFlatPerRep;
    if (me.flatPerSet)      ctx.flatPerSet         += me.flatPerSet;
    if (me.nmLossReduction) ctx.nmLossReduction    += me.nmLossReduction;
    if (me.pressPct) {
      for (const m of PRESS_MUSCLES) ctx.musclePct[m] = (ctx.musclePct[m] ?? 0) + me.pressPct;
    }
    if (me.pullPct) {
      for (const m of PULL_MUSCLES)  ctx.musclePct[m] = (ctx.musclePct[m] ?? 0) + me.pullPct;
    }
    if (me.armPct) {
      for (const m of ARM_MUSCLES)   ctx.musclePct[m] = (ctx.musclePct[m] ?? 0) + me.armPct;
    }
    if (me.legPct)      ctx.musclePct["Legs"]      = (ctx.musclePct["Legs"]      ?? 0) + me.legPct;
    if (me.corePct)     ctx.musclePct["Core"]      = (ctx.musclePct["Core"]      ?? 0) + me.corePct;
    if (me.shoulderPct) ctx.musclePct["Shoulders"] = (ctx.musclePct["Shoulders"] ?? 0) + me.shoulderPct;
    if (me.bicepsPct)   ctx.musclePct["Biceps"]    = (ctx.musclePct["Biceps"]    ?? 0) + me.bicepsPct;
    if (me.chestPct)    ctx.musclePct["Chest"]     = (ctx.musclePct["Chest"]     ?? 0) + me.chestPct;
    if (me.backPct)     ctx.musclePct["Back"]      = (ctx.musclePct["Back"]      ?? 0) + me.backPct;
    if (me.tricepsPct)  ctx.musclePct["Triceps"]   = (ctx.musclePct["Triceps"]   ?? 0) + me.tricepsPct;
    if (me.memoryDropChancePct) ctx.memoryDropChancePct += me.memoryDropChancePct;
    if (me.bonusWeightMuscle && me.bonusWeightKg) {
      ctx.bonusWeightByMuscle[me.bonusWeightMuscle] =
        (ctx.bonusWeightByMuscle[me.bonusWeightMuscle] ?? 0) + me.bonusWeightKg;
    }
  }

  return ctx;
}

type AspectTemplate = {
  name: string;
  kind: "pct" | "perRep" | "special";
  baseBonus: number;
  flavor: string;
};

export const EXERCISE_ASPECTS: Record<string, AspectTemplate> = {
  "Bench Press":            { name: "Mountainpress",       kind: "pct",    baseBonus: 10, flavor: "Pressing exercises deal more damage to Nightmare Creatures." },
  "Incline Dumbbell Press": { name: "Skybreaker",          kind: "pct",    baseBonus: 12, flavor: "Incline pressing channels the rising sun." },
  "Cable Fly":              { name: "Wingspan of Dusk",    kind: "pct",    baseBonus: 8,  flavor: "Fly motions sweep wide, gathering shards on chest day." },
  "Push Up":                { name: "Endless Tide",        kind: "perRep", baseBonus: 1,  flavor: "Bodyweight pressing on Push Ups." },
  "Chest Press Machine":    { name: "Forged Plate",        kind: "pct",    baseBonus: 9,  flavor: "Machine pressing, steady as iron." },
  "Lat Pulldown":           { name: "Wings Unfurled",      kind: "pct",    baseBonus: 10, flavor: "Pulldowns reveal hidden memories." },
  "Barbell Row":            { name: "Ironback",            kind: "pct",    baseBonus: 12, flavor: "Rowing forges an unbreakable spine." },
  "Seated Cable Row":       { name: "Steady Reaper",       kind: "pct",    baseBonus: 8,  flavor: "Cable rows never miss a beat." },
  "Pull Up":                { name: "Climber of the Veil", kind: "perRep", baseBonus: 2,  flavor: "Each Pull Up rep on the Veil." },
  "Deadlift":               { name: "Worldlifter",         kind: "pct",    baseBonus: 15, flavor: "Deadlifts bend the earth itself." },
  "Overhead Press":         { name: "Crown of Atlas",      kind: "pct",    baseBonus: 12, flavor: "Overhead pressing crowns the worthy." },
  "Lateral Raise":          { name: "Hawk Wings",          kind: "perRep", baseBonus: 2,  flavor: "Lateral raises spread hawk-wings." },
  "Cable Lateral":          { name: "Whisper of Wind",     kind: "pct",    baseBonus: 10, flavor: "Cable laterals carry whispered shards." },
  "Rear Delt Fly":          { name: "Eyes Behind",         kind: "pct",    baseBonus: 9,  flavor: "Rear delt work grants dodge instinct." },
  "Arnold Press":           { name: "Twin Suns",           kind: "pct",    baseBonus: 11, flavor: "Arnold press — two truths at once." },
  "Barbell Curl":           { name: "Serpent's Coil",      kind: "pct",    baseBonus: 10, flavor: "Barbell curls coil with serpent strength." },
  "Dumbbell Curl":          { name: "Twin Fang",           kind: "pct",    baseBonus: 9,  flavor: "Dumbbell curls strike with balanced fangs." },
  "Cable Curl":             { name: "Endless Bow",         kind: "perRep", baseBonus: 1,  flavor: "Cable curls drawn like an endless bow." },
  "Hammer Curl":            { name: "Hammerheart",         kind: "pct",    baseBonus: 10, flavor: "Hammer curls forge forearms of stone." },
  "Preacher Curl":          { name: "Confessor's Grip",    kind: "pct",    baseBonus: 12, flavor: "Preacher curls claim every honest rep." },
  "Tricep Pushdown":        { name: "Hammer of the Void",  kind: "pct",    baseBonus: 10, flavor: "Pushdowns hammer the void." },
  "Skullcrusher":           { name: "Skullsplitter",       kind: "pct",    baseBonus: 12, flavor: "Skullcrushers split nightmare bone." },
  "Overhead Extension":     { name: "Reach of Night",      kind: "pct",    baseBonus: 9,  flavor: "Overhead extensions extend your reach." },
  "Dips":                   { name: "Pillar Dipper",       kind: "perRep", baseBonus: 1,  flavor: "Each Dip rep between the pillars." },
  "Cable Kickback":         { name: "Mule Kick",           kind: "pct",    baseBonus: 8,  flavor: "Kickbacks crack with a mule's strike." },
  "Squat":                  { name: "Pillars of the World", kind: "pct",   baseBonus: 15, flavor: "Squats raise the pillars of the world." },
  "Leg Press":              { name: "Throneborn",          kind: "pct",    baseBonus: 12, flavor: "Leg press seats you upon the throne." },
  "Romanian Deadlift":      { name: "Hinge of Fate",       kind: "pct",    baseBonus: 12, flavor: "RDLs hinge fate at the hips." },
  "Leg Extension":          { name: "Spear Quad",          kind: "pct",    baseBonus: 9,  flavor: "Leg extensions sharpen quads to spears." },
  "Leg Curl":               { name: "Hamstring Hunter",    kind: "pct",    baseBonus: 10, flavor: "Leg curls hunt from ambush." },
  "Hanging Leg Raise":      { name: "Pendulum Will",       kind: "pct",    baseBonus: 10, flavor: "Hanging leg raises swing as pendulum will." },
  "Cable Crunch":           { name: "Iron Sanctum",        kind: "pct",    baseBonus: 12, flavor: "Cable crunches enshrine an iron sanctum." },
  "Plank":                  { name: "Stone Diaphragm",     kind: "special",baseBonus: 25, flavor: "Loaded planks reduce failed-Nightmare shard loss by {bonus}%." },
  "Ab Wheel":               { name: "Wheelturner",         kind: "pct",    baseBonus: 10, flavor: "Ab wheel turns the wheel of the world." },
  "Russian Twist":          { name: "Twin Edge",           kind: "pct",    baseBonus: 9,  flavor: "Russian twists cut on both sides." },
};

function buildAspectDescription(t: AspectTemplate, rank: AspectRank, muscle?: MuscleGroup): string {
  const mult = ASPECT_RANK_MULT[rank];
  let desc: string;
  if (t.kind === "pct") {
    const pct = Math.round(t.baseBonus * mult);
    desc = `${t.flavor} +${pct}% shards.`;
  } else if (t.kind === "perRep") {
    const n = +(t.baseBonus * mult).toFixed(1);
    desc = `${t.flavor} +${n} shard${n === 1 ? "" : "s"} per rep.`;
  } else {
    const bonus = Math.round(t.baseBonus * mult);
    desc = t.flavor.replace("{bonus}", String(bonus));
  }
  if (muscle) {
    const sec = ASPECT_SECONDARY[rank];
    const related = MUSCLE_RELATED[muscle];
    const cat = MUSCLE_CATEGORY_LABEL[muscle];
    if (sec.samePct > 0)
      desc += ` +${sec.samePct}% all ${cat} exercises.`;
    if (sec.relatedPct > 0 && related.length > 0)
      desc += ` +${sec.relatedPct}% ${related.map(m => MUSCLE_CATEGORY_LABEL[m]).join(" & ")} exercises.`;
    if (sec.allPct > 0)
      desc += ` +${sec.allPct}% all exercises.`;
  }
  return desc;
}

const FLAW_POOL: Record<MuscleGroup, Flaw[]> = {
  Chest: [
    { name: "Hollow Chest",   description: "Pressing exercises grant 15% fewer shards.", effect: { shardMuscles: ["Chest","Shoulders","Triceps"], shardPct: -15 } },
    { name: "Caved Sternum",  description: "Chest sets grant 15% fewer shards.",         effect: { shardMuscles: ["Chest"], shardPct: -15 } },
    { name: "Glass Pectoral", description: "Failed Nightmares cost 10% more shards.",    effect: { nmExtraPct: 10 } },
  ],
  Back: [
    { name: "Brittle Spine",  description: "Pulling exercises grant 15% fewer shards.", effect: { shardMuscles: ["Back","Biceps"], shardPct: -15 } },
    { name: "Crooked Lat",    description: "Back sets grant 15% fewer shards.",          effect: { shardMuscles: ["Back"], shardPct: -15 } },
    { name: "Slack Posture",  description: "Back day shards reduced by 20%.",            effect: { shardMuscles: ["Back"], shardPct: -20 } },
  ],
  Shoulders: [
    { name: "Trembling Limbs", description: "Shoulder exercises grant 15% fewer shards.", effect: { shardMuscles: ["Shoulders"], shardPct: -15 } },
    { name: "Broken Crown",    description: "Shoulder exercises grant 12% fewer shards.", effect: { shardMuscles: ["Shoulders"], shardPct: -12 } },
    { name: "Rusted Joint",    description: "Shoulder day shards reduced by 18%.",         effect: { shardMuscles: ["Shoulders"], shardPct: -18 } },
  ],
  Biceps: [
    { name: "Withered Curl",  description: "Biceps exercises grant 15% fewer shards.", effect: { shardMuscles: ["Biceps"], shardPct: -15 } },
    { name: "Hollow Arm",     description: "Bicep exercises grant 12% fewer shards.",  effect: { shardMuscles: ["Biceps"], shardPct: -12 } },
    { name: "Snapped Tendon", description: "Bicep day shards reduced by 20%.",          effect: { shardMuscles: ["Biceps"], shardPct: -20 } },
  ],
  Triceps: [
    { name: "Locked Triceps", description: "Triceps exercises grant 15% fewer shards.", effect: { shardMuscles: ["Triceps"], shardPct: -15 } },
    { name: "Soft Hammer",    description: "Tricep exercises grant 12% fewer shards.",  effect: { shardMuscles: ["Triceps"], shardPct: -12 } },
    { name: "Frayed Sinew",   description: "Tricep day shards reduced by 18%.",          effect: { shardMuscles: ["Triceps"], shardPct: -18 } },
  ],
  Legs: [
    { name: "Frail Foundation", description: "Leg exercises grant 15% fewer shards.", effect: { shardMuscles: ["Legs"], shardPct: -15 } },
    { name: "Hollow Knees",     description: "Leg exercises grant 12% fewer shards.", effect: { shardMuscles: ["Legs"], shardPct: -12 } },
    { name: "Reedstalk Calves", description: "Leg day shards reduced by 20%.",         effect: { shardMuscles: ["Legs"], shardPct: -20 } },
  ],
  Core: [
    { name: "Fractured Will", description: "Lose 25% more shards on failed Nightmares.",  effect: { nmExtraPct: 25 } },
    { name: "Soft Sanctum",   description: "Core sets grant 20% fewer shards.",            effect: { shardMuscles: ["Core"], shardPct: -20 } },
    { name: "Open Wound",     description: "Failed Nightmares cost an extra 100 shards.",  effect: { nmExtraFlat: 100 } },
  ],
};

export const TRUE_NAMES: TrueName[] = [
  { name: "Voidwalker",    description: "+10% shards on every expedition.",                      effect: { allPct: 10 } },
  { name: "Shadowbreaker", description: "Doubles memory drop chances (PR: 60%, Expedition: 30%). Each additional doubling source adds +10% instead.",              effect: { guaranteedMemory: true } },
  { name: "Soulreaper",    description: "+15% shards on PR sets.",                               effect: { prPct: 15 } },
  { name: "Duskfang",      description: "Failed Nightmares cost 50% fewer shards.",              effect: { nmLossReduction: 50 } },
  { name: "Ironveil",      description: "+5% shards across all core tiers.",                      effect: { allPct: 5 } },
  { name: "Nightspear",    description: "+20% shards on your strongest muscle group.",            effect: { strongestMusclePct: 20 } },
  { name: "Worldender",    description: "+8% all shards and +1 shard per rep on PRs.",            effect: { allPct: 8, prFlatPerRep: 1 } },
  { name: "Ashen Herald",  description: "Memory drops roll one rank higher (capped at Legendary).", effect: { memoryRankBoost: true } },
  { name: "Stormcaller",   description: "+12% shards on shoulder and back sets.",                 effect: { stormcallerPct: 12 } },
  { name: "The Unbroken",  description: "Nightmare ascension threshold reduced to 17%.",          effect: { nmThresholdReduction: true } },
];

function rollAspectRank(): AspectRank {
  const r = Math.random() * 100;
  let acc = 0;
  for (const rank of ASPECT_RANKS) {
    acc += ASPECT_RANK_WEIGHTS[rank];
    if (r < acc) return rank;
  }
  return "Awakened";
}

const EXPECTED_VOLUME: Record<MuscleGroup, number> = {
  Chest: 500, Back: 600, Shoulders: 250, Biceps: 180, Triceps: 200, Legs: 900, Core: 400,
};

function ratio(set: SetLog) {
  return (set.weight * set.reps) / EXPECTED_VOLUME[set.muscle];
}

export function judgeFirstNightmare(sets: SetLog[], aspirantName?: string): {
  aspect: Aspect;
  flaw: Flaw;
  trueName?: TrueName;
} {
  const ranked = [...sets].sort((a, b) => ratio(b) - ratio(a));
  const best  = ranked[0];
  const worst = ranked[ranked.length - 1];

  const tpl = EXERCISE_ASPECTS[best.exercise]
    ?? { name: "Wandering Shadow", kind: "pct" as const, baseBonus: 10, flavor: "Your strongest lift channels wandering shadow." };
  const rank = rollAspectRank();
  const mult = ASPECT_RANK_MULT[rank];
  const bonusValue = tpl.kind === "pct"
    ? Math.round(tpl.baseBonus * mult)
    : +(tpl.baseBonus * mult).toFixed(1);

  const aspect: Aspect = {
    name: tpl.name,
    description: buildAspectDescription(tpl, rank, best.muscle),
    rank,
    exercise: best.exercise,
    muscle: best.muscle,
    bonusKind: tpl.kind as Aspect["bonusKind"],
    bonusValue: Number(bonusValue),
  };

  const flawOptions = FLAW_POOL[worst.muscle];
  const flaw = flawOptions[Math.floor(Math.random() * flawOptions.length)];

  // 15% true name chance on first nightmare
  const guaranteed = (aspirantName ?? "").trim().toLowerCase() === "dev";
  const trueName = (guaranteed || Math.random() < 0.15)
    ? TRUE_NAMES[Math.floor(Math.random() * TRUE_NAMES.length)]
    : undefined;

  return { aspect, flaw, trueName };
}

// Migrate old Aspect (no exercise/bonusKind/muscle fields) loaded from localStorage
export function migrateAspect(a: Aspect): Aspect {
  if (a.exercise && a.bonusKind) {
    const muscle = a.muscle ?? EXERCISE_MUSCLE[a.exercise];
    if (a.muscle) return a;
    // Refresh description to include secondary bonus text
    const tpl = EXERCISE_ASPECTS[a.exercise];
    const desc = tpl ? buildAspectDescription(tpl, a.rank, muscle) : a.description;
    return { ...a, muscle, description: desc };
  }
  const entry = Object.entries(EXERCISE_ASPECTS).find(([, t]) => t.name === a.name);
  if (!entry) return { ...a, exercise: "", bonusKind: "pct", bonusValue: 0 };
  const [exercise, t] = entry;
  const mult = ASPECT_RANK_MULT[a.rank] ?? 1;
  const muscle = EXERCISE_MUSCLE[exercise];
  return {
    ...a,
    exercise,
    muscle,
    bonusKind: t.kind as Aspect["bonusKind"],
    bonusValue: t.kind === "pct"
      ? Math.round(t.baseBonus * mult)
      : +(t.baseBonus * mult).toFixed(1),
    description: buildAspectDescription(t, a.rank, muscle),
  };
}

// Migrate old Flaw (no effect field) loaded from localStorage
export function migrateFlaw(f: Flaw): Flaw {
  if (f.effect) return f;
  const found = Object.values(FLAW_POOL).flat().find(x => x.name === f.name);
  return found ?? { ...f, effect: {} };
}

// Migrate old TrueName (no effect field) loaded from localStorage
export function migrateTrueName(t: TrueName): TrueName {
  if (t.effect) return t;
  const found = TRUE_NAMES.find(x => x.name === t.name);
  return found ?? { ...t, effect: {} };
}

// Map from nightmaresPassed count to the corresponding AspectRank
const NM_TO_ASPECT_RANK: Record<number, AspectRank> = {
  1: "Awakened", 2: "Ascended", 3: "Transcended", 4: "Supreme", 5: "Sacred",
};

// Upgrade an aspect's rank (and bonusValue + description) when the player passes a nightmare.
// Only upgrades if the computed rank is strictly higher than the current rank.
export function upgradeAspect(aspect: Aspect, nightmaresPassed: number): Aspect {
  const newRank: AspectRank = NM_TO_ASPECT_RANK[nightmaresPassed] ?? "Divine";
  const newIdx = ASPECT_RANKS.indexOf(newRank);
  const curIdx = ASPECT_RANKS.indexOf(aspect.rank);
  if (newIdx <= curIdx) return aspect; // already at or above this rank
  const muscle = aspect.muscle ?? EXERCISE_MUSCLE[aspect.exercise];
  const tpl = EXERCISE_ASPECTS[aspect.exercise];
  if (!tpl) return { ...aspect, rank: newRank, muscle };
  const mult = ASPECT_RANK_MULT[newRank];
  const bonusValue = tpl.kind === "pct"
    ? Math.round(tpl.baseBonus * mult)
    : +(tpl.baseBonus * mult).toFixed(1);
  return {
    ...aspect,
    rank: newRank,
    muscle,
    bonusValue,
    description: buildAspectDescription(tpl, newRank, muscle),
  };
}

export function calcShards(
  set: SetLog,
  baseline: number,
  coreMultiplier: number,
  ctx: BonusCtx,
  aspect: Aspect | null,
  isPR: boolean,
): number {
  const bonusKgPerRep = ctx.bonusWeightByMuscle[set.muscle] ?? 0;
  const kgPerTier = MUSCLE_KG_PER_TIER[set.muscle] * (UNILATERAL_EXERCISES.has(set.exercise) ? 0.5 : 1);
  const halfTier = kgPerTier / 2;

  // Underweight zones: more than half-tier below baseline = 0 shards; within half-tier = 0.5/rep flat
  if (set.weight < baseline - halfTier) return 0;
  if (set.weight < baseline) return Math.floor(0.5 * set.reps);

  const tier = Math.max(0, Math.floor((set.weight - baseline) / kgPerTier));
  const perRep = 1 + tier;
  const base = set.reps * perRep * coreMultiplier;

  // All additive % bonuses
  let pctBonus = ctx.allPct + (ctx.musclePct[set.muscle] ?? 0);
  if (isPR) pctBonus += ctx.prPct;
  if (aspect?.bonusKind === "pct" && set.exercise === aspect.exercise) {
    pctBonus += aspect.bonusValue;
  }
  // Secondary aspect bonuses (Ascended+): expand to same muscle group and related groups
  if (aspect?.muscle) {
    const sec = ASPECT_SECONDARY[aspect.rank];
    if (sec.samePct > 0 && set.muscle === aspect.muscle)
      pctBonus += sec.samePct;
    if (sec.relatedPct > 0 && MUSCLE_RELATED[aspect.muscle].includes(set.muscle))
      pctBonus += sec.relatedPct;
    if (sec.allPct > 0)
      pctBonus += sec.allPct;
  }

  const afterPct = base * (1 + pctBonus / 100);

  // Flat per-rep bonuses
  let flatPerRep = 0;
  if (isPR) flatPerRep += ctx.prFlatPerRep;
  if (set.muscle === "Legs")      flatPerRep += ctx.legFlatPerRep;
  if (set.muscle === "Shoulders") flatPerRep += ctx.shoulderFlatPerRep;
  if (aspect?.bonusKind === "perRep" && set.exercise === aspect.exercise) {
    flatPerRep += aspect.bonusValue;
  }

  return Math.floor(afterPct + flatPerRep * set.reps + ctx.flatPerSet + bonusKgPerRep * set.reps);
}

// Compute the NM fail penalty (shards to deduct) including flaw/trueName modifiers
export function calcNMPenalty(currentShards: number, ctx: BonusCtx): number {
  const rollPct = 15 + Math.random() * 30; // 15–45%
  let penalty = Math.floor(currentShards * rollPct / 100);
  penalty = Math.floor(penalty * (1 - Math.min(ctx.nmLossReduction, 95) / 100));
  penalty = Math.floor(penalty * (1 + ctx.nmExtraPct / 100));
  penalty += ctx.nmExtraFlat;
  return Math.max(0, penalty);
}

// Legacy helper — kept for leaderboard/soul rank display from core count
export function rankFromCores(filledCores: number): Rank {
  return RANKS[Math.min(filledCores, RANKS.length - 1)];
}

export function currentCoreInfo(totalShards: number) {
  let remaining = totalShards;
  for (let i = 0; i < CORES.length; i++) {
    if (remaining < CORES[i].cost) {
      return { index: i, name: CORES[i].name, filled: remaining, cost: CORES[i].cost, completed: i };
    }
    remaining -= CORES[i].cost;
  }
  return { index: CORES.length - 1, name: "Titan (Max)", filled: 7000 + remaining, cost: 7000, completed: CORES.length };
}

export function currentMultiplier(totalShards: number): number {
  let remaining = totalShards;
  let mult = CORES[0].multiplier;
  for (let i = 0; i < CORES.length; i++) {
    if (remaining >= CORES[i].cost) {
      mult = i + 1 < CORES.length ? CORES[i + 1].multiplier : TITAN_MAX_MULT;
      remaining -= CORES[i].cost;
    } else break;
  }
  return mult;
}

// Returns the muscle group with the highest total volume in saved baselines
export function strongestMuscleFromBaselines(
  baselines: Record<string, number>,
  firstNightmareSets: SetLog[] | null,
): MuscleGroup | null {
  if (!firstNightmareSets) return null;
  const byMuscle: Partial<Record<MuscleGroup, number>> = {};
  for (const s of firstNightmareSets) {
    const vol = (baselines[s.exercise] ?? s.weight) * s.reps;
    byMuscle[s.muscle] = (byMuscle[s.muscle] ?? 0) + vol;
  }
  let best: MuscleGroup | null = null, bestVol = -1;
  for (const [m, v] of Object.entries(byMuscle) as [MuscleGroup, number][]) {
    if (v > bestVol) { best = m; bestVol = v; }
  }
  return best;
}
