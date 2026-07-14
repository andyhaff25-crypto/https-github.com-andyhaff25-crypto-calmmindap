import { useEffect, useMemo, useState, type ReactNode } from "react";
import { Link, Navigate, Route, Routes, useLocation, useNavigate, useParams } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowLeft,
  BookOpen,
  Check,
  ChevronRight,
  CirclePause,
  CirclePlay,
  Cloud,
  CloudRain,
  Gamepad2,
  Hand,
  Headphones,
  HeartPulse,
  Home,
  Leaf,
  ListChecks,
  Moon,
  Settings,
  ShieldCheck,
  SlidersHorizontal,
  TimerReset,
  Volume2,
  Wind,
  type LucideIcon,
} from "lucide-react";
import {
  calmGames,
  feelings,
  focusSteps,
  guidedBodyScan,
  modes,
  routines,
  stories,
  storyScenes,
  type RegulationMode,
} from "./data/regulation";
import { audioService, type SoundKind } from "./services/AudioService";

const navItems = [
  { path: "/", label: "Home", icon: Home },
  { path: "/tools", label: "Calm", icon: Wind },
  { path: "/help/restless-body", label: "Move", icon: HeartPulse },
  { path: "/focus", label: "Feel", icon: ListChecks },
  { path: "/settings", label: "Grown-up", icon: Settings },
];

type BreathingPhaseId = "inhale" | "hold" | "exhale" | "rest";

const breathingPhases: Array<{
  id: BreathingPhaseId;
  label: string;
  helper: string;
  duration: number;
  scale: number;
}> = [
  {
    id: "inhale",
    label: "Smell the flower",
    helper: "Breathe in slowly.",
    duration: 4200,
    scale: 1.12,
  },
  {
    id: "hold",
    label: "Hold gently",
    helper: "Stay soft.",
    duration: 1400,
    scale: 1.12,
  },
  {
    id: "exhale",
    label: "Cool the soup",
    helper: "Blow out slowly.",
    duration: 5200,
    scale: 0.78,
  },
  {
    id: "rest",
    label: "Rest",
    helper: "Let your body settle.",
    duration: 1800,
    scale: 0.9,
  },
];

const characterNames = {
  rex: "Rex",
  trixie: "Trixie",
} as const;

const characterImages = {
  rex: "/characters/rex.png",
  trixie: "/characters/trixie.png",
} as const;

function App() {
  const [calmOpen, setCalmOpen] = useState(false);

  return (
    <div className="min-h-screen overflow-hidden bg-background">
      <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_top_left,hsl(var(--primary)/0.22),transparent_30%),radial-gradient(circle_at_bottom_right,hsl(var(--accent)/0.14),transparent_28%)]" />
      <div className="relative mx-auto flex min-h-screen w-full max-w-6xl flex-col px-4 pb-24 pt-3 sm:px-6 lg:px-8">
        <TopBar />
        <main className="flex-1">
          <AnimatePresence mode="wait">
            <Routes>
              <Route path="/" element={<HomeScreen />} />
              <Route path="/help" element={<HelpScreen />} />
              <Route path="/help/:modeId" element={<HelpScreen />} />
              <Route path="/tools" element={<ToolsScreen />} />
              <Route path="/games" element={<GamesScreen />} />
              <Route path="/stories" element={<StoriesScreen />} />
              <Route path="/focus" element={<FocusScreen />} />
              <Route path="/settings" element={<GrownUpScreen />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </AnimatePresence>
        </main>
        <CalmButton onOpen={() => setCalmOpen(true)} />
        <CalmOverlay open={calmOpen} onClose={() => setCalmOpen(false)} />
        <BottomNav />
      </div>
    </div>
  );
}

function TopBar() {
  const navigate = useNavigate();
  const location = useLocation();
  const showBack = location.pathname !== "/";

  return (
    <header className="mb-4 flex h-14 items-center justify-between">
      <button
        aria-label="Go back"
        className={showBack ? "soft-button-secondary h-11 min-h-11 px-3" : "invisible h-11 min-h-11 px-3"}
        onClick={() => navigate(-1)}
        type="button"
      >
        <ArrowLeft className="h-5 w-5" strokeWidth={1.75} />
      </button>
      <Link className="flex items-center gap-2 rounded-lg px-3 py-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" to="/">
        <span className="grid h-10 w-10 place-items-center rounded-lg bg-primary/20 text-primary">
          <Leaf className="h-5 w-5" strokeWidth={1.75} />
        </span>
        <span>
          <span className="block text-base font-bold leading-4">Calm Mind</span>
          <span className="block text-xs text-muted-foreground">Calm Valley</span>
        </span>
      </Link>
      <Link aria-label="Grown-up settings" className="soft-button-quiet h-11 min-h-11 px-3" to="/settings">
        <ShieldCheck className="h-5 w-5" strokeWidth={1.75} />
      </Link>
    </header>
  );
}

