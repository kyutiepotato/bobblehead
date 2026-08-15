import type { LucideIcon } from "lucide-react";
import {
  CloudRain,
  Mail,
  Moon,
  Leaf,
  HeartHandshake,
  Flower2,
  Loader,
  PartyPopper,
  Zap,
  Gem,
  Flame,
  Mic,
} from "lucide-react";

export type Letter = {
  slug: string;
  category: string;
  title: string;
  icon: LucideIcon;
  color: string;
  cover: string;
  body: string[];
  photos: { src: string; caption: string }[];
  quote: string;
  memories: { title: string; text: string }[];
  audio?: string; // optional URL
  video?: string; // optional URL
  hiddenHint: string;
  hiddenMessage: string;
};

const P1 = "/images/photo1.jpg";
const P2 = "/images/photo2.jpg";
const P3 = "/images/photo3.jpg";

export const letters: Letter[] = [
  {
    slug: "sad",
    category: "sad",
    title: "Open when you're sad",
    icon: CloudRain,
    color: "#a4b8d8",
    cover: P1,
    body: [
      "Hey. If you're reading this, something must feel heavy today.",
      "I want you to know it's okay to not be okay. You don't have to be brave every single moment.",
      "Close your eyes, take a slow breath, and remember: you are so deeply loved. This feeling is a visitor. It will pass. And I'll be right here, always.",
    ],
    photos: [
      { src: P1, caption: "That quiet morning we didn't want to end" },
      { src: P3, caption: "The little field we called ours" },
      { src: P2, caption: "The letter I wrote you first" },
    ],
    quote: "Even the darkest night will end, and the sun will rise. — Victor Hugo",
    memories: [
      { title: "Our rainy afternoon", text: "You laughed so hard your tea went cold. I've never seen anything more beautiful." },
      { title: "The song that fixes everything", text: "Play it. Close your eyes. I'm humming it with you." },
    ],
    hiddenHint: "There's a moon in the sky above. Try tapping it.",
    hiddenMessage: "You are the reason my ordinary days feel like gifts.",
  },
  {
    slug: "miss-me",
    category: "miss me",
    title: "Open when you miss me",
    icon: Mail,
    color: "#f0b3c8",
    cover: P2,
    body: [
      "I miss you too. Even right now, as you're reading this.",
      "Distance is just a word — it can't touch what we have.",
      "Put your hand on your heart. Feel that? That's me, still here.",
    ],
    photos: [
      { src: P2, caption: "The words I couldn't say out loud" },
      { src: P1, caption: "Sunsets we shared, silently" },
    ],
    quote: "Absence sharpens love, presence strengthens it. — Thomas Fuller",
    memories: [
      { title: "Our long call", text: "Three hours, and it still felt too short." },
    ],
    hiddenHint: "Try holding the heart in the corner.",
    hiddenMessage: "You are my favorite hello and my hardest goodbye.",
  },
  {
    slug: "cant-sleep",
    category: "restless",
    title: "Open when you can't sleep",
    icon: Moon,
    color: "#b8a4d8",
    cover: P3,
    body: [
      "Shhh. It's late. Your thoughts are loud, I know.",
      "Let them be. Don't fight them tonight.",
      "Imagine my hand in your hair. Slow breaths. In… and out. I'm right beside you.",
    ],
    photos: [{ src: P3, caption: "The night sky, always ours" }],
    quote: "Sleep is the best meditation. — Dalai Lama",
    memories: [{ title: "Late nights", text: "You'd fall asleep mid-sentence. It was adorable." }],
    hiddenHint: "Type the word 'sleep' anywhere on this page.",
    hiddenMessage: "Rest, my love. Tomorrow will be gentler.",
  },
  {
    slug: "stressed",
    category: "stressed",
    title: "Open when you're stressed",
    icon: Leaf,
    color: "#a8d8b9",
    cover: P3,
    body: [
      "Pause. Just for a moment. The world can wait.",
      "You are handling more than most people ever will. And still — look at you, still trying.",
      "One thing at a time. One breath at a time. I believe in you completely.",
    ],
    photos: [{ src: P3, caption: "A quiet place to breathe" }],
    quote: "Almost everything will work again if you unplug it for a few minutes. Including you. — Anne Lamott",
    memories: [{ title: "That walk", text: "We didn't say much. We didn't need to." }],
    hiddenHint: "Double-tap the photo.",
    hiddenMessage: "You don't have to earn rest. Take it.",
  },
  {
    slug: "lonely",
    category: "lonely",
    title: "Open when you're lonely",
    icon: HeartHandshake,
    color: "#f0c8a4",
    cover: P1,
    body: [
      "You are never alone. Not really. Not while I exist.",
      "Even in the silence, I am thinking of you. Even far away, I am with you.",
    ],
    photos: [{ src: P1, caption: "Us, always us" }],
    quote: "The best thing to hold onto in life is each other. — Audrey Hepburn",
    memories: [{ title: "Our booth", text: "The corner table at the little café. Still ours." }],
    hiddenHint: "Click me five times.",
    hiddenMessage: "You are held. Always.",
  },
  {
    slug: "smiling",
    category: "smiling",
    title: "Open when you're smiling",
    icon: Flower2,
    color: "#f7c8e0",
    cover: P3,
    body: [
      "Oh good. Keep going. Let that smile grow.",
      "Whatever caused it — bottle it. Remember it. You deserve every single one.",
    ],
    photos: [{ src: P3, caption: "Your smile, my favorite view" }],
    quote: "A smile is happiness you'll find right under your nose.",
    memories: [{ title: "That day", text: "You laughed until you cried. I've never loved a sound more." }],
    hiddenHint: "Long-press the bobblehead.",
    hiddenMessage: "You are pure sunshine.",
  },
  {
    slug: "overthinking",
    category: "overthinking",
    title: "Open when you're overthinking",
    icon: Loader,
    color: "#c8b8d8",
    cover: P2,
    body: [
      "Your mind is spinning. I know. It does that because it cares.",
      "But not every thought needs a home. Let a few pass through.",
    ],
    photos: [{ src: P2, caption: "Words to slow down with" }],
    quote: "Overthinking is the art of creating problems that weren't there. — Anonymous",
    memories: [{ title: "You told me", text: "'I think too much.' I said, 'I love every one of your thoughts.' Still true." }],
    hiddenHint: "Try the moon.",
    hiddenMessage: "Not every question needs an answer tonight.",
  },
  {
    slug: "accomplished",
    category: "proud",
    title: "Open when you accomplished something",
    icon: PartyPopper,
    color: "#f7d97c",
    cover: P1,
    body: [
      "LOOK AT YOU. I knew you could. I always knew.",
      "This is your moment. Take it in. You earned every piece of it.",
    ],
    photos: [{ src: P1, caption: "Every step led here" }],
    quote: "The only way to do great work is to love what you do. — Steve Jobs",
    memories: [{ title: "You said", text: "'I don't think I can.' And then you did. You always do." }],
    hiddenHint: "Double-click me for a celebration.",
    hiddenMessage: "I am so unbelievably proud of you.",
  },
  {
    slug: "motivation",
    category: "motivation",
    title: "Open when you need motivation",
    icon: Zap,
    color: "#f7a980",
    cover: P3,
    body: [
      "Hey — get up. Not because you have to. Because you're the kind of person who does.",
      "You've done hard things before. This is just another one. And I'm cheering the loudest.",
    ],
    photos: [{ src: P3, caption: "Keep going" }],
    quote: "You are braver than you believe. — A.A. Milne",
    memories: [{ title: "Remember", text: "The time you were terrified — and did it anyway." }],
    hiddenHint: "Click five times.",
    hiddenMessage: "You've got this. And you've got me.",
  },
  {
    slug: "anniversary",
    category: "anniversary",
    title: "Open when it's our anniversary",
    icon: Gem,
    color: "#e8a4b8",
    cover: P2,
    body: [
      "Another year. Another lap around the sun with you.",
      "There is no version of my life that doesn't have you in it. Not one I'd want, anyway.",
      "Happy us.",
    ],
    photos: [
      { src: P2, caption: "The letter that started it all" },
      { src: P1, caption: "Every morning after" },
    ],
    quote: "In all the world, there is no heart for me like yours.",
    memories: [{ title: "The first time", text: "I knew. I really did." }],
    hiddenHint: "Hold the heart.",
    hiddenMessage: "Forever isn't long enough with you.",
  },
  {
    slug: "angry",
    category: "angry",
    title: "Open when you're angry",
    icon: Flame,
    color: "#e88a80",
    cover: P3,
    body: [
      "It's okay to be angry. Feel it. Don't push it down.",
      "Then, when you're ready — come back to yourself. I'll be here, not judging, just loving.",
    ],
    photos: [{ src: P3, caption: "Somewhere to cool off" }],
    quote: "Holding onto anger is like drinking poison and expecting the other person to die. — Buddha",
    memories: [{ title: "That fight", text: "We fixed it. We always fix it." }],
    hiddenHint: "Type 'peace'.",
    hiddenMessage: "I love you even at your loudest.",
  },
  {
    slug: "my-voice",
    category: "my voice",
    title: "Open when you just want to hear my voice",
    icon: Mic,
    color: "#a4d8d0",
    cover: P1,
    body: [
      "Press play. Close your eyes.",
      "I recorded this thinking about you. Only you.",
    ],
    photos: [{ src: P1, caption: "For your ears only" }],
    quote: "Your voice is the sound that turns my house into a home.",
    memories: [{ title: "Our voice notes", text: "Hours of them. Still my favorite podcast." }],
    hiddenHint: "Double-tap the photo.",
    hiddenMessage: "I'm always just a play button away.",
  },
];

export const findLetter = (slug: string) => letters.find((l) => l.slug === slug);