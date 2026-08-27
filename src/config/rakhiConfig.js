/**
 * ==============================================================================
 * RAKSHA BANDHAN SURPRISE WEBSITE - CENTRAL CONFIGURATION FILE
 * ==============================================================================
 * 
 * Edit any text, image URL, gift amount, or setting below.
 * Comments have been added for easy customization!
 */

import storyImg from '../../rakhi-photos/story.jpg';

import memory01 from '../../rakhi-photos/memory-01.jpeg';
import memory02 from '../../rakhi-photos/memory-02.jpeg';
import memory03 from '../../rakhi-photos/memory-03.jpeg';
import memory04 from '../../rakhi-photos/memory-04.jpeg';

import gallery01 from '../../rakhi-photos/gallery-01.jpeg';
import gallery02 from '../../rakhi-photos/gallery-02.jpeg';
import gallery03 from '../../rakhi-photos/gallery-03.jpeg';
import gallery04 from '../../rakhi-photos/gallery-04.jpeg';
import gallery05 from '../../rakhi-photos/gallery-05.jpeg';
import gallery06 from '../../rakhi-photos/gallery-06.jpeg';
import gallery07 from '../../rakhi-photos/gallery-07.jpeg';
import gallery08 from '../../rakhi-photos/gallery-08.jpeg';

