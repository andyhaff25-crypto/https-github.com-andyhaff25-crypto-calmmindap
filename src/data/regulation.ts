import {
  Brain,
  Cloud,
  CloudRain,
  Ear,
  Eye,
  Gamepad2,
  Hand,
  Heart,
  Leaf,
  Moon,
  Move,
  Sun,
  Waves,
  Wind,
  type LucideIcon,
} from "lucide-react";

export type RegulationMode = {
  id: string;
  title: string;
  childLabel: string;
  shortLabel: string;
  description: string;
  icon: LucideIcon;
  steps: string[];
  tool: "breathing" | "grounding" | "rhythm" | "quiet";
  prompt: string;
  colorClass: string;
};

export const modes: RegulationMode[] = [
  {
    id: "too-loud",
    title: "Too loud",
    childLabel: "Too loud",
    shortLabel: "sound",
    description: "Find one quiet thing.",
    icon: Ear,
    tool: "grounding",
    prompt: "Cover your ears if you need. We can go soft.",
    colorClass: "bg-secondary/20 text-secondary",
    steps: ["Feet down.", "Shoulders soft.", "Find one quiet thing.", "Squeeze hands five times."],
  },
  {
    id: "too-bright",
    title: "Too bright",
    childLabel: "Too bright",
    shortLabel: "light",
    description: "Rest your eyes.",
    icon: Sun,
    tool: "quiet",
    prompt: "Look down or close your eyes for a little rest.",
    colorClass: "bg-accent/20 text-accent",
    steps: ["Look at something dull.", "Blink slowly.", "Make your face soft.", "Rest for one minute."],
  },
  {
    id: "too-busy",
    title: "Too busy",
    childLabel: "Too busy",
    shortLabel: "busy",
    description: "Choose one small thing.",
    icon: Eye,
    tool: "grounding",
    prompt: "Too many things can feel big. Pick just one.",
    colorClass: "bg-primary/20 text-primary",
    steps: ["Find one shape.", "Touch one thing.", "Hear one sound.", "Take one soft breath."],
  },
  {
    id: "big-feelings",
    title: "Big feelings",
    childLabel: "Big feelings",
    shortLabel: "feelings",
    description: "Breathe with the bubble.",
    icon: Heart,
    tool: "breathing",
    prompt: "You are safe. Try this with me.",
    colorClass: "bg-accent/20 text-accent",
    steps: ["Hand on heart.", "Smell the flower.", "Cool the soup.", "Say: I am safe."],
  },
  {
    id: "restless-body",
    title: "Wiggly body",
    childLabel: "Wiggly body",
    shortLabel: "wiggles",
    description: "Tap a slow beat.",
    icon: Move,
    tool: "rhythm",
    prompt: "Your body can move slowly with the beat.",
    colorClass: "bg-secondary/20 text-secondary",
    steps: ["Tap knees.", "Slow taps.", "Loose jaw.", "Pause and feel."],
  },
  {
    id: "brain-fog",
    title: "Tired brain",
    childLabel: "Tired brain",
    shortLabel: "brain",
    description: "Do one tiny step.",
    icon: Brain,
    tool: "grounding",
    prompt: "No rush. One small thing is enough.",
    colorClass: "bg-primary/20 text-primary",
    steps: ["Look around.", "Name one color.", "Take one breath.", "Pick the next tiny thing."],
  },
  {
    id: "bedtime",
    title: "Sleepy calm",
    childLabel: "Sleepy calm",
    shortLabel: "sleep",
    description: "Settle for bedtime.",
    icon: Moon,
    tool: "quiet",
    prompt: "Slow and soft. Your body can rest.",
    colorClass: "bg-muted text-muted-foreground",
    steps: ["Hands heavy.", "Eyes soft.", "Listen low.", "Let thoughts float by."],
  },
];

export const toolCards = [
  {
    title: "Breathe with me",
    summary: "Bubble grows. Bubble rests.",
    icon: Wind,
  },
  {
    title: "Tap tap slow",
    summary: "A soft beat for busy bodies.",
    icon: Waves,
  },
  {
    title: "Soft sounds",
    summary: "Rain, waves, leaves, hum.",
    icon: CloudRain,
  },
  {
    title: "Relax with me",
    summary: "A tiny body map.",
    icon: Hand,
  },
];

