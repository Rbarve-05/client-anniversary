import beachWalkImg from '../assets/photos/beach-walk.svg'
import meadowSunsetImg from '../assets/photos/meadow-sunset.svg'
import coffeeMorningImg from '../assets/photos/coffee-morning.svg'
import rainyUmbrellaImg from '../assets/photos/rainy-umbrella.svg'
import picnicBlanketImg from '../assets/photos/picnic-blanket.svg'
import fairyLightsImg from '../assets/photos/fairy-lights-evening.svg'

export type MemoryCategory = 'all' | 'firsts' | 'adventures' | 'mornings'

export interface ScrapbookPhotoItem {
  id: string
  src: string
  alt: string
  caption: string
  date: string
  location: string
  category: Exclude<MemoryCategory, 'all'>
  story: string
  rotation: number
  attachment: 'clip' | 'tape'
}

export interface TimelineMilestone {
  id: string
  date: string
  title: string
  location: string
  summary: string
  marginNote: string
  photoSrc: string
  photoAlt: string
  rotation: number
}

export interface ReasonNote {
  id: string
  number: string
  title: string
  reason: string
  doodle: 'heart' | 'star' | 'coffee' | 'moon' | 'sparkle'
  rotation: number
}

export interface ScrapbookConfig {
  coupleNames: {
    partnerName: string
    authorName: string
  }
  anniversaryLabel: string
  openingNote: {
    headline: string
    subtitle: string
    ctaLabel: string
    leftPhoto: {
      src: string
      alt: string
      caption: string
    }
    rightPhoto: {
      src: string
      alt: string
      caption: string
    }
  }
  letter: {
    envelopeTo: string
    envelopeStamp: string
    dateLine: string
    salutation: string
    paragraphs: string[]
    closing: string
    signature: string
    postscript: string
  }
  photos: ScrapbookPhotoItem[]
  timeline: TimelineMilestone[]
  reasons: ReasonNote[]
  surprise: {
    teaserHeading: string
    teaserBody: string
    buttonLabel: string
    revealedTitle: string
    revealedMessage: string
    voucherTitle: string
    voucherDetails: string
    voucherValid: string
  }
  music: {
    title: string
    subtitle: string
    /**
     * Optional path to a custom MP3 in `/public/music/our-song.mp3`.
     * When omitted or unavailable, the app plays a warm built-in Web Audio felt-piano melody.
     */
    customAudioUrl?: string
  }
}

/**
 * Edit this file (`src/data/scrapbookData.ts`) to personalize names, dates,
 * handwritten notes, photos, timeline milestones, and your anniversary surprise.
 */
