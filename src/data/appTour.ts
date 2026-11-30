// The screens on /sober-helpline-app/tour, in the order the tour plays them.
//
// To add a screen: put a 600x1304 screenshot in public/sober-helpline-app/
// (WebP, like the others) and add an entry here. Describe only what the
// screenshot shows. Captions are one short title and one sentence.

export interface AppTourScreen {
  /** File name in public/sober-helpline-app/, without ".webp". */
  image: string;
  /** Short label for the jump buttons. */
  label: string;
  title: string;
  text: string;
  alt: string;
}

export const APP_TOUR_IMAGE_WIDTH = 600;
export const APP_TOUR_IMAGE_HEIGHT = 1304;

export const appTourScreens: AppTourScreen[] = [
  {
    image: "save-my-spot",
    label: "Family Squares",
    title: "Save your spot for Monday",
    text: "Today shows this week's Family Squares meeting with a Save my spot button, a Join Zoom link and what to expect your first time.",
    alt: "The app's Today screen with this week's Family Squares meeting, a Save my spot button, a Join Zoom link and a short list of what to expect the first time",
  },
  {
    image: "check-in",
    label: "Check-in",
    title: "A daily check-in",
    text: "A short check-in asks how you're holding up, and quick buttons help when they ask for money or you think they're using again.",
    alt: "The app's Today screen with the daily check-in asking about your mood, and buttons for an emergency, they asked me for money, and I think they're using again",
  },
  {
    image: "scripts",
    label: "Scripts",
    title: "Words for hard conversations",
    text: "Practice gives you three fresh scripts each day, like what to say after a DUI, and more to browse by situation. Your boundaries are here too.",
    alt: "The app's Practice screen with Conversations and Boundaries tabs, today's scripts such as after a DUI or legal trouble, and scripts to browse by situation",
  },
  {
    image: "tools",
    label: "Tools",
    title: "Tools to plan next steps",
    text: "Practice a conversation, set boundaries, find treatment in a free directory, or talk to someone, plus tools picked for where things stand now.",
    alt: "The app's Tools screen with links to practice a conversation, set agreed boundaries, find treatment in a free directory and talk to someone, and a treatment checklist picked for where things stand now",
  },
];
