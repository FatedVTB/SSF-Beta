import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { BottomNav } from "@/components/BottomNav";

export const Route = createFileRoute("/dreamrealm")({
  component: DreamRealmHub,
  head: () => ({ meta: [{ title: "Dreamrealm — Shadow Slave" }] }),
});

function DreamRealmHub() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen pb-24 max-w-md mx-auto flex flex-col">
      <header className="px-5 pt-6 pb-3">
        <h1 className="font-display text-lg text-gold tracking-[0.2em] text-glow">DREAMREALM</h1>
        <p className="text-xs text-muted-foreground tracking-wider mt-1">Choose your path, Aspirant</p>
      </header>

      <div className="px-4 flex-1 flex flex-col justify-center gap-4 -mt-12">
        <button
          onClick={() => navigate({ to: "/expedition" })}
          className="w-full p-6 bg-surface-2 border-rune text-left transition-all hover:border-gold/40 active:scale-[0.98]"
          style={{ background: "linear-gradient(135deg, rgba(201,168,76,0.08), rgba(201,168,76,0.02))" }}
        >
          <p className="font-display text-xl text-gold tracking-[0.2em] text-glow mb-1">DREAM EXPEDITIONS</p>
          <p className="text-xs text-muted-foreground leading-relaxed">
            Enter the dream realm. Log your training, earn soul shards, and recover memories from the slain.
          </p>
        </button>

        <button
          onClick={() => navigate({ to: "/nightmarehub" })}
          className="w-full p-6 bg-surface-2 border-danger-rune text-left transition-all hover:border-destructive/60 active:scale-[0.98]"
          style={{ background: "linear-gradient(135deg, rgba(180,30,30,0.10), rgba(180,30,30,0.02))" }}
        >
          <p className="font-display text-xl text-destructive tracking-[0.2em] mb-1">NIGHTMARES</p>
          <p className="text-xs text-muted-foreground leading-relaxed">
            Face the nightmare. View your history, track your progress, and challenge the next trial.
          </p>
        </button>
      </div>

      <BottomNav />
    </div>
  );
}
