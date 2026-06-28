import {
  Brain,
  CloudRain,
  Ear,
  FlameKindling,
  Heart,
  Moon,
  Move,
  Sparkles,
  Waves,
  Wind,
} from "lucide-react";
import type { ComponentType } from "react";

export type RegulationMode = {
  id: string;
  title: string;
  childLabel: string;
  description: string;
  icon: ComponentType<{ className?: string; strokeWidth?: number }>;
  steps: string[];
  tool: "breathing" | "grounding" | "rhythm" | "quiet";
};

export const modes: RegulationMode[] = [
  {
    id: "too-loud",
    title: "Too Loud",
    childLabel: "The world feels loud",
    description: "Lower the input, soften the room, and find one steady thing.",
    icon: Ear,
    tool: "grounding",
    steps: [
      "Put both feet somewhere steady.",
      "Let your shoulders drop a little.",
      "Name one quiet thing you can see.",
      "Press your hands together and count five slow squeezes.",
    ],
  },
  {
    id: "big-feelings",
    title: "Big Feelings",
    childLabel: "My feelings feel huge",
    description: "Make room for the feeling without letting it drive the bus.",
    icon: Heart,
    tool: "breathing",
    steps: [
      "Place one hand on your chest.",
      "Breathe in like you are smelling warm toast.",
      "Breathe out like you are cooling soup.",
      "Say quietly: this feeling can move through me.",
    ],
  },
  {
    id: "restless-body",
    title: "Restless Body",
    childLabel: "My body needs to move",
    description: "Use gentle rhythm so movement becomes organized.",
    icon: Move,
    tool: "rhythm",
    steps: [
      "Tap your knees with the soft beat.",
      "Keep your jaw loose.",
      "Slow the tapping when the circle slows.",
      "Pause and notice if your body feels different.",
    ],
  },
  {
    id: "brain-fog",
    title: "Brain Fog",
    childLabel: "My thoughts are tangled",
    description: "Clear one tiny space in the mind before choosing what comes next.",
    icon: Brain,
    tool: "grounding",
    steps: [
      "Look around and find three gentle shapes.",
      "Touch something with texture.",
      "Take one slow breath before you answer any question.",
      "Choose only the next small thing.",
    ],
  },
  {
    id: "bedtime",
    title: "Bedtime Calm",
    childLabel: "My body is awake at bedtime",
    description: "A low-light settling path for evenings.",
    icon: Moon,
    tool: "quiet",
    steps: [
      "Make the screen dim and the room simple.",
      "Let your hands rest like heavy blankets.",
      "Listen for the softest sound nearby.",
      "Imagine your thoughts floating past like leaves.",
    ],
  },
];

export const toolCards = [
  {
    title: "Bubble Breath",
    summary: "A slow visual breath with clear in and out cues.",
    icon: Wind,
  },
  {
    title: "Steady Beat",
    summary: "A gentle pulse for tapping, swaying, or settling.",
    icon: Waves,
  },
  {
    title: "Soft Sounds",
    summary: "Rain, waves, forest, and warm hum without sharp tones.",
    icon: CloudRain,
  },
  {
    title: "Body Check",
    summary: "A short scan to unclench and notice safe places.",
    icon: Sparkles,
  },
];

export const feelings = [
  { label: "too loud", color: "bg-secondary/20" },
  { label: "mad", color: "bg-accent/20" },
  { label: "worried", color: "bg-primary/20" },
  { label: "wobbly", color: "bg-muted" },
  { label: "tired", color: "bg-secondary/20" },
  { label: "okay now", color: "bg-primary/20" },
];

export const stories = [
  {
    title: "The Little Lantern",
    minutes: "4 min",
    theme: "A gentle story for a busy mind.",
    body: "A little lantern learned it did not need to shine brighter when the night grew busy. It only needed a quiet place to glow.",
  },
  {
    title: "Pebble Pocket",
    minutes: "3 min",
    theme: "A small grounding story.",
    body: "A smooth pebble waited in a pocket and reminded every hurried thought that small and steady can be enough.",
  },
  {
    title: "Cloud Train",
    minutes: "5 min",
    theme: "For bedtime or rest.",
    body: "Clouds moved slowly across a sleepy sky, each one carrying away a thought that did not need to stay.",
  },
];

export const focusSteps = [
  "Pick one tiny job.",
  "Clear one thing from the space.",
  "Set a soft timer.",
  "Start for two minutes.",
  "Take a quiet pause.",
];

export const guidedBodyScan = [
  "Notice your feet. Let them be heavy.",
  "Notice your knees. They do not need to work right now.",
  "Notice your hands. Open and close them softly.",
  "Notice your face. Let your forehead smooth out.",
  "Take one easy breath and come back when you are ready.",
];

export const FlameIcon = FlameKindling;
