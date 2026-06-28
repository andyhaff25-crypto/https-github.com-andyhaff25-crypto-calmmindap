import { useEffect, useMemo, useState, type ComponentType, type ReactNode } from "react";
import { Link, Navigate, Route, Routes, useLocation, useNavigate, useParams } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowLeft,
  BookOpen,
  Check,
  ChevronRight,
  CirclePause,
  CirclePlay,
  Headphones,
  HeartPulse,
  Home,
  Leaf,
  ListChecks,
  Moon,
  Settings,
  ShieldCheck,
  Sparkles,
  TimerReset,
  Volume2,
  Wind,
} from "lucide-react";
import {
  FlameIcon,
  feelings,
  focusSteps,
  guidedBodyScan,
  modes,
  stories,
  toolCards,
  type RegulationMode,
} from "./data/regulation";
import { audioService, type SoundKind } from "./services/AudioService";

const navItems = [
  { path: "/", label: "Home", icon: Home },
  { path: "/tools", label: "Tools", icon: HeartPulse },
  { path: "/stories", label: "Stories", icon: BookOpen },
  { path: "/focus", label: "Focus", icon: ListChecks },
  { path: "/settings", label: "Grown-up", icon: Settings },
];

function App() {
  return (
    <div className="min-h-screen overflow-hidden bg-background">
      <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_top_left,hsl(var(--primary)/0.18),transparent_34%),radial-gradient(circle_at_bottom_right,hsl(var(--secondary)/0.14),transparent_30%)]" />
      <div className="relative mx-auto flex min-h-screen w-full max-w-6xl flex-col px-4 pb-24 pt-4 sm:px-6 lg:px-8">
        <TopBar />
        <main className="flex-1">
          <AnimatePresence mode="wait">
            <Routes>
              <Route path="/" element={<HomeScreen />} />
              <Route path="/help" element={<HelpScreen />} />
              <Route path="/help/:modeId" element={<HelpScreen />} />
              <Route path="/tools" element={<ToolsScreen />} />
              <Route path="/stories" element={<StoriesScreen />} />
              <Route path="/focus" element={<FocusScreen />} />
              <Route path="/settings" element={<GrownUpScreen />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </AnimatePresence>
        </main>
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
        className={showBack ? "soft-button-secondary h-11 min-h-11 px-3" : "invisible h-11 min-h-11 px-3"}
        onClick={() => navigate(-1)}
        aria-label="Go back"
        type="button"
      >
        <ArrowLeft className="h-5 w-5" strokeWidth={1.75} />
      </button>
      <Link to="/" className="flex items-center gap-2 rounded-md px-3 py-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
        <span className="grid h-9 w-9 place-items-center rounded-md bg-primary/20 text-primary">
          <Leaf className="h-5 w-5" strokeWidth={1.75} />
        </span>
        <span>
          <span className="block text-sm font-semibold leading-4">Calm Mind</span>
          <span className="block text-xs text-muted-foreground">kid calm tools</span>
        </span>
      </Link>
      <Link className="soft-button-quiet h-11 min-h-11 px-3" to="/settings" aria-label="Grown-up settings">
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
              className={`flex min-h-14 flex-col items-center justify-center rounded-md text-[0.72rem] font-medium transition ${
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

function HomeScreen() {
  return (
    <Page>
      <section className="grid gap-4 lg:grid-cols-[1.05fr_0.95fr] lg:items-stretch">
        <div className="calm-panel overflow-hidden p-5 sm:p-7">
          <div className="mb-6 flex items-start gap-4">
            <BreathingOrb compact />
            <div>
              <p className="mb-2 text-sm font-semibold text-primary">help right now</p>
              <h1 className="max-w-2xl text-3xl font-bold leading-tight sm:text-5xl">Find calm when everything feels too much.</h1>
            </div>
          </div>
          <p className="mb-6 max-w-2xl text-base leading-7 text-muted-foreground sm:text-lg">
            Pick what feels closest. Calm Mind will keep the next step small, gentle, and clear.
          </p>
          <Link className="soft-button-primary w-full text-base sm:w-auto" to="/help">
            <FlameIcon className="h-5 w-5" strokeWidth={1.75} />
            I feel overwhelmed
            <ChevronRight className="h-5 w-5" strokeWidth={1.75} />
          </Link>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
          {modes.slice(0, 3).map((mode) => (
            <ModeLink key={mode.id} mode={mode} />
          ))}
        </div>
      </section>

      <section className="mt-6 grid gap-3 md:grid-cols-4">
        {toolCards.map((tool) => {
          const Icon = tool.icon;
          return (
            <Link className="calm-panel block p-4 transition hover:border-primary/60 hover:bg-card" key={tool.title} to="/tools">
              <span className="mb-4 grid h-11 w-11 place-items-center rounded-md bg-secondary/20 text-secondary">
                <Icon className="h-5 w-5" strokeWidth={1.75} />
              </span>
              <h2 className="mb-1 text-base font-semibold">{tool.title}</h2>
              <p className="text-sm leading-6 text-muted-foreground">{tool.summary}</p>
            </Link>
          );
        })}
      </section>
    </Page>
  );
}

function ModeLink({ mode }: { mode: RegulationMode }) {
  const Icon = mode.icon;
  return (
    <Link className="calm-panel flex items-center gap-4 p-4 transition hover:border-primary/60 hover:bg-card" to={`/help/${mode.id}`}>
      <span className="grid h-12 w-12 shrink-0 place-items-center rounded-md bg-primary/20 text-primary">
        <Icon className="h-6 w-6" strokeWidth={1.75} />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-base font-semibold">{mode.childLabel}</span>
        <span className="block text-sm leading-6 text-muted-foreground">{mode.description}</span>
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
        <p className="mb-2 text-sm font-semibold text-primary">small steps</p>
        <h1 className="text-3xl font-bold sm:text-4xl">What feels hard right now?</h1>
      </div>
      <div className="grid gap-4 lg:grid-cols-[0.88fr_1.12fr]">
        <div className="grid gap-3">
          {modes.map((mode) => (
            <ModeLink key={mode.id} mode={mode} />
          ))}
        </div>
        <ActiveMode mode={activeMode} />
      </div>
    </Page>
  );
}

function ActiveMode({ mode }: { mode: RegulationMode }) {
  const Icon = mode.icon;

  return (
    <section className="calm-panel p-5 sm:p-6">
      <div className="mb-5 flex items-center gap-4">
        <span className="grid h-14 w-14 place-items-center rounded-md bg-primary/20 text-primary">
          <Icon className="h-7 w-7" strokeWidth={1.75} />
        </span>
        <div>
          <p className="text-sm font-semibold text-primary">try this now</p>
          <h2 className="text-2xl font-bold">{mode.title}</h2>
        </div>
      </div>
      <ol className="mb-6 grid gap-3">
        {mode.steps.map((step, index) => (
          <li className="flex gap-3 rounded-md border border-border/60 bg-muted/40 p-3" key={step}>
            <span className="grid h-7 w-7 shrink-0 place-items-center rounded-md bg-primary text-sm font-bold text-primary-foreground">
              {index + 1}
            </span>
            <span className="text-base leading-7">{step}</span>
          </li>
        ))}
      </ol>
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
    { id: "beat", label: "Beat", icon: HeartPulse },
    { id: "sound", label: "Sounds", icon: Headphones },
    { id: "scan", label: "Body", icon: Sparkles },
  ];

  return (
    <Page>
      <div className="mb-5 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
        <div>
          <p className="mb-2 text-sm font-semibold text-primary">toolkit</p>
          <h1 className="text-3xl font-bold sm:text-4xl">Gentle tools that do one thing well.</h1>
        </div>
      </div>
      <div className="calm-panel p-2">
        <div className="grid grid-cols-4 gap-2">
          {tabs.map((item) => {
            const Icon = item.icon;
            return (
              <button
                className={`soft-button min-h-14 px-2 ${tab === item.id ? "bg-primary text-primary-foreground" : "bg-muted/55 text-muted-foreground hover:text-foreground"}`}
                key={item.id}
                onClick={() => setTab(item.id)}
                type="button"
              >
                <Icon className="h-5 w-5" strokeWidth={1.75} />
                <span className="hidden sm:inline">{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>
      <div className="mt-4">
        {tab === "breath" && <ToolPanel title="Bubble Breath" icon={Wind} tool={<BreathingTool large />} />}
        {tab === "beat" && <ToolPanel title="Steady Beat" icon={HeartPulse} tool={<RhythmTool />} />}
        {tab === "sound" && <ToolPanel title="Soft Sounds" icon={Headphones} tool={<SoundBoard />} />}
        {tab === "scan" && <ToolPanel title="Body Check" icon={Sparkles} tool={<BodyScan />} />}
      </div>
    </Page>
  );
}

function ToolPanel({
  title,
  icon: Icon,
  tool,
}: {
  title: string;
  icon: ComponentType<{ className?: string; strokeWidth?: number }>;
  tool: ReactNode;
}) {
  return (
    <section className="calm-panel p-5 sm:p-6">
      <div className="mb-5 flex items-center gap-3">
        <span className="grid h-11 w-11 place-items-center rounded-md bg-secondary/20 text-secondary">
          <Icon className="h-5 w-5" strokeWidth={1.75} />
        </span>
        <h2 className="text-2xl font-bold">{title}</h2>
      </div>
      {tool}
    </section>
  );
}

function BreathingTool({ large = false }: { large?: boolean }) {
  const [running, setRunning] = useState(false);
  const [phase, setPhase] = useState<"breathe in" | "breathe out">("breathe in");

  useEffect(() => {
    if (!running) {
      return;
    }
    const timer = setInterval(() => {
      setPhase((current) => (current === "breathe in" ? "breathe out" : "breathe in"));
    }, 4200);
    return () => clearInterval(timer);
  }, [running]);

  return (
    <div className="grid gap-5 md:grid-cols-[0.9fr_1.1fr] md:items-center">
      <BreathingOrb active={running} large={large} phase={phase} />
      <div>
        <p className="mb-4 text-lg font-semibold">{running ? phase : "Ready when you are"}</p>
        <p className="mb-5 leading-7 text-muted-foreground">Follow the soft circle. Inhale as it gathers in. Exhale as it opens out.</p>
        <div className="flex flex-wrap gap-3">
          <button className="soft-button-primary" onClick={() => setRunning((value) => !value)} type="button">
            {running ? <CirclePause className="h-5 w-5" strokeWidth={1.75} /> : <CirclePlay className="h-5 w-5" strokeWidth={1.75} />}
            {running ? "Pause" : "Start"}
          </button>
          <button
            className="soft-button-secondary"
            onClick={() => {
              setRunning(false);
              setPhase("breathe in");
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
  phase = "breathe in",
}: {
  active?: boolean;
  compact?: boolean;
  large?: boolean;
  phase?: string;
}) {
  const reduceMotion = useReducedMotion();
  const scale = active && phase === "breathe out" ? 1.2 : active ? 0.78 : 0.92;
  const size = compact ? "h-20 w-20" : large ? "h-72 w-72" : "h-52 w-52";

  return (
    <div className={`grid ${size} shrink-0 place-items-center rounded-full bg-primary/10`}>
      <motion.div
        animate={reduceMotion ? undefined : { scale }}
        className="grid h-3/4 w-3/4 place-items-center rounded-full border border-primary/30 bg-primary/20 shadow-glow"
        transition={{ duration: 4.2, ease: "easeInOut" }}
      >
        <div className="h-1/2 w-1/2 rounded-full bg-secondary/30" />
      </motion.div>
    </div>
  );
}

function GroundingTool() {
  const prompts = ["Find one soft color.", "Touch something steady.", "Listen for one quiet sound.", "Take one slow breath."];
  const [index, setIndex] = useState(0);

  return (
    <div className="rounded-md border border-border/60 bg-muted/40 p-4">
      <p className="mb-3 text-sm font-semibold text-primary">one thing at a time</p>
      <p className="mb-4 text-2xl font-bold leading-snug">{prompts[index]}</p>
      <button className="soft-button-primary" onClick={() => setIndex((index + 1) % prompts.length)} type="button">
        Next gentle step
        <ChevronRight className="h-5 w-5" strokeWidth={1.75} />
      </button>
    </div>
  );
}

function RhythmTool() {
  const [running, setRunning] = useState(false);
  const [tempo, setTempo] = useState(56);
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
        animate={running ? { scale: [0.92, 1.08, 0.92] } : { scale: 0.96 }}
        className="mx-auto grid h-56 w-56 place-items-center rounded-full border border-secondary/40 bg-secondary/20"
        transition={{ duration: intervalMs / 1000, repeat: running ? Infinity : 0, ease: "easeInOut" }}
      >
        <div className="grid h-28 w-28 place-items-center rounded-full bg-primary/20 text-primary">
          <HeartPulse className="h-11 w-11" strokeWidth={1.75} />
        </div>
      </motion.div>
      <div>
        <p className="mb-4 text-lg font-semibold">Tap, sway, or just watch the pulse.</p>
        <label className="mb-5 block">
          <span className="mb-2 block text-sm font-semibold text-muted-foreground">Gentle pace: {tempo} bpm</span>
          <input
            className="w-full accent-primary"
            max="72"
            min="42"
            onChange={(event) => setTempo(Number(event.target.value))}
            type="range"
            value={tempo}
          />
        </label>
        <div className="flex flex-wrap gap-3">
          <button className="soft-button-primary" onClick={() => setRunning((value) => !value)} type="button">
            {running ? <CirclePause className="h-5 w-5" strokeWidth={1.75} /> : <CirclePlay className="h-5 w-5" strokeWidth={1.75} />}
            {running ? "Stop beat" : "Start beat"}
          </button>
          <button
            className="soft-button-secondary"
            onClick={() => {
              setRunning(false);
              setTempo(56);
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
  const sounds: Array<{ id: SoundKind; label: string; detail: string }> = [
    { id: "rain", label: "soft rain", detail: "light texture" },
    { id: "waves", label: "slow waves", detail: "low and even" },
    { id: "forest", label: "leaf hush", detail: "wide and gentle" },
    { id: "hum", label: "warm hum", detail: "steady tone" },
  ];

  useEffect(() => () => audioService.stopAll(), []);

  return (
    <div>
      <div className="grid gap-3 sm:grid-cols-2">
        {sounds.map((sound) => (
          <button
            className={`rounded-md border p-4 text-left transition ${
              playing === sound.id ? "border-primary bg-primary/20" : "border-border/60 bg-muted/40 hover:border-primary/60"
            }`}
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
            <Volume2 className="mb-3 h-5 w-5 text-primary" strokeWidth={1.75} />
            <span className="block text-lg font-semibold">{sound.label}</span>
            <span className="text-sm text-muted-foreground">{sound.detail}</span>
          </button>
        ))}
      </div>
      <button
        className="soft-button-secondary mt-4"
        onClick={() => {
          audioService.stopAll();
          setPlaying(null);
        }}
        type="button"
      >
        <CirclePause className="h-5 w-5" strokeWidth={1.75} />
        Stop all sound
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
    <div className="rounded-md border border-border/60 bg-muted/40 p-4">
      <p className="mb-2 text-sm font-semibold text-primary">body check</p>
      <p className="mb-5 text-2xl font-bold leading-snug">{guidedBodyScan[step]}</p>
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
    <div className="rounded-md border border-border/60 bg-muted/40 p-4">
      <div className="mb-4 flex items-center gap-3">
        <Moon className="h-6 w-6 text-secondary" strokeWidth={1.75} />
        <p className="text-3xl font-bold">{Math.floor(seconds / 60)}:{String(seconds % 60).padStart(2, "0")}</p>
      </div>
      <p className="mb-5 leading-7 text-muted-foreground">A quiet minute with no tasks. Let your body notice that nothing needs to happen fast.</p>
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

function StoriesScreen() {
  return (
    <Page>
      <div className="mb-5">
        <p className="mb-2 text-sm font-semibold text-primary">quiet stories</p>
        <h1 className="text-3xl font-bold sm:text-4xl">Small stories for settling.</h1>
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        {stories.map((story) => (
          <article className="calm-panel p-5" key={story.title}>
            <BookOpen className="mb-5 h-7 w-7 text-secondary" strokeWidth={1.75} />
            <p className="mb-2 text-sm font-semibold text-primary">{story.minutes}</p>
            <h2 className="mb-2 text-2xl font-bold">{story.title}</h2>
            <p className="mb-4 text-sm leading-6 text-muted-foreground">{story.theme}</p>
            <p className="leading-7">{story.body}</p>
          </article>
        ))}
      </div>
    </Page>
  );
}

function FocusScreen() {
  const [checked, setChecked] = useState<string[]>([]);

  return (
    <Page>
      <div className="mb-5">
        <p className="mb-2 text-sm font-semibold text-primary">focus support</p>
        <h1 className="text-3xl font-bold sm:text-4xl">Make starting feel smaller.</h1>
      </div>
      <div className="grid gap-4 lg:grid-cols-[0.9fr_1.1fr]">
        <section className="calm-panel p-5">
          <h2 className="mb-4 text-2xl font-bold">Tiny start list</h2>
          <div className="grid gap-3">
            {focusSteps.map((step) => {
              const done = checked.includes(step);
              return (
                <button
                  className={`flex items-center gap-3 rounded-md border p-4 text-left transition ${
                    done ? "border-primary bg-primary/20" : "border-border/60 bg-muted/40"
                  }`}
                  key={step}
                  onClick={() => setChecked((items) => (done ? items.filter((item) => item !== step) : [...items, step]))}
                  type="button"
                >
                  <span className={`grid h-7 w-7 shrink-0 place-items-center rounded-md ${done ? "bg-primary text-primary-foreground" : "bg-card"}`}>
                    {done && <Check className="h-4 w-4" strokeWidth={2} />}
                  </span>
                  <span className="font-semibold">{step}</span>
                </button>
              );
            })}
          </div>
        </section>
        <section className="calm-panel p-5">
          <h2 className="mb-4 text-2xl font-bold">Feelings check-in</h2>
          <p className="mb-4 leading-7 text-muted-foreground">Choose one word. No explaining needed.</p>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {feelings.map((feeling) => (
              <button className={`min-h-20 rounded-md border border-border/60 p-3 text-lg font-bold ${feeling.color}`} key={feeling.label} type="button">
                {feeling.label}
              </button>
            ))}
          </div>
        </section>
      </div>
    </Page>
  );
}

function GrownUpScreen() {
  return (
    <Page>
      <div className="mb-5">
        <p className="mb-2 text-sm font-semibold text-primary">grown-up notes</p>
        <h1 className="text-3xl font-bold sm:text-4xl">Simple settings for a calmer app.</h1>
      </div>
      <section className="calm-panel grid gap-4 p-5 md:grid-cols-3">
        <InfoTile title="Open access" body="The app opens straight into support tools so children can get help without any setup step." />
        <InfoTile title="Gentle motion" body="Animations use slow pacing and respect reduced-motion preferences where possible." />
        <InfoTile title="Local tools" body="Breathing, rhythm, quiet time, focus, and sound tools work without a backend." />
      </section>
    </Page>
  );
}

function InfoTile({ title, body }: { title: string; body: string }) {
  return (
    <div className="rounded-md border border-border/60 bg-muted/40 p-4">
      <h2 className="mb-2 text-xl font-bold">{title}</h2>
      <p className="leading-7 text-muted-foreground">{body}</p>
    </div>
  );
}

export default App;
