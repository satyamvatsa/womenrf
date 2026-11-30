export type StoryBlock =
  | { type: 'p'; text: string }
  | { type: 'quote'; text: string }
  | { type: 'heading'; text: string }
  | { type: 'image'; src: string; alt: string };

export type Story = {
  slug: string;
  title: string;
  subtitle: string;
  author: string;
  date: string;
  tag: string;
  excerpt: string;
  cover: string;
  coverAlt: string;
  imageCaption: string;
  body: StoryBlock[];
};

// To add a new story: copy one whole story block below (from the opening { to the closing },),
// paste it under the last story, and change the text, the slug and the cover image path.
// The newest story goes FIRST in the list.
// If a story has no date yet, leave date as `` (empty) and the date will not be shown.
// Each story shows one cover image. The cover image is the first graphic of the story.
export const STORIES: Story[] = [
  {
    slug: 'ramzia-baburi',
    title: `Ramzia Baburi`,
    subtitle: `A young Afghan girl whose dreams were buried before they could grow.`,
    author: `Ramzia Baburi`,
    date: `November 30, 2026`,
    tag: `16 Days of Activism`,
    excerpt: `A young Afghan girl whose dreams were buried before they could grow.`,
    cover: `/images/stories/ramzia-1.jpg`,
    coverAlt: `Story card for Ramzia Baburi: a young woman in a black headscarf covers her face with her hands. The text reads: A young Afghan girl whose dreams were buried before they could grow.`,
    // Small label under the cover image. Empty means no label.
    imageCaption: ``,
    body: [
      { type: 'p', text: `I did not understand why. I was only a girl who wanted to learn.` },
      { type: 'heading', text: `Education Was Denied` },
      {
        type: 'p',
        text: `That year I worked so hard to be first in my class, and I got first place. But the day my result was announced was the same day we were denied our right to education.`,
      },
      {
        type: 'p',
        text: `I begged Allah every night to open our school doors again. Years passed and nothing changed.`,
      },
      { type: 'heading', text: `Buried Dream` },
      {
        type: 'p',
        text: `My biggest dream was to become a university professor, to educate, inspire young women, and make a lasting positive impact on their lives. When the schools closed, that dream was buried with them, and I lost hope that it would ever come true.`,
      },
      { type: 'heading', text: `A Night of Fear` },
      {
        type: 'p',
        text: `Then came a terrible night, around 2 a.m. People came into our house saying they had come to search it. They were thieves.`,
      },
      {
        type: 'p',
        text: `They did not hurt us financially, but they hurt me mentally. I was not well. I was broken into pieces. After that night I couldn't sleep, and I didn't have the courage to go outside. I was too young to carry so much, but it made me grow old.`,
      },
      { type: 'heading', text: `A Door Closed Again` },
      {
        type: 'p',
        text: `I started learning English at an institute. When I graduated, they offered me a teaching position because they saw how hard I worked.`,
      },
      {
        type: 'p',
        text: `After a year, they said, "You are a girl, and there are boys here. How can you work?" Again my dream was closed.`,
      },
      {
        type: 'p',
        text: `When girls go outside, we face street harassment. Their words are hard to bear. Even on the road, women cannot walk comfortably.`,
      },
      { type: 'heading', text: `Everything Stayed Unfinished` },
      {
        type: 'p',
        text: `My school, my studies, my dreams. When I see other girls graduate, my heart breaks, and I say, "I wish I had this opportunity too."`,
      },
      { type: 'heading', text: `A New Beginning` },
      {
        type: 'p',
        text: `Then WRF announced the fellowship. I applied with so much hope, and I was accepted.`,
      },
      {
        type: 'p',
        text: `I gained experience in digital marketing, SEO, email marketing and graphic design. I could work from home, earn something, and build my online presence. I also learned that my baking skill could build my future.`,
      },
    ],
  },
  {
    slug: 'the-day-the-classrooms-went-silent',
    title: `The Day the Classrooms Went Silent`,
    subtitle: `A true story from inside Afghanistan about the closure of the health institutes`,
    author: `Zaro`,
    date: `December 3, 2024`,
    tag: `16 Days of Activism`,
    excerpt: `A true story from inside Afghanistan, told by an educator who had to tell her students that their health institute was closed.`,
    cover: `/images/stories/classrooms-1.jpg`,
    coverAlt: `Story title card: The Day the Classrooms Went Silent. A young woman sits on a bed in the evening light with her face in her hands, and a phone showing an official notice glows beside her.`,
    imageCaption: ``,
    body: [
      { type: 'p', text: `It was a December afternoon in 2024.` },
      {
        type: 'p',
        text: `I had just drifted off to sleep when my sister came running into the room, breathless and rushed, shaking me awake: "Zaro, wake up—what is this?" Still half-asleep, I sat up and looked at the screen. There it was: the official notice announcing the closure of the health institutes, shared in our group chat.`,
      },
      {
        type: 'p',
        text: `My eyes went wide in disbelief. What is this? I read the notice over and over again—reading, re-reading, and hoping I had misunderstood—until it finally sank in that it was real. That was the exact moment my eyes filled with tears.`,
      },
      { type: 'p', text: `The next morning at work, what I witnessed was pure horror.` },
      {
        type: 'p',
        text: `Up until that day, I had never imagined a nightmare worse than what unfolded before my eyes. Everyone was frozen in shock, wandering around in complete confusion, trapped in a single, unspoken question:`,
      },
      { type: 'quote', text: `What just happened?` },
      { type: 'p', text: `As an educator, I carried the heavy burden of saying the hardest words of my life.` },
      {
        type: 'p',
        text: `Standing before them, I had to say the words out loud: "My dear girls, the institutes are closed, and we cannot go any further. Unfortunately, in this era and time, we have reached the end of our educational journey—and that is all."`,
      },
      {
        type: 'p',
        text: `Every single one of the girls broke down and cried. That flood of tears will never leave my mind.`,
      },
      {
        type: 'p',
        text: `Slowly, one by one, they faded away from the educational scene, their dreams scattered into thin air—and now, only empty classrooms remain.`,
      },
      {
        type: 'p',
        text: `Those chairs, desks, whiteboards, LCD screens, and projectors—once alive with the lively voices of girls and the warmth of learning—have now gone silent, as if none of it ever existed.`,
      },
      {
        type: 'p',
        text: `Today, most of those girls are married—marriages that were never meant to happen before the doors of the institutes were shut.`,
      },
      {
        type: 'p',
        text: `Just three days after that announcement, news arrived that marriages had begun for several of them, with the closure of the institutes used as the very excuse. Now, the majority of them have given in to marriage, hoping that by doing so, they might at least lift a burden off their families' shoulders.`,
      },
      {
        type: 'p',
        text: `And today, none of those girls dare to hold the dream of an education anymore. Perhaps out of every hundred, only five still hold onto a flicker of hope; the rest whispered their dreams to the river, and its heavy waves carried them away.`,
      },
      {
        type: 'p',
        text: `To the calendar, it has been more than 720 days. To us, these nearly two years have felt longer than two hundred years—an endless century of silence.`,
      },
      { type: 'quote', text: `And those classrooms are still waiting in silence.` },
    ],
  },
];