function BottomNav() {
  const location = useLocation();

  return (
    <nav className="fixed inset-x-0 bottom-0 z-20 border-t border-border/70 bg-background/94 px-2 py-2 backdrop-blur md:hidden">
      <div className="mx-auto grid max-w-lg grid-cols-5 gap-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = location.pathname === item.path;
          return (
            <Link
              className={`flex min-h-14 flex-col items-center justify-center rounded-lg text-[0.72rem] font-bold transition ${
                active ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:bg-muted hover:text-foreground"
              }`}
              key={item.path}
              to={item.path}
            >
              <Icon className="mb-1 h-5 w-5" strokeWidth={1.75} />
              {item.label}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}

function Page({ children }: { children: ReactNode }) {
  return (
    <motion.div
      animate={{ opacity: 1, y: 0 }}
      className="mx-auto w-full max-w-5xl"
      exit={{ opacity: 0, y: -8 }}
      initial={{ opacity: 0, y: 8 }}
      transition={{ duration: 0.22, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}

function CalmButton({ onOpen }: { onOpen: () => void }) {
  return (
    <button
      aria-label="Open calm now help"
      className="fixed bottom-20 right-4 z-30 flex min-h-16 items-center gap-3 rounded-full bg-primary px-5 py-3 text-lg font-black text-primary-foreground shadow-glow transition hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background md:bottom-6"
      onClick={onOpen}
      type="button"
    >
      <Hand className="h-6 w-6" strokeWidth={1.75} />
      Calm
    </button>
  );
}

function CalmOverlay({ open, onClose }: { open: boolean; onClose: () => void }) {
  if (!open) {
    return null;
  }

  return (
    <motion.div
      animate={{ opacity: 1 }}
      className="fixed inset-0 z-40 overflow-y-auto bg-background/95 px-4 py-5 backdrop-blur"
      exit={{ opacity: 0 }}
      initial={{ opacity: 0 }}
    >
      <div className="mx-auto max-w-3xl">
        <div className="mb-4 flex items-center justify-between gap-3">
          <MascotSpeech guide="trixie" title={`${characterNames.trixie} is here.`} body="You do not have to explain. We can be quiet together." />
          <button className="soft-button-secondary shrink-0" onClick={onClose} type="button">
            Close
          </button>
        </div>
        <section className="calm-panel p-5">
          <div className="mb-5">
            <p className="mb-2 text-sm font-bold uppercase tracking-wide text-primary">calm now</p>
            <h2 className="text-4xl font-black leading-tight">Slow and soft</h2>
          </div>
          <BreathingTool />
          <div className="mt-5 grid gap-3 sm:grid-cols-3">
            {["Find one colour.", "Touch something steady.", "Listen for one quiet sound."].map((step) => (
              <div className="kid-tile" key={step}>
                <p className="text-lg font-black">{step}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </motion.div>
  );
}

function MascotSpeech({ title, body, guide = "both" }: { title: string; body: string; guide?: "both" | "rex" | "trixie" }) {
  return (
    <div className="flex min-w-0 flex-1 items-center gap-3">
      <div className="relative h-28 w-28 shrink-0 overflow-visible">
        {guide === "both" ? (
          <div className="absolute -left-20 -top-16 scale-[0.48]">
            <DinoFriends />
          </div>
        ) : (
          <DinoBuddy kind={guide} />
        )}
      </div>
      <div className="kid-card min-w-0 flex-1">
        <p className="text-xl font-black">{title}</p>
        <p className="text-sm font-semibold leading-6 text-muted-foreground">{body}</p>
      </div>
    </div>
  );
}

function HomeScreen() {
  return (
    <Page>
      <section className="calm-panel overflow-hidden bg-[linear-gradient(135deg,hsl(var(--card))_0%,hsl(var(--secondary)/0.20)_46%,hsl(var(--accent)/0.16)_100%)] p-5 sm:p-7">
        <div className="grid gap-5 lg:grid-cols-[1fr_0.85fr] lg:items-center">
          <div>
            <p className="mb-2 text-sm font-bold uppercase tracking-wide text-primary">Calm Valley</p>
            <h1 className="mb-4 text-4xl font-black leading-tight sm:text-5xl">How can your dinosaur friends help?</h1>
            <p className="mb-6 max-w-xl text-lg font-semibold leading-7 text-muted-foreground">
              Pick one. You can stop anytime.
            </p>
            <div className="grid gap-3">
              <Link className="soft-button-primary min-h-20 justify-between text-xl" to="/tools">
                <span className="flex items-center gap-3">
                  <Hand className="h-6 w-6" strokeWidth={1.75} />
                  Help Me Calm
                </span>
                <ChevronRight className="h-6 w-6" strokeWidth={1.75} />
              </Link>
              <Link className="soft-button-secondary min-h-16 justify-between text-base" to="/settings">
                <span className="flex items-center gap-3">
                  <ShieldCheck className="h-5 w-5" strokeWidth={1.75} />
                  Ask a grown-up
                </span>
                <ChevronRight className="h-5 w-5" strokeWidth={1.75} />
              </Link>
            </div>
          </div>
          <div className="mx-auto -mb-3 -mt-2 max-w-sm lg:my-0">
            <DinoFriends />
            <div className="mt-2 grid grid-cols-2 gap-2 text-center text-xs font-black text-muted-foreground">
              <span className="rounded-lg bg-primary/15 px-3 py-2">{characterNames.rex}: big energy</span>
              <span className="rounded-lg bg-accent/15 px-3 py-2">{characterNames.trixie}: quiet safety</span>
            </div>
          </div>
        </div>
      </section>

      <section className="mt-5 grid gap-3 lg:grid-cols-3">
        <HomeAction icon={Wind} location={characterNames.trixie} label="Help Me Calm" sublabel="Breathe and feel safe" to="/tools" tone="secondary" />
        <HomeAction icon={HeartPulse} location={characterNames.rex} label="Help Me Move" sublabel="Shake out busy energy" to="/help/restless-body" tone="primary" />
        <HomeAction icon={ListChecks} location="Feelings" label="How Do I Feel?" sublabel="Point to a feeling" to="/focus" tone="accent" />
      </section>

      <section className="mt-5 grid gap-4 lg:grid-cols-[0.95fr_1.05fr]">
        <div className="kid-card flex min-h-32 items-center gap-3">
          <div className="relative h-24 w-24 shrink-0">
            <DinoBuddy kind="trixie" />
          </div>
          <div className="min-w-0">
            <h2 className="mb-1 text-2xl font-black">{characterNames.trixie} says:</h2>
            <p className="text-base font-semibold leading-6 text-muted-foreground">You do not have to explain everything.</p>
          </div>
        </div>
        <div className="kid-card flex min-h-32 items-center gap-3">
          <div className="relative h-24 w-24 shrink-0">
            <DinoBuddy kind="rex" />
          </div>
          <div className="min-w-0">
            <h2 className="mb-1 text-2xl font-black">{characterNames.rex} says:</h2>
            <p className="text-base font-semibold leading-6 text-muted-foreground">Let’s help your body feel steady.</p>
          </div>
        </div>
      </section>
    </Page>
  );
}

function HomeAction({
  icon: Icon,
  location,
  label,
  sublabel,
  to,
  tone,
}: {
  icon: LucideIcon;
  location: string;
  label: string;
  sublabel: string;
  to: string;
  tone: "primary" | "secondary" | "accent";
}) {
  const toneClass = {
    primary: "bg-primary/20 text-primary",
    secondary: "bg-secondary/20 text-secondary",
    accent: "bg-accent/20 text-accent",
  }[tone];

  return (
    <Link className="kid-card flex min-h-32 items-center gap-4" to={to}>
      <span className={`grid h-14 w-14 shrink-0 place-items-center rounded-lg ${toneClass}`}>
        <Icon className="h-7 w-7" strokeWidth={1.75} />
      </span>
      <span className="min-w-0 flex-1">
        <span className="mb-1 block text-xs font-bold uppercase tracking-wide text-primary">{location}</span>
        <span className="block text-xl font-black leading-tight">{label}</span>
        <span className="mt-1 block text-sm font-semibold leading-5 text-muted-foreground">{sublabel}</span>
      </span>
      <ChevronRight className="h-5 w-5 shrink-0 text-muted-foreground" strokeWidth={1.75} />
    </Link>
  );
}

function DinoFriends() {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      animate={reduceMotion ? undefined : { y: [0, -5, 0] }}
      aria-label={`${characterNames.rex} and ${characterNames.trixie}, friendly dinosaur guides`}
      className="relative h-56 w-80 max-w-full overflow-visible"
      transition={{ duration: 6.4, ease: "easeInOut", repeat: Infinity }}
    >
      <div className="absolute inset-x-2 bottom-2 h-16 rounded-[999px] bg-primary/10" />
      <div className="absolute bottom-1 left-0 h-40 w-40">
        <DinoBuddy kind="rex" />
      </div>
      <div className="absolute bottom-0 right-0 h-40 w-44">
        <DinoBuddy kind="trixie" />
      </div>
      <div className="absolute left-20 top-3 max-w-44 rounded-lg border border-border/60 bg-card/90 px-3 py-2 text-sm font-black shadow-soft">
        We can choose together.
      </div>
    </motion.div>
  );
}

function DinoBuddy({ kind }: { kind: "rex" | "trixie" }) {
  const reduceMotion = useReducedMotion();
  const isRex = kind === "rex";
  const name = isRex ? characterNames.rex : characterNames.trixie;
  const image = isRex ? characterImages.rex : characterImages.trixie;

  return (
    <motion.div
      animate={reduceMotion ? undefined : isRex ? { rotate: [0, -1, 1, 0] } : { y: [0, -3, 0] }}
      aria-label={isRex ? `${name} the friendly T-Rex` : `${name} the caring Triceratops`}
      className="relative h-full w-full"
      transition={{ duration: isRex ? 4.8 : 5.6, ease: "easeInOut", repeat: Infinity }}
    >
      <img
        alt=""
        aria-hidden="true"
        className="h-full w-full object-contain drop-shadow-[0_14px_22px_hsl(var(--foreground)/0.16)]"
        decoding="async"
        loading="eager"
        src={image}
      />
      <div className={`absolute bottom-1 rounded-full bg-card/90 px-2 py-1 text-[0.62rem] font-black shadow-soft ${isRex ? "right-5" : "left-5"}`}>
        {name}
      </div>
    </motion.div>
  );
}

function SmallModeCard({ mode }: { mode: RegulationMode }) {
  const Icon = mode.icon;

  return (
    <Link className="kid-card flex min-h-24 items-center gap-3" to={`/help/${mode.id}`}>
      <span className={`grid h-14 w-14 shrink-0 place-items-center rounded-lg ${mode.colorClass}`}>
        <Icon className="h-7 w-7" strokeWidth={1.75} />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-xl font-black">{mode.childLabel}</span>
        <span className="block text-sm font-semibold text-muted-foreground">{mode.description}</span>
      </span>
      <ChevronRight className="h-5 w-5 shrink-0 text-muted-foreground" strokeWidth={1.75} />
    </Link>
  );
}

function HelpScreen() {
  const { modeId } = useParams();
  const activeMode = modes.find((mode) => mode.id === modeId) ?? modes[0];

  return (
    <Page>
      <div className="mb-5">
        <p className="mb-2 text-sm font-bold uppercase tracking-wide text-primary">pick one picture</p>
        <h1 className="text-4xl font-black leading-tight sm:text-5xl">What feels wrong?</h1>
      </div>
      <div className="grid gap-4 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-1">
          {modes.map((mode) => (
            <SmallModeCard key={mode.id} mode={mode} />
          ))}
        </div>
        <ActiveMode mode={activeMode} />
      </div>
    </Page>
  );
}

function ActiveMode({ mode }: { mode: RegulationMode }) {
  const guide = mode.tool === "rhythm" || mode.id === "restless-body" ? "rex" : "trixie";
  const guideName = guide === "rex" ? characterNames.rex : characterNames.trixie;

  return (
    <section className="calm-panel p-5 sm:p-6">
      <div className="mb-5 flex items-center gap-4">
        <div className="h-28 w-24 shrink-0">
          <DinoBuddy kind={guide} />
        </div>
        <div>
          <p className="text-sm font-bold uppercase tracking-wide text-primary">{guideName} can help</p>
          <h2 className="text-3xl font-black">{mode.title}</h2>
          <p className="mt-1 text-base font-semibold text-muted-foreground">{mode.prompt}</p>
        </div>
      </div>
      <div className="mb-6 grid grid-cols-2 gap-3">
        {mode.steps.map((step) => (
          <div className="kid-tile min-h-20" key={step}>
            <p className="text-lg font-black leading-snug">{step}</p>
          </div>
        ))}
      </div>
      {mode.tool === "breathing" && <BreathingTool />}
      {mode.tool === "grounding" && <GroundingTool />}
      {mode.tool === "rhythm" && <RhythmTool />}
      {mode.tool === "quiet" && <QuietTimer />}
    </section>
  );
}

function ToolsScreen() {
  const [tab, setTab] = useState("breath");
  const tabs = [
    { id: "breath", label: "Breathe", icon: Wind },
    { id: "beat", label: "Tap", icon: HeartPulse },
    { id: "sound", label: "Sounds", icon: Headphones },
    { id: "scan", label: "Body", icon: Hand },
  ];

  return (
    <Page>
      <div className="mb-5">
        <p className="mb-2 text-sm font-bold uppercase tracking-wide text-primary">calm tools</p>
        <h1 className="text-4xl font-black leading-tight sm:text-5xl">Pick one soft tool</h1>
      </div>
      <div className="mb-4 grid grid-cols-4 gap-2">
        {tabs.map((item) => {
          const Icon = item.icon;
          return (
            <button
              className={`soft-button min-h-20 flex-col px-2 text-sm ${tab === item.id ? "bg-primary text-primary-foreground" : "bg-muted/55 text-muted-foreground hover:text-foreground"}`}
              key={item.id}
              onClick={() => setTab(item.id)}
              type="button"
            >
              <Icon className="h-6 w-6" strokeWidth={1.75} />
              {item.label}
            </button>
          );
        })}
      </div>
      <Link className="kid-card mb-4 flex items-center gap-4" to="/games">
        <span className="grid h-12 w-12 shrink-0 place-items-center rounded-lg bg-accent/20 text-accent">
          <Gamepad2 className="h-6 w-6" strokeWidth={1.75} />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block text-xl font-black">Open gentle games</span>
          <span className="block text-sm font-semibold text-muted-foreground">Slow sensory play with no rush.</span>
        </span>
        <ChevronRight className="h-5 w-5 shrink-0 text-muted-foreground" strokeWidth={1.75} />
      </Link>
      {tab === "breath" && <ToolPanel title="Breathe with me" icon={Wind} tool={<BreathingTool large />} />}
      {tab === "beat" && <ToolPanel title="Tap tap slow" icon={HeartPulse} tool={<RhythmTool />} />}
      {tab === "sound" && <ToolPanel title="Soft sounds" icon={Headphones} tool={<SoundBoard />} />}
      {tab === "scan" && <ToolPanel title="Relax with me" icon={Hand} tool={<BodyScan />} />}
    </Page>
  );
}

function ToolPanel({ title, icon: Icon, tool }: { title: string; icon: LucideIcon; tool: ReactNode }) {
  return (
    <section className="calm-panel p-5 sm:p-6">
      <div className="mb-5 flex items-center gap-3">
        <span className="grid h-14 w-14 place-items-center rounded-lg bg-secondary/20 text-secondary">
          <Icon className="h-7 w-7" strokeWidth={1.75} />
        </span>
        <h2 className="text-3xl font-black">{title}</h2>
      </div>
      {tool}
    </section>
  );
}

function BreathingTool({ large = false }: { large?: boolean }) {
  const [running, setRunning] = useState(false);
  const [phaseIndex, setPhaseIndex] = useState(0);
  const phase = breathingPhases[phaseIndex];

  useEffect(() => {
    if (!running) {
      return;
    }
    const timer = setTimeout(() => {
      setPhaseIndex((current) => (current + 1) % breathingPhases.length);
    }, phase.duration);
    return () => clearTimeout(timer);
  }, [phase.duration, running]);

  return (
    <div className="grid gap-5 md:grid-cols-[0.9fr_1.1fr] md:items-center">
      <BreathingOrb active={running} large={large} phase={phase} />
      <div>
        <p className="mb-2 text-sm font-bold uppercase tracking-wide text-primary">slow and soft</p>
        <p className="mb-2 text-4xl font-black leading-tight" aria-live="polite">
          {phase.label}
        </p>
        <p className="mb-4 text-lg font-semibold leading-7 text-muted-foreground">
          {running ? phase.helper : "Press Start when ready. You can pause anytime."}
        </p>
        <div className="mb-5">
          <div className="mb-2 flex gap-2" aria-hidden="true">
            {breathingPhases.map((item, index) => (
              <span
                className={`h-2 flex-1 rounded-full ${index <= phaseIndex ? "bg-primary" : "bg-muted"}`}
                key={item.id}
              />
            ))}
          </div>
          <div className="h-2 overflow-hidden rounded-full bg-muted" aria-hidden="true">
            {running ? (
              <motion.div
                animate={{ width: "100%" }}
                className="h-full rounded-full bg-secondary"
                initial={{ width: "0%" }}
                key={phase.id}
                transition={{ duration: phase.duration / 1000, ease: "linear" }}
              />
            ) : (
              <div className="h-full w-0 rounded-full bg-secondary" />
            )}
          </div>
        </div>
        <div className="flex flex-wrap gap-3">
          <button className="soft-button-primary" onClick={() => setRunning((value) => !value)} type="button">
            {running ? <CirclePause className="h-5 w-5" strokeWidth={1.75} /> : <CirclePlay className="h-5 w-5" strokeWidth={1.75} />}
            {running ? "Pause" : "Start"}
          </button>
          <button
            className="soft-button-secondary"
            onClick={() => {
              setRunning(false);
              setPhaseIndex(0);
            }}
            type="button"
          >
            <TimerReset className="h-5 w-5" strokeWidth={1.75} />
            Reset
          </button>
        </div>
      </div>
    </div>
  );
}

function BreathingOrb({
  active = false,
  compact = false,
  large = false,
  phase = breathingPhases[0],
}: {
  active?: boolean;
  compact?: boolean;
  large?: boolean;
  phase?: (typeof breathingPhases)[number];
}) {
  const reduceMotion = useReducedMotion();
  const scale = active ? phase.scale : 0.9;
  const size = compact ? "h-24 w-24" : large ? "h-24 w-24 sm:h-72 sm:w-72" : "h-40 w-40 sm:h-56 sm:w-56";
  const phaseTone = phase.id === "exhale" || phase.id === "rest" ? "bg-secondary/20" : "bg-primary/20";

  return (
    <div className={`relative grid ${size} mx-auto shrink-0 place-items-center rounded-full bg-primary/10`}>
      <motion.div
        animate={reduceMotion || !active ? { opacity: 0.42, scale: 0.94 } : { opacity: [0.35, 0.15, 0.35], scale: [0.9, 1.08, 0.9] }}
        className="absolute h-full w-full rounded-full border border-secondary/30 bg-secondary/10"
        transition={{ duration: phase.duration / 1000, ease: "easeInOut", repeat: active && !reduceMotion ? Infinity : 0 }}
      />
      <motion.div
        animate={reduceMotion ? undefined : { scale }}
        className={`relative grid h-3/4 w-3/4 place-items-center rounded-full border border-primary/30 ${phaseTone} shadow-glow`}
        transition={{ duration: active ? phase.duration / 1000 : 0.4, ease: "easeInOut" }}
      >
        <motion.div
          animate={reduceMotion || !active ? undefined : { scale: phase.id === "hold" ? 1 : [0.96, 1.04, 0.96] }}
          transition={{ duration: phase.duration / 1000, ease: "easeInOut" }}
        >
          <Cloud className="h-16 w-16 text-secondary sm:h-24 sm:w-24" strokeWidth={1.5} />
        </motion.div>
      </motion.div>
    </div>
  );
}

function GroundingTool() {
  const prompts = ["Find one color.", "Touch one thing.", "Hear one sound.", "Slow breath."];
  const [index, setIndex] = useState(0);

  return (
    <div>
      <p className="mb-4 text-4xl font-black leading-tight">{prompts[index]}</p>
      <button className="soft-button-primary w-full sm:w-auto" onClick={() => setIndex((index + 1) % prompts.length)} type="button">
        Next small step
        <ChevronRight className="h-5 w-5" strokeWidth={1.75} />
      </button>
    </div>
  );
}

function RhythmTool() {
  const [running, setRunning] = useState(false);
  const [tempo, setTempo] = useState(54);
  const intervalMs = useMemo(() => Math.round(60000 / tempo), [tempo]);

  useEffect(() => {
    if (running) {
      void audioService.pulseBeat(intervalMs);
    } else if (audioService.current === "beat") {
      audioService.stopAll();
    }
    return () => {
      if (audioService.current === "beat") {
        audioService.stopAll();
      }
    };
  }, [intervalMs, running]);

  return (
    <div className="grid gap-5 md:grid-cols-[0.9fr_1.1fr] md:items-center">
      <motion.div
        animate={running ? { scale: [0.94, 1.06, 0.94] } : { scale: 0.98 }}
        className="mx-auto grid h-60 w-60 place-items-center rounded-full border border-secondary/40 bg-secondary/20"
        transition={{ duration: intervalMs / 1000, repeat: running ? Infinity : 0, ease: "easeInOut" }}
      >
        <div className="grid h-32 w-32 place-items-center rounded-full bg-primary/20 text-primary">
          <Hand className="h-14 w-14" strokeWidth={1.75} />
        </div>
      </motion.div>
      <div>
        <p className="mb-4 text-3xl font-black">Tap softly.</p>
        <label className="mb-5 block">
          <span className="mb-2 block text-base font-bold text-muted-foreground">Slow beat: {tempo}</span>
          <input
            className="w-full accent-primary"
            max="70"
            min="42"
            onChange={(event) => setTempo(Number(event.target.value))}
            type="range"
            value={tempo}
          />
        </label>
        <div className="flex flex-wrap gap-3">
          <button className="soft-button-primary" onClick={() => setRunning((value) => !value)} type="button">
            {running ? <CirclePause className="h-5 w-5" strokeWidth={1.75} /> : <CirclePlay className="h-5 w-5" strokeWidth={1.75} />}
            {running ? "Stop" : "Start"}
          </button>
          <button
            className="soft-button-secondary"
            onClick={() => {
              setRunning(false);
              setTempo(54);
            }}
            type="button"
          >
            <TimerReset className="h-5 w-5" strokeWidth={1.75} />
            Reset
          </button>
        </div>
      </div>
    </div>
  );
}

function SoundBoard() {
  const [playing, setPlaying] = useState<SoundKind | null>(null);
  const sounds: Array<{ id: SoundKind; label: string; detail: string; icon: LucideIcon }> = [
    { id: "rain", label: "Rain", detail: "soft drops", icon: CloudRain },
    { id: "waves", label: "Waves", detail: "slow swish", icon: Volume2 },
    { id: "forest", label: "Leaves", detail: "quiet hush", icon: Leaf },
    { id: "hum", label: "Hum", detail: "warm tone", icon: Headphones },
  ];

  useEffect(() => () => audioService.stopAll(), []);

  return (
    <div>
      <div className="grid grid-cols-2 gap-3">
        {sounds.map((sound) => {
          const Icon = sound.icon;
          return (
            <button
              className={`kid-tile min-h-32 text-left ${playing === sound.id ? "border-primary bg-primary/20" : ""}`}
              key={sound.id}
              onClick={() => {
                if (playing === sound.id) {
                  audioService.stopAll();
                  setPlaying(null);
                  return;
                }
                void audioService.startSound(sound.id);
                setPlaying(sound.id);
              }}
              type="button"
            >
              <Icon className="mb-3 h-8 w-8 text-primary" strokeWidth={1.75} />
              <span className="block text-2xl font-black">{sound.label}</span>
              <span className="text-sm font-semibold text-muted-foreground">{sound.detail}</span>
            </button>
          );
        })}
      </div>
      <button
        className="soft-button-secondary mt-4 w-full sm:w-auto"
        onClick={() => {
          audioService.stopAll();
          setPlaying(null);
        }}
        type="button"
      >
        <CirclePause className="h-5 w-5" strokeWidth={1.75} />
        Stop sound
      </button>
    </div>
  );
}

function BodyScan() {
  const [active, setActive] = useState(false);
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (!active) {
      return;
    }
    const timer = setInterval(() => {
      setStep((current) => (current + 1) % guidedBodyScan.length);
    }, 5200);
    return () => clearInterval(timer);
  }, [active]);

  return (
    <div className="grid gap-5 md:grid-cols-[0.8fr_1.2fr] md:items-center">
      <div className="mx-auto grid h-60 w-40 place-items-center rounded-full border border-secondary/40 bg-secondary/20">
        <div className="grid h-44 w-24 place-items-center rounded-full border border-primary/40 bg-primary/20">
          <Hand className="h-14 w-14 text-primary" strokeWidth={1.75} />
        </div>
      </div>
      <div>
        <p className="mb-4 text-4xl font-black leading-tight">{guidedBodyScan[step]}</p>
        <div className="flex flex-wrap gap-3">
          <button
            className="soft-button-primary"
            onClick={() => {
              setActive((value) => !value);
              if (!active) {
                audioService.speak(guidedBodyScan);
              } else {
                audioService.stopAll();
              }
            }}
            type="button"
          >
            {active ? <CirclePause className="h-5 w-5" strokeWidth={1.75} /> : <CirclePlay className="h-5 w-5" strokeWidth={1.75} />}
            {active ? "Pause" : "Start"}
          </button>
          <button
            className="soft-button-secondary"
            onClick={() => {
              audioService.stopAll();
              setActive(false);
              setStep(0);
            }}
            type="button"
          >
            <TimerReset className="h-5 w-5" strokeWidth={1.75} />
            Reset
          </button>
        </div>
      </div>
    </div>
  );
}

function QuietTimer() {
  const [seconds, setSeconds] = useState(60);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running || seconds <= 0) {
      return;
    }
    const timer = setTimeout(() => setSeconds((value) => value - 1), 1000);
    return () => clearTimeout(timer);
  }, [running, seconds]);

  return (
    <div>
      <div className="mb-4 flex items-center gap-3">
        <Moon className="h-8 w-8 text-secondary" strokeWidth={1.75} />
        <p className="text-5xl font-black">{Math.floor(seconds / 60)}:{String(seconds % 60).padStart(2, "0")}</p>
      </div>
      <p className="mb-5 text-lg font-semibold leading-7 text-muted-foreground">Quiet time. Nothing fast.</p>
      <div className="flex flex-wrap gap-3">
        <button className="soft-button-primary" onClick={() => setRunning((value) => !value)} type="button">
          {running ? <CirclePause className="h-5 w-5" strokeWidth={1.75} /> : <CirclePlay className="h-5 w-5" strokeWidth={1.75} />}
          {running ? "Pause" : "Start"}
        </button>
        <button
          className="soft-button-secondary"
          onClick={() => {
            setRunning(false);
            setSeconds(60);
          }}
          type="button"
        >
          <TimerReset className="h-5 w-5" strokeWidth={1.75} />
          Reset
        </button>
      </div>
    </div>
  );
}

type CalmBubble = {
  id: number;
  x: number;
  y: number;
  size: number;
};

function GamesScreen() {
  return (
    <Page>
      <div className="mb-5">
        <p className="mb-2 text-sm font-bold uppercase tracking-wide text-primary">gentle games</p>
        <h1 className="text-4xl font-black leading-tight sm:text-5xl">Play slowly</h1>
      </div>
      <div className="grid gap-4 lg:grid-cols-[1.15fr_0.85fr]">
        <section className="calm-panel p-5 sm:p-6">
          <div className="mb-5 flex items-center gap-3">
            <span className="grid h-14 w-14 place-items-center rounded-lg bg-accent/20 text-accent">
              <Gamepad2 className="h-7 w-7" strokeWidth={1.75} />
            </span>
            <div>
              <p className="text-sm font-bold uppercase tracking-wide text-primary">lava lamp crystals</p>
              <h2 className="text-3xl font-black">Tap. Watch. Settle.</h2>
            </div>
          </div>
          <CalmJarActivity />
        </section>

        <section>
          <h2 className="mb-3 text-2xl font-black">Other soft play</h2>
          <div className="grid gap-3">
            {calmGames.slice(1).map((game) => {
              const Icon = game.icon;
              return (
                <div className="kid-card" key={game.title}>
                  <span className="mb-4 grid h-12 w-12 place-items-center rounded-lg bg-primary/20 text-primary">
                    <Icon className="h-6 w-6" strokeWidth={1.75} />
                  </span>
                  <h3 className="mb-1 text-2xl font-black">{game.title}</h3>
                  <p className="text-base font-semibold leading-7 text-muted-foreground">{game.summary}</p>
                  <p className="mt-3 text-sm font-bold text-primary">{game.need}</p>
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </Page>
  );
}

function CalmJarActivity() {
  const reduceMotion = useReducedMotion();
  const [bubbles, setBubbles] = useState<CalmBubble[]>([
    { id: 1, x: 22, y: 30, size: 54 },
    { id: 2, x: 58, y: 22, size: 44 },
    { id: 3, x: 74, y: 42, size: 36 },
  ]);
  const [settled, setSettled] = useState(false);

  const addBubble = () => {
    setSettled(false);
    setBubbles((items) => {
      const next: CalmBubble = {
        id: Date.now(),
        x: 16 + Math.round(Math.random() * 66),
        y: 16 + Math.round(Math.random() * 38),
        size: 34 + Math.round(Math.random() * 28),
      };
      return [...items.slice(-7), next];
    });
  };

  return (
    <div className="grid gap-5 md:grid-cols-[0.95fr_1.05fr] md:items-center">
      <div
        aria-label="A calm crystal space with soft settling shapes"
        className="relative mx-auto h-80 w-full max-w-sm overflow-hidden rounded-lg border border-secondary/40 bg-secondary/15 shadow-glow"
        role="img"
      >
        <div className="absolute inset-x-10 top-5 h-4 rounded-full border border-secondary/30 bg-card/70" />
        <div className="absolute inset-x-7 bottom-5 top-8 rounded-b-full rounded-t-lg border border-secondary/35 bg-card/35" />
        {bubbles.map((bubble, index) => (
          <motion.span
            animate={{
              opacity: settled ? 0.58 : 0.9,
              top: settled ? `${64 + (index % 4) * 5}%` : `${bubble.y}%`,
            }}
            className="absolute rounded-full border border-primary/25 bg-primary/25"
            initial={false}
            key={bubble.id}
            style={{
              height: bubble.size,
              left: `${bubble.x}%`,
              width: bubble.size,
            }}
            transition={{
              duration: reduceMotion ? 0 : 2.8 + index * 0.18,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>
      <div>
        <p className="mb-2 text-sm font-bold uppercase tracking-wide text-primary">busy energy can slow down</p>
        <p className="mb-3 text-4xl font-black leading-tight" aria-live="polite">
          {settled ? "Settling softly" : "Add one soft crystal"}
        </p>
        <p className="mb-5 text-lg font-semibold leading-7 text-muted-foreground">
          A child can tap once, watch movement slow, then choose another small action with Rex or Trixie.
        </p>
        <div className="flex flex-wrap gap-3">
          <button className="soft-button-primary" onClick={addBubble} type="button">
            <Cloud className="h-5 w-5" strokeWidth={1.75} />
            Add crystal
          </button>
          <button className="soft-button-secondary" onClick={() => setSettled(true)} type="button">
            <Leaf className="h-5 w-5" strokeWidth={1.75} />
            Let it settle
          </button>
          <button
            className="soft-button-secondary"
            onClick={() => {
              setSettled(false);
              setBubbles([]);
            }}
            type="button"
          >
            <TimerReset className="h-5 w-5" strokeWidth={1.75} />
            Clear
          </button>
        </div>
      </div>
    </div>
  );
}

function StoriesScreen() {
  const [activeTitle, setActiveTitle] = useState(storyScenes[0]?.title ?? "");
  const [sceneIndex, setSceneIndex] = useState(0);
  const activeStory = storyScenes.find((story) => story.title === activeTitle) ?? storyScenes[0];
  const activeScene = activeStory.scenes[sceneIndex];
  const storyMeta = stories.find((story) => story.title === activeStory.title);

  const chooseStory = (title: string) => {
    audioService.stopAll();
    setActiveTitle(title);
    setSceneIndex(0);
  };

  const moveNext = () => {
    audioService.stopAll();
    setSceneIndex((current) => (current + 1) % activeStory.scenes.length);
  };

  return (
    <Page>
      <div className="mb-5">
        <p className="mb-2 text-sm font-bold uppercase tracking-wide text-primary">quiet stories</p>
        <h1 className="text-4xl font-black leading-tight sm:text-5xl">Soft story time</h1>
      </div>
      <div className="grid gap-4 lg:grid-cols-[0.72fr_1.28fr]">
        <div className="grid gap-3">
          {stories.map((story) => (
            <button
              className={`kid-card min-h-32 text-left ${activeTitle === story.title ? "border-primary bg-primary/15" : ""}`}
              key={story.title}
              onClick={() => chooseStory(story.title)}
              type="button"
            >
              <img
                alt=""
                className="mb-4 aspect-[16/9] w-full rounded-lg object-cover"
                src={story.image}
              />
              <p className="mb-1 text-sm font-bold text-primary">{story.minutes}</p>
              <h2 className="text-2xl font-black">{story.title}</h2>
              <p className="mt-1 text-sm font-semibold text-muted-foreground">{story.theme}</p>
            </button>
          ))}
        </div>

        <section className="calm-panel p-5 sm:p-6">
          <img
            alt={`${activeStory.title} story scene`}
            className="mb-5 aspect-[16/9] w-full rounded-lg object-cover"
            src={storyMeta?.image}
          />
          <div className="mb-5 flex items-center gap-3">
            <span className="grid h-14 w-14 place-items-center rounded-lg bg-secondary/20 text-secondary">
              <BookOpen className="h-7 w-7" strokeWidth={1.75} />
            </span>
            <div>
              <p className="text-sm font-bold text-primary">{storyMeta?.minutes ?? "3 min"}</p>
              <h2 className="text-3xl font-black">{activeStory.title}</h2>
            </div>
          </div>
          <div className="mb-5 rounded-lg border border-border/70 bg-muted/65 p-5">
            <p className="text-3xl font-black leading-tight" aria-live="polite">
              {activeScene.text}
            </p>
          </div>
          <div className="mb-5 grid gap-2 sm:grid-cols-2">
            {activeScene.choices.map((choice) => (
              <button className="kid-tile text-left text-xl font-black" key={choice} onClick={moveNext} type="button">
                {choice}
              </button>
            ))}
          </div>
          <div className="flex flex-wrap gap-3">
            <button
              className="soft-button-primary"
              onClick={() => audioService.speak(activeStory.scenes.map((scene) => scene.text))}
              type="button"
            >
              <Volume2 className="h-5 w-5" strokeWidth={1.75} />
              Read to me
            </button>
            <button className="soft-button-secondary" onClick={() => audioService.stopAll()} type="button">
              <CirclePause className="h-5 w-5" strokeWidth={1.75} />
              Stop voice
            </button>
          </div>
        </section>
      </div>
    </Page>
  );
}

function FocusScreen() {
  const [checked, setChecked] = useState<string[]>([]);
  const [routineDone, setRoutineDone] = useState<string[]>([]);

  return (
    <Page>
      <div className="mb-5">
        <p className="mb-2 text-sm font-bold uppercase tracking-wide text-primary">one tiny step</p>
        <h1 className="text-4xl font-black leading-tight sm:text-5xl">Start small</h1>
      </div>
      <div className="grid gap-4 lg:grid-cols-[0.95fr_1.05fr]">
        <section>
          <h2 className="mb-3 text-2xl font-black">Tiny cards</h2>
          <div className="grid gap-3">
            {focusSteps.map((step) => {
              const done = checked.includes(step);
              return (
                <button
                  className={`kid-tile flex min-h-20 items-center gap-3 text-left ${done ? "border-primary bg-primary/20" : ""}`}
                  key={step}
                  onClick={() => setChecked((items) => (done ? items.filter((item) => item !== step) : [...items, step]))}
                  type="button"
                >
                  <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-lg ${done ? "bg-primary text-primary-foreground" : "bg-card"}`}>
                    {done && <Check className="h-5 w-5" strokeWidth={2} />}
                  </span>
                  <span className="text-xl font-black">{step}</span>
                </button>
              );
            })}
          </div>
        </section>
        <section>
          <h2 className="mb-3 text-2xl font-black">How does your body feel?</h2>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {feelings.map((feeling) => {
              const Icon = feeling.icon;
              return (
                <button className={`kid-tile min-h-28 ${feeling.color}`} key={feeling.label} type="button">
                  <Icon className="mb-3 h-7 w-7" strokeWidth={1.75} />
                  <span className="text-2xl font-black">{feeling.label}</span>
                </button>
              );
            })}
          </div>
        </section>
      </div>

      <section className="mt-6">
        <h2 className="mb-3 text-2xl font-black">Picture routines</h2>
        <div className="grid gap-4 md:grid-cols-3">
          {routines.map((routine) => (
            <div className="kid-card" key={routine.title}>
              <h3 className="mb-3 text-2xl font-black">{routine.title}</h3>
              <div className="grid gap-2">
                {routine.steps.map((step) => {
                  const key = `${routine.title}-${step}`;
                  const done = routineDone.includes(key);
                  return (
                    <button
                      className={`flex min-h-14 items-center gap-3 rounded-lg border border-border/70 p-3 text-left transition ${
                        done ? "bg-primary/20" : "bg-muted/70"
                      }`}
                      key={key}
                      onClick={() => setRoutineDone((items) => (done ? items.filter((item) => item !== key) : [...items, key]))}
                      type="button"
                    >
                      <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-lg ${done ? "bg-primary text-primary-foreground" : "bg-card"}`}>
                        {done ? <Check className="h-5 w-5" strokeWidth={2} /> : <Leaf className="h-5 w-5 text-primary" strokeWidth={1.75} />}
                      </span>
                      <span className="text-base font-black">{step}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </section>
    </Page>
  );
}

function GrownUpScreen() {
  const [unlocked, setUnlocked] = useState(false);
  const [lowStim, setLowStim] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(true);
  const [largeText, setLargeText] = useState(true);
  const [sensoryMode, setSensoryMode] = useState<"Quiet" | "Balanced" | "Playful">("Balanced");

  return (
    <Page>
      <div className="mb-5">
        <p className="mb-2 text-sm font-bold uppercase tracking-wide text-primary">grown-up area</p>
        <h1 className="text-4xl font-black leading-tight sm:text-5xl">For carers</h1>
      </div>
      {!unlocked ? (
        <section className="calm-panel p-5">
          <MascotSpeech title="Grown-up check" body="This space has settings and notes for adults." />
          <button className="soft-button-primary mt-4 w-full sm:w-auto" onClick={() => setUnlocked(true)} type="button">
            <ShieldCheck className="h-5 w-5" strokeWidth={1.75} />
            I am a grown-up
          </button>
        </section>
      ) : (
        <div className="grid gap-4">
          <section className="calm-panel p-5">
            <div className="mb-4 flex items-center gap-3">
              <span className="grid h-12 w-12 place-items-center rounded-lg bg-primary/20 text-primary">
                <SlidersHorizontal className="h-6 w-6" strokeWidth={1.75} />
              </span>
              <div>
                <p className="text-sm font-bold uppercase tracking-wide text-primary">sensory level</p>
                <h2 className="text-2xl font-black">Choose the day’s energy</h2>
              </div>
            </div>
            <div className="grid gap-2 sm:grid-cols-3">
              {(["Quiet", "Balanced", "Playful"] as const).map((mode) => (
                <button
                  className={`kid-tile text-left ${sensoryMode === mode ? "border-primary bg-primary/20" : ""}`}
                  key={mode}
                  onClick={() => setSensoryMode(mode)}
                  type="button"
                >
                  <span className="block text-xl font-black">{mode}</span>
                  <span className="mt-1 block text-sm font-semibold text-muted-foreground">
                    {mode === "Quiet" && "Softest motion and simplest screens."}
                    {mode === "Balanced" && "Gentle motion with clear choices."}
                    {mode === "Playful" && "More warmth while staying calm."}
                  </span>
                </button>
              ))}
            </div>
          </section>

          <section className="grid gap-4 md:grid-cols-3">
            <InfoTile title="Open access" body="The app opens straight into support tools with no setup step." />
            <InfoTile title="Gentle motion" body="Movement is slow, soft, and respectful of reduced-motion settings." />
            <InfoTile title="Local tools" body="Breathing, rhythm, quiet time, focus, and sounds work without a backend." />
            <InfoTile title="Privacy first" body="No account screen, no ads, no tracking service, and no child profile is required." />
            <InfoTile title="Caregiver support" body="Use this alongside adult care, especially during distress or unsafe behaviour." />
            <InfoTile title="No clinical promise" body="The app supports regulation practice but does not diagnose, treat, or replace professional care." />
            <ToggleTile checked={lowStim} label="Low stimulation mode" onChange={() => setLowStim((value) => !value)} />
            <ToggleTile checked={reducedMotion} label="Reduced motion first" onChange={() => setReducedMotion((value) => !value)} />
            <ToggleTile checked={largeText} label="Large text" onChange={() => setLargeText((value) => !value)} />
          </section>
        </div>
      )}
    </Page>
  );
}

function ToggleTile({ checked, label, onChange }: { checked: boolean; label: string; onChange: () => void }) {
  return (
    <button className={`kid-card text-left ${checked ? "border-primary bg-primary/20" : ""}`} onClick={onChange} type="button">
      <span className={`mb-3 grid h-10 w-10 place-items-center rounded-lg ${checked ? "bg-primary text-primary-foreground" : "bg-muted"}`}>
        {checked && <Check className="h-5 w-5" strokeWidth={2} />}
      </span>
      <span className="block text-xl font-black">{label}</span>
      <span className="mt-1 block text-sm font-semibold text-muted-foreground">{checked ? "On" : "Off"}</span>
    </button>
  );
}

function InfoTile({ title, body }: { title: string; body: string }) {
  return (
    <div className="kid-card">
      <h2 className="mb-2 text-2xl font-black">{title}</h2>
      <p className="text-base font-semibold leading-7 text-muted-foreground">{body}</p>
    </div>
  );
}

export default App;