export const feelings = [
  { label: "happy", color: "bg-primary/20", icon: Hand },
  { label: "calm", color: "bg-secondary/20", icon: Cloud },
  { label: "excited", color: "bg-accent/20", icon: Sun },
  { label: "busy", color: "bg-primary/20", icon: Brain },
  { label: "frustrated", color: "bg-accent/20", icon: Heart },
  { label: "angry", color: "bg-accent/20", icon: Move },
  { label: "sad", color: "bg-secondary/20", icon: CloudRain },
  { label: "tired", color: "bg-muted", icon: Moon },
  { label: "worried", color: "bg-primary/20", icon: Ear },
];

export const stories = [
  {
    title: "Little Light",
    minutes: "3 min",
    theme: "For busy rooms.",
    body: "Little Light got smaller and softer. The room felt softer too. Slow glow. Slow breath. Safe and warm.",
  },
  {
    title: "Pocket Pebble",
    minutes: "3 min",
    theme: "For grounding.",
    body: "A smooth pebble sat in a pocket. It did not hurry. It just stayed still and helped one hand feel steady.",
  },
  {
    title: "Cloud Train",
    minutes: "4 min",
    theme: "For rest.",
    body: "The cloud train moved slowly. One thought climbed on. Then another. The sky stayed wide and quiet.",
  },
];

export const focusSteps = ["Pick one thing.", "Move one thing away.", "Start small.", "Try two minutes.", "Rest your hands."];

export const routines = [
  {
    title: "Morning",
    steps: ["Drink water.", "Get dressed.", "Pack bag.", "One calm breath."],
  },
  {
    title: "After school",
    steps: ["Shoes off.", "Snack.", "Quiet choice.", "Tell one feeling."],
  },
  {
    title: "Bedtime",
    steps: ["Lights soft.", "Brush teeth.", "Story.", "Sleepy calm."],
  },
];

export const calmGarden = [
  "Named a feeling",
  "Tried a breath",
  "Asked for help",
  "Used a calm tool",
];

export const calmGames = [
  {
    title: "Calm jar",
    summary: "Tap soft bubbles and watch them settle.",
    need: "Good for busy energy.",
    icon: Gamepad2,
  },
  {
    title: "Garden breaths",
    summary: "Grow one quiet leaf after each slow breath.",
    need: "Good for big feelings.",
    icon: Leaf,
  },
  {
    title: "Shape spaces",
    summary: "Put one shape in a calm home.",
    need: "Good for too much visual noise.",
    icon: Hand,
  },
];

export const storyScenes = [
  {
    title: "Little Light",
    scenes: [
      {
        text: "Little Light was in a busy room. It felt too bright and too full.",
        choices: ["Make the light softer", "Look at one calm colour"],
      },
      {
        text: "Little Light got smaller and warmer. The room did not feel so big now.",
        choices: ["Take a slow breath", "Ask for a quiet corner"],
      },
      {
        text: "The soft glow stayed nearby. Little Light could rest and still be safe.",
        choices: ["Read again", "Choose another story"],
      },
    ],
  },
  {
    title: "Pocket Pebble",
    scenes: [
      {
        text: "A smooth pebble sat in a pocket. It did not rush or wiggle.",
        choices: ["Hold it gently", "Feel your feet"],
      },
      {
        text: "One hand squeezed softly. The pebble felt steady and cool.",
        choices: ["Name one thing you feel", "Let your shoulders drop"],
      },
      {
        text: "The pebble stayed calm. The child had a steady thing to remember.",
        choices: ["Read again", "Choose another story"],
      },
    ],
  },
  {
    title: "Cloud Train",
    scenes: [
      {
        text: "The cloud train moved slowly across a wide quiet sky.",
        choices: ["Put one thought on the train", "Watch it move away"],
      },
      {
        text: "Another thought climbed on. The sky still had lots of space.",
        choices: ["Breathe in", "Breathe out"],
      },
      {
        text: "The train kept going. The sky stayed open, soft, and safe.",
        choices: ["Read again", "Choose another story"],
      },
    ],
  },
];

export const guidedBodyScan = [
  "Feet feel heavy.",
  "Knees feel soft.",
  "Hands open and close.",
  "Face gets smooth.",
  "One easy breath.",
];