export const RAKHI_CONFIG = {
  // ---------------------------------------------------------------------------
  // 1. GENERAL PERSON INFORMATION
  // ---------------------------------------------------------------------------
  // EDIT SISTER & BROTHER NAMES
  SISTER_NAME: "Sister",
  BROTHER_NAME: "Your Brother",
  BROTHER_TITLE: "Your Annoying Brother",

  // ---------------------------------------------------------------------------
  // 2. LANDING HERO SECTION
  // ---------------------------------------------------------------------------
  HERO: {
    // EDIT THIS TEXT
    TOP_BADGE: "FOR MY FAVORITE PERSON ❤️",
    HEADLINE_LINE1: "Happy Raksha Bandhan,",
    HEADLINE_LINE2: "Sister.",
    SUBHEAD_LINE1: "This year, I didn't want to give you",
    SUBHEAD_LINE2: "just another gift.",
    SUBHEAD_SMALL: "So I made you something instead.",
    CTA_BUTTON: "START THE SURPRISE →",
    FOOTER_NOTE: "Made with ❤️ by your annoying brother"
  },

  // ---------------------------------------------------------------------------
  // 3. INTRODUCTION / STORY SECTION (CHAPTER 01)
  // ---------------------------------------------------------------------------
  STORY_INTRO: {
    CHAPTER_BADGE: "CHAPTER 01",
    SECTION_HEADING: "Before we get to the surprise...",
    HEADLINE: "Somehow, you became my favorite headache.",
    // LOCAL SISTER PHOTO STORY
    IMAGE_URL: storyImg,
    IMAGE_CAPTION: "Us through every crazy moment.",
    PARAGRAPHS: [
      "We've fought.",
      "We've annoyed each other.",
      "We've stolen each other's food.",
      "We've blamed each other for random things.",
      "But somewhere between all of that, you became one of the most important people in my life."
    ]
  },

  // ---------------------------------------------------------------------------
  // 4. MEMORY TIMELINE
  // ---------------------------------------------------------------------------
  TIMELINE: {
    HEADING: "OUR LITTLE STORY",
    CARDS: [
      {
        id: "01",
        title: "Chapter 01 — The Beginning",
        // LOCAL SISTER PHOTO MEMORY 01
        image: memory01,
        text: "Every great story has a beginning. Ours was probably filled with arguments."
      },
      {
        id: "02",
        title: "Chapter 02 — Chaos",
        // LOCAL SISTER PHOTO MEMORY 02
        image: memory02,
        text: "Somehow we survived childhood without completely destroying each other."
      },
      {
        id: "03",
        title: "Chapter 03 — Growing Up",
        // LOCAL SISTER PHOTO MEMORY 03
        image: memory03,
        text: "We grew up. Things changed. But somehow the bond stayed."
      },
      {
        id: "04",
        title: "Chapter 04 — Today",
        // LOCAL SISTER PHOTO MEMORY 04
        image: memory04,
        text: "And now here we are."
      }
    ]
  },

  // ---------------------------------------------------------------------------
  // 5. THINGS I DON'T SAY OFTEN (DARK LUXURY SECTION)
  // ---------------------------------------------------------------------------
  THINGS_UNSAID: {
    HEADING: "Things I Don't Say Often",
    SUBHEADING: "But you should know them.",
    CARDS: [
      {
        num: "01",
        // EDIT THIS TEXT
        text: "You're actually one of the strongest people I know."
      },
      {
        num: "02",
        // EDIT THIS TEXT
        text: "Even when you annoy me, I would still choose you."
      },
      {
        num: "03",
        // EDIT THIS TEXT
        text: "Home feels different when you're not around."
      },
      {
        num: "04",
        // EDIT THIS TEXT
        text: "I don't always say it, but I'm proud of you."
      },
      {
        num: "05",
        // EDIT THIS TEXT
        text: "No matter how old we get, you'll always be my sister."
      }
    ]
  },

  // ---------------------------------------------------------------------------
  // 6. FUNNY SISTER STATS
  // ---------------------------------------------------------------------------
  STATS: {
    HEADING: "OFFICIAL SISTER STATS",
    ITEMS: [
      { label: "ANGER LEVEL", value: "9999/100", percentage: 99, color: "gold" },
      { label: "SHOPPING POWER", value: "∞", percentage: 100, color: "rose" },
      { label: "BROTHER ANNOYANCE", value: "MAX", percentage: 100, color: "gold" },
      { label: "FOOD STEALING", value: "97%", percentage: 97, color: "rose" },
      { label: "CUTENESS", value: "CLASSIFIED", percentage: 100, color: "gold" },
      { label: "LOVE FROM BROTHER", value: "∞", percentage: 100, color: "rose" }
    ],
    FOOTER_TEXT: "Data verified by absolutely nobody."
  },

  // ---------------------------------------------------------------------------
  // 7. PHOTO GALLERY
  // ---------------------------------------------------------------------------
  GALLERY: {
    HEADING: "THE MEMORIES I WOULD KEEP FOREVER",
    PHOTOS: [
      {
        id: 1,
        // LOCAL SISTER GALLERY PHOTO 01
        url: gallery01,
        caption: "Golden light & happy smiles"
      },
      {
        id: 2,
        // LOCAL SISTER GALLERY PHOTO 02
        url: gallery02,
        caption: "Festival vibes and endless laughter"
      },
      {
        id: 3,
        // LOCAL SISTER GALLERY PHOTO 03
        url: gallery03,
        caption: "Best friends forever"
      },
      {
        id: 4,
        // LOCAL SISTER GALLERY PHOTO 04
        url: gallery04,
        caption: "Unfiltered silly moments"
      },
      {
        id: 5,
        // LOCAL SISTER GALLERY PHOTO 05
        url: gallery05,
        caption: "Always having each other's back"
      },
      {
        id: 6,
        // LOCAL SISTER GALLERY PHOTO 06
        url: gallery06,
        caption: "Growing up together"
      },
      {
        id: 7,
        // LOCAL SISTER GALLERY PHOTO 07
        url: gallery07,
        caption: "Late night talks and big plans"
      },
      {
        id: 8,
        // LOCAL SISTER GALLERY PHOTO 08
        url: gallery08,
        caption: "The portrait of pure sister power"
      }
    ]
  },

  // ---------------------------------------------------------------------------
  // 8. INTERACTIVE "OPEN WHEN" SECTION
  // ---------------------------------------------------------------------------
  OPEN_WHEN: {
    HEADING: "OPEN WHEN...",
    CARDS: [
      {
        id: "sad",
        title: "OPEN WHEN YOU'RE SAD",
        icon: "cloud-rain",
        message: "Hey.\n\nWhatever happened today, just remember that you don't have to handle everything alone.\n\nTake a deep breath. You're stronger than whatever is bothering you right now, and I'll always be in your corner."
      },
      {
        id: "miss",
        title: "OPEN WHEN YOU MISS ME",
        icon: "heart-handshake",
        message: "Give me a call!\n\nI'll probably answer with 'What do you want?', but I'm actually glad you called.\n\nDistance or busy schedules never change the fact that I'm always one call away."
      },
      {
        id: "angry",
        title: "OPEN WHEN YOU'RE ANGRY AT ME",
        icon: "flame",
        message: "Yes, I'm still your annoying brother.\nNo, you cannot return me.\n\nOkay look, I'm sorry for whatever stupid thing I did or said. I promise I didn't mean to irritate you (well, maybe 10% on purpose).\n\nLet's eat some ice cream and call it even."
      },
      {
        id: "smile",
        title: "OPEN WHEN YOU NEED A SMILE",
        icon: "smile",
        message: "Remember that time we blamed each other for something stupid and both ended up getting scolded?\n\nGood times. Also remember that no matter how chaotic life gets, we will always have a treasury of ridiculous memories."
      },
      {
        id: "love",
        title: "OPEN WHEN YOU NEED TO KNOW I LOVE YOU",
        icon: "sparkles",
        message: "Even on the quietest days, know that I've always got your back. Always.\n\nYou might not hear me preach emotional speeches every day, but having you as my sister is one of the greatest privileges of my life."
      }
    ]
  },

  // ---------------------------------------------------------------------------
  // 9. THE BIG SURPRISE (GIFT REVEAL)
  // ---------------------------------------------------------------------------
  GIFT: {
    TRANSITION_1: "Okay... enough emotional damage.",
    TRANSITION_2: "There's one more thing.",
    TRANSITION_3: "YOUR ACTUAL GIFT 🎁",
    BUTTON_TEXT: "OPEN MY GIFT 🎁",
    
    // ENVELOPE LABELS
    ENVELOPE_LABEL: "For My Favorite Sister ❤️",
    ENVELOPE_SUBTITLE: "A little something from your annoying brother.",
    
    // EDIT GIFT AMOUNT & MESSAGES HERE
    GIFT_AMOUNT: 500,
    AMOUNT: "₹500",
    GIFT_MESSAGE: "Spend it on something that makes you smile ❤️",
    FOOTNOTE: "No refunds. No exchanges. And definitely no asking for more. 😌",
    
    // REAL-WORLD GIFT CLUE MODAL
    REAL_GIFT_BUTTON_TEXT: "WHERE IS MY MONEY? 👀",
    REAL_GIFT_TITLE: "Nice try 😌",
    REAL_GIFT_CLUE_MESSAGE: "The website has the digital surprise, but your REAL ₹500 note is waiting somewhere else. 🎁 Now follow the next clue.",
    
    // REPLAY BUTTON
    REPLAY_BUTTON_TEXT: "REPLAY THE MAGIC ↻"
  },

  // ---------------------------------------------------------------------------
  // 10. QR CODE / REAL-WORLD SURPRISE SECTION
  // ---------------------------------------------------------------------------
  QR_SECTION: {
    HEADING: "THIS WEBSITE IS ONLY THE BEGINNING.",
    SUBTEXT: "There's something waiting for you in the real world.",
    BADGE_TEXT: "SCAN TO CONTINUE",
    
    // REPLACE QR CODE IMAGE HERE IF NEEDED
    QR_IMAGE_URL: "https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=https://github.com&color=80051d",
    
    WARNING_TEXT: "Don't scan this until I tell you."
  },

  // ---------------------------------------------------------------------------
  // 11. FINAL LETTER (HANDWRITTEN STYLE)
  // ---------------------------------------------------------------------------
  FINAL_LETTER: {
    HEADING: "One Last Thing",
    // EDIT THIS TEXT
    LETTER_TEXT: `Dear Sister,

I know I don't always say these things.

We fight.
We tease each other.
We get irritated with each other.

But if I ever got the chance to choose my sister,
I'd still choose you.

Thank you for being there,
for being annoying,
for making me laugh,
and for simply being you.

Happy Raksha Bandhan.`,
    SIGNATURE: "Your permanently annoying brother ❤️"
  },

  // ---------------------------------------------------------------------------
  // 12. FINAL SCREEN (EMOTIONAL CLOSING)
  // ---------------------------------------------------------------------------
  FINAL_SCREEN: {
    QUOTE_LINE1: "Some people are gifts.",
    QUOTE_LINE2: "I just got lucky enough",
    QUOTE_LINE3: "to be born with mine.",
    GREETING: "Happy Raksha Bandhan ❤️",
    SIGNATURE: "— Your Brother",
    REPLAY_BUTTON: "Replay the surprise ↻"
  },

  // ---------------------------------------------------------------------------
  // 13. BACKGROUND MUSIC CONFIGURATION
  // ---------------------------------------------------------------------------
  MUSIC: {
    // EDIT AUDIO URL HERE (Soft piano / gentle cinematic audio track)
    URL: "https://cdn.pixabay.com/download/audio/2022/05/27/audio_1808fbf07a.mp3?filename=soft-piano-strings-112677.mp3",
    LABEL_OFF: "Music OFF ♫",
    LABEL_ON: "Music ON ♫"
  }
};
