import {
  Brain,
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
    prompt: "Trixie says you can cover your ears. We can make a quiet nest.",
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
    prompt: "Trixie can dim the cave lights while your eyes rest.",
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
    prompt: "Too many things can feel big. Rex and Trixie will help you pick one.",
    colorClass: "bg-primary/20 text-primary",
    steps: ["Find one shape.", "Touch one thing.", "Hear one sound.", "Take one soft breath."],
  },
  {
    id: "big-feelings",
    title: "Big feelings",
    childLabel: "Big feelings",
    shortLabel: "feelings",
    description: "Breathe at Waterfall Cove.",
    icon: Heart,
    tool: "breathing",
    prompt: "Trixie says your feelings are important. Try this with us.",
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
    prompt: "Rex has big energy too. Your body can move slowly with the beat.",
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
    prompt: "Rex and Trixie will stay with one tiny step.",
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
    prompt: "Moonlight Lake is slow and soft. Your body can rest.",
    colorClass: "bg-muted text-muted-foreground",
    steps: ["Hands heavy.", "Eyes soft.", "Listen low.", "Let thoughts float by."],
  },
];

export const toolCards = [
  {
    title: "Waterfall breath",
    summary: "Trixie watches the water slow.",
    icon: Wind,
  },
  {
    title: "Rex slow stomp",
    summary: "Big energy gets steady.",
    icon: Waves,
  },
  {
    title: "Quiet nest sounds",
    summary: "Rain, leaves, water, hum.",
    icon: CloudRain,
  },
  {
    title: "Dino body check",
    summary: "Feet, hands, face, breath.",
    icon: Hand,
  },
];

export const feelings = [
  { label: "happy", color: "bg-primary/20", icon: Hand },
  { label: "sad", color: "bg-secondary/20", icon: CloudRain },
  { label: "angry", color: "bg-accent/20", icon: Move },
  { label: "worried", color: "bg-primary/20", icon: Ear },
  { label: "wiggly", color: "bg-accent/20", icon: Sun },
  { label: "tired", color: "bg-muted", icon: Moon },
  { label: "not sure", color: "bg-secondary/20", icon: Brain },
  { label: "need help", color: "bg-primary/20", icon: Heart },
];

export const stories = [
  {
    title: "Trixie and the Loud Cave",
    image: "/story-scenes/trixie-loud-cave.png",
    minutes: "3 min",
    theme: "For noise and busy spaces.",
    body: "Trixie found a quiet corner in the cave. Rex waited nearby and used a soft voice.",
  },
  {
    title: "Rex Waits His Turn",
    image: "/story-scenes/rex-waits-turn.png",
    minutes: "3 min",
    theme: "For frustration and waiting.",
    body: "Rex wanted to stomp first. He squeezed his paws, breathed once, and tried again.",
  },
  {
    title: "Moonlight Lake",
    image: "/story-scenes/moonlight-lake.png",
    minutes: "4 min",
    theme: "For bedtime and rest.",
    body: "Rex and Trixie watched moon ripples move across the lake. The valley became soft and quiet.",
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
    title: "Lava lamp crystals",
    summary: "Tap soft crystals and watch them settle.",
    need: "Good for busy energy.",
    icon: Gamepad2,
  },
  {
    title: "Garden breaths",
    summary: "Grow one quiet fern after each slow breath.",
    need: "Good for big feelings.",
    icon: Leaf,
  },
  {
    title: "Dino egg spaces",
    summary: "Put one egg in a calm nest.",
    need: "Good for too much visual noise.",
    icon: Hand,
  },
];

export const storyScenes = [
  {
    title: "Trixie and the Loud Cave",
    scenes: [
      {
        text: "Trixie stepped into a cave that echoed too much. Her body wanted a quiet moment.",
        choices: ["Find a quiet nest", "Ask Rex to use a soft voice"],
      },
      {
        text: "Rex listened. He stomped more softly and helped Trixie find one calm crystal.",
        choices: ["Take a slow breath", "Look at the crystal"],
      },
      {
        text: "The cave still had sounds, but Trixie had space. She felt safe enough to stay or leave.",
        choices: ["Read again", "Choose another story"],
      },
    ],
  },
  {
    title: "Rex Waits His Turn",
    scenes: [
      {
        text: "Rex wanted the first turn at Stomping Meadow. His tail felt speedy.",
        choices: ["Squeeze paws", "Stomp five slow steps"],
      },
      {
        text: "Trixie said, \"Your body is telling us something.\" Rex breathed before he chose.",
        choices: ["Ask for help", "Try another way"],
      },
      {
        text: "Rex still had big energy, but it was safer now. He could try again.",
        choices: ["Read again", "Choose another story"],
      },
    ],
  },
  {
    title: "Moonlight Lake",
    scenes: [
      {
        text: "Moonlight Lake was still. Rex and Trixie sat beside the warm stones.",
        choices: ["Listen for water", "Rest your hands"],
      },
      {
        text: "One busy thought floated by like a leaf. It did not need to be pushed away.",
        choices: ["Breathe in", "Breathe out"],
      },
      {
        text: "The lake stayed gentle. The dinosaurs knew they could rest.",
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