export const scrapbookData: ScrapbookConfig = {
  coupleNames: {
    partnerName: 'My Love',
    authorName: 'Yours Always',
  },
  anniversaryLabel: 'Our Anniversary Keepsake · FEB 06 2026',
  openingNote: {
    headline: 'I found forever love in you',
    subtitle: 'Vishu baby he mic banavlay thike. Ai ni banavlay 5 min made asa vichar nako karus mi hyat aple photos add ny karu shkat karaan laptop made ghyala lagtil ani te risky asnar so ai photos thevtoy tithe',
    ctaLabel: 'Open Your Keepsake',
    leftPhoto: {
      src: beachWalkImg,
      alt: 'Walking hand in hand along sunlit ocean waves at golden hour',
      caption: 'salt air & your laugh',
    },
    rightPhoto: {
      src: meadowSunsetImg,
      alt: 'Walking hand in hand through a golden meadow at sunset',
      caption: 'chasing the sunset',
    },
  },
  letter: {
    envelopeTo: 'For My Favorite Person',
    envelopeStamp: 'SPECIAL DELIVERY · FOREVER',
    dateLine: 'Written on a quiet evening, thinking of you',
    salutation: 'My Dear BUBU,',
    paragraphs: [
      'You are a very very special to me , to me you are the most beautiful girl , i am very lucky to have you in my life <3 , every day every moment i only think of us i imagine things like holding hands on a quite sunset just ou and me with a cool breeze enjoying the beautiful view with my beautiful babygirl ',
      'Mi sangu nay shkat tula tu kiti khaas ahes maja sathi jeva pn apan bhadto mala lay radayla yeto mi soft ahe mhnun nai mi mhnun radto ki kay kami ahe majat ka hila rag anto mi ka mi asa vagto ani tari hi nantr kiti pn bhadna jhala apan parat sobat yeto mala he prem apla khup avadto ki chota mota bhadna mule apan apla distance nai create karat apan bolto ani sort karayla bagto ani nantr sorry bolun sampavto pn.',
      'Thankyou yaar bubu maja life made yayala ani mala yoda special feel karvayla. Tu nehmi mala support kares ani samjun ghetes mala nay vatat yoda understanding kon asel khup changli ahes tu maji khupmcare kartes , mi kay deu pn shakat nai tula tari tu maja man bagun mala prem kartes maji chuka maaf karun mala prem karayla thankyou ani mi promise karto tula nehmi khush theven ani mi kay bolo ragat tr mala maar kutra sarkha pn kadi sodun nako jauus karan tuja shivay mi nai rahu shaknar ani maja manat tuji jagah permanent jhali ahe please mala samjav ani maaar shikav kasa tula treat karu pan kadi sodun nako jaus . LOVE YOU RAS MALAI ',
    ],
    closing: 'With every piece of my heart,',
    signature: 'Forever Your DUDU',
    postscript: 'P.S. Scroll slowly—I tucked a few of our favorite Polaroids and a surprise at the very end.',
  },
  photos: [
    {
      id: 'Movie',
      src: beachWalkImg,
      alt: 'Couple walking barefoot along ocean waves at golden hour',
      caption: 'Barefoot along the shoreline',
      date: 'May 02 2026',
      location: 'By the theatre (Dhurandhar)',
      category: 'adventures',
      story: 'Our first date baby',
      rotation: -4,
      attachment: 'clip',
    },
    {
      id: 'movie',
      src: meadowSunsetImg,
      alt: 'Couple walking hand in hand through tall golden meadow grass',
      caption: 'we had our first kiss babe ',
      date: '1 july 2026',
      location: 'Hilltop Meadow',
      category: 'adventures',
      story: 'No map, no rush—just warm sunset light on your shoulders and nowhere else we needed to be.',
      rotation: 3.5,
      attachment: 'tape',
    },
    {
      id: 'shopping',
      src: coffeeMorningImg,
      alt: 'Two warm lattes and a handwritten note on a sunlit linen table',
      caption: 'we want to mumbai and you bought me clothes <3',
      date: '16 july 2026',
      location: 'Corner Café',
      category: 'mornings',
      story: 'Two warm mugs, a shared flaky croissant, and you reading half a book aloud while the morning light hit the table.',
      rotation: -2.5,
      attachment: 'tape',
    },
    {
      id: 'tried new',
      src: rainyUmbrellaImg,
      alt: 'Couple sharing a cream umbrella on wet golden-lit cobblestones',
      caption: 'Tried something new and went okok',
      date: '6 aug 2026',
      location: 'Old Town Lane',
      category: 'firsts',
      story: 'Neither of us checked the forecast, so we squeezed under one small umbrella and walked twice as slow just to talk longer.',
      rotation: 4.5,
      attachment: 'clip',
    },
    {
      id: 'Again tried something',
      src: picnicBlanketImg,
      alt: 'Couple sitting together on a red gingham blanket in a sunlit park',
      caption: 'Afternoon on the gingham blanket again okok',
      date: '15 aug 2026',
      location: 'Botanical Lawn',
      category: 'mornings',
      story: 'Wildflowers in a mason jar, a half-finished roll of film, and your head resting against my shoulder under the oak trees.',
      rotation: -3,
      attachment: 'clip',
    },
    {
      id: 'somewhere we went',
      src: fairyLightsImg,
      alt: 'Couple embracing under warm outdoor string fairy lights at dusk',
      caption: 'THE BEST MOMENT WE HAD',
      date: '5 Sept 2026',
      location: 'Rooftop Terrace',
      category: 'firsts',
      story: 'When the string lights flickered on at dusk and everything around us went quiet—this is where I knew I had found my forever.',
      rotation: 2.5,
      attachment: 'tape',
    },
  ],
  timeline: [
    {
      id: 'day-we-met somewhere',
      date: 'October 10 2026',
      title: 'The Day WAS GOOD',
      location: 'Where it all began',
      summary: 'ALso the best time we had but not that best.',
      marginNote: 'I still remember exactly what you were wearing.',
      photoSrc: coffeeMorningImg,
      photoAlt: 'Two lattes on a warm café table',
      rotation: -3,
    },
    {
      id: 'first-best-moment',
      date: '14 Nov 2026',
      title: 'THE BESTEST MOMENT OF MY LIFE',
      location: 'Old Town Cobblestones',
      summary: 'Our first sudden downpour together. Most people would have run for cover; we took the long way home and talked under the streetlamps.',
      marginNote: 'Zero umbrellas wasted, 100% worth soaked shoes.',
      photoSrc: rainyUmbrellaImg,
      photoAlt: 'Couple sharing an umbrella in warm evening rain',
      rotation: 3,
    },
    {
      id: 'first-coast-trip',
      date: 'July 22',
      title: 'Salt Air & Sunsets',
      location: 'The Coastline',
      summary: 'Windows down, your favorite playlist on repeat, and running barefoot along the tide line until the stars came out.',
      marginNote: 'Best road trip DJ in history.',
      photoSrc: beachWalkImg,
      photoAlt: 'Walking along sunlit beach waves',
      rotation: -2.5,
    },
    {
      id: 'picnic-spring',
      date: 'May 19',
      title: 'Our Favorite Quiet Afternoon',
      location: 'Beneath the Oak Trees',
      summary: 'A red gingham blanket, two iced coffees, and hours of doing absolutely nothing together—which turned out to be everything.',
      marginNote: 'Still my favorite place to rest.',
      photoSrc: picnicBlanketImg,
      photoAlt: 'Couple on a red gingham picnic blanket',
      rotation: 2.5,
    },
    {
      id: 'today-forever',
      date: 'Today',
      title: 'Happy Anniversary, My Forever',
      location: 'Right Here With You',
      summary: 'Every page behind us is full of warmth, and the best chapters are still blank pages waiting for our handwriting.',
      marginNote: 'Here is to every year ahead of us.',
      photoSrc: fairyLightsImg,
      photoAlt: 'Embracing beneath golden fairy lights',
      rotation: -2,
    },
  ],
  reasons: [
    {
      id: 'reason-1',
      number: 'No. 01',
      title: 'Your morning smile',
      reason: 'The way you look half-asleep with warm sunlight on your face makes every morning feel worth waking up for.',
      doodle: 'coffee',
      rotation: -2.5,
    },
    {
      id: 'reason-2',
      number: 'No. 02',
      title: 'How you listen',
      reason: 'You remember the smallest things I mention in passing and surprise me with them weeks later like it was nothing.',
      doodle: 'heart',
      rotation: 2,
    },
    {
      id: 'reason-3',
      number: 'No. 03',
      title: 'Your laugh',
      reason: 'Your real, unfiltered laugh is my favorite sound in the entire world—it immediately softens any bad day I’ve had.',
      doodle: 'sparkle',
      rotation: -1.5,
    },
    {
      id: 'reason-4',
      number: 'No. 04',
      title: 'Holding hands',
      reason: 'Even during a five-minute walk to the corner store, your hand in mine makes me feel completely anchored.',
      doodle: 'heart',
      rotation: 3,
    },
    {
      id: 'reason-5',
      number: 'No. 05',
      title: 'Your gentle kindness',
      reason: 'You treat strangers, animals, and friends with a warmth that makes everyone around you feel seen.',
      doodle: 'star',
      rotation: -2,
    },
    {
      id: 'reason-6',
      number: 'No. 06',
      title: 'Late-night talks',
      reason: 'How we can start talking about dinner and somehow end up whispering about our dreams at 2 a.m.',
      doodle: 'moon',
      rotation: 1.5,
    },
    {
      id: 'reason-7',
      number: 'No. 07',
      title: 'Your curiosity',
      reason: 'The sparkle in your eyes whenever you tell me about a song, a book, or a little detail you just discovered.',
      doodle: 'sparkle',
      rotation: -3,
    },
    {
      id: 'reason-8',
      number: 'No. 08',
      title: 'Being home',
      reason: 'Because with you, home isn’t an address on an envelope—it is simply wherever you happen to be.',
      doodle: 'heart',
      rotation: 2.5,
    },
  ],
  surprise: {
    teaserHeading: 'I tucked one last note into the back cover...',
    teaserBody: 'Tap below to untie the ribbon and open your anniversary surprise.',
    buttonLabel: 'Unwrap Your Surprise',
    revealedTitle: 'A visit to best couple in the whole universe',
    revealedMessage:
      'for our first anniversary we will visit ISKCON temple.',
    voucherTitle: 'Keepsake Date Voucher · Valid Anytime',
    voucherDetails: 'One Sunset Dinner, Dessert & Stargazing Evening — Phones Away, Just Us Two',
    voucherValid: 'Redeemable whenever you say the word · No expiration date',
  },
  music: {
    title: 'Ek Ladki Ko Dekha To Aisa Laga',
    subtitle: 'Romantic Instrumental Tribute',
    // Place your MP3 at public/music/ek-ladki-ko-dekha.mp3 to play the original recording automatically;
    // when absent, the player gracefully plays the built-in felt-piano instrumental.
    customAudioUrl: '/music/ek-ladki-ko-dekha.mp3',
  },
}
