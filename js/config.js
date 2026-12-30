/**
 * =========================================================================
 *  SAYA — A UNIVERSE MADE JUST FOR YOU
 *  Central Personalization Config (Edit everything right here!)
 * =========================================================================
 *
 *  Tip: After adding real photos to /assets/images/ or licensed songs to
 *  /assets/music/, update the `src` paths below and set `isPlaceholder`
 *  to `false` on timeline milestones you've filled in.
 */

window.SAYA_CONFIG = {
  // 1. Personal Identity
  identity: {
    partnerName: "Saya Gurung",
    partnerFirstName: "Saya",
    nickname: "Babe",
    senderName: "Gaurab Shrestha",
    senderFirstName: "Gaurab",
    birthdayDateISO: "2026-12-31T00:00:00+05:45", // Nepal Time (UTC+5:45)
    birthdayDisplay: "31 December 2026",
    relationshipDuration: "Approximately two years",
    defaultLanguage: "en", // "en" (English lead + Nepali blessing) or "ne" (Nepali-enriched subtitles)
    siteTitle: "SAYA — A Universe Made Just For You",
  },

  // 2. Opening Cinematic Experience (Scene 1 & Scene 2)
  intro: {
    loaderText: "Preparing a little universe for Saya...",
    scene1Line1: "Some people make the world more beautiful...",
    scene1Line2: "And one of them is you, Saya.",
    scene2Line: "Someone made a little universe just for you.",
    enterButton: "ENTER YOUR UNIVERSE ♡",
    ambientPrompt: "Enable soft ambient sound",
    // Privacy lock shown after tapping Continue (client-side gate)
    passwordPrompt: "Your NTC number",
    passwordPlaceholder: "Enter your NTC number",
    passwordButton: "Unlock Your Universe ♡",
    passwordError: "That doesn't look right, Babe — please enter your NTC number.",
    passwordCode: "9740281251",
    scene1Line1Ne: "कोही मान्छेले यो संसारलाई अझ सुन्दर बनाउँछन्...",
    scene1Line2Ne: "र तीमध्ये एक तिमी हौ, Saya।",
    scene2LineNe: "कसैले तिम्रो लागि एउटा सानो ब्रह्माण्ड बनाएको छ।",
  },

  // 3. Main Birthday Hero
  hero: {
    eyebrow: "31 December 2026 · For My Babe",
    heading: "HAPPY BIRTHDAY, MY BEAUTIFUL SAYA",
    subheading: "Today, the universe celebrates someone who makes my world brighter.",
    nepaliMessage: "जन्मदिनको धेरै धेरै शुभकामना, मेरो Babe। तिम्रो मुस्कान सधैं यसरी नै चम्किरहोस्।",
    primaryCta: "Begin Our Story",
    secondaryCta: "Make a Wish",
  },

  // 4. Interactive 3D Birthday Cake
  cake: {
    chapterLabel: "Chapter I · The Wish",
    heading: "Close Your Eyes & Make a Wish",
    prompt: "Make a wish, Babe.",
    hint: "Tap the cake or press the button to blow out the candles",
    wishedMessage: "May all your beautiful wishes come true.",
    wishedSubtext: "Every single star tonight is listening to yours.",
    blowButton: "Blow Out Candles",
    relightButton: "Relight Candles",
    candleCount: 5,
    nepaliSubtitle: "आँखा चिम्म गर र एउटा मीठो इच्छा माग, मेरो Babe।",
  },

  // 5. Our Memories — Interactive Digital Photo Album (22 Unique Real Photos)
  // All duplicates were automatically skipped via SHA-256 hash.
  // Original WhatsApp files remain untouched in the project root.
  memories: {
    chapterLabel: "Chapter II · The Photo Album",
    heading: "Every picture holds a little piece of my heart.",
    subheading: "Twenty-two real frames dedicated to Saya — switch between Editorial, Masonry, and Scrapbook views, or tap any photograph to open fullscreen with zoom.",
    nepaliSubtitle: "हरेक तस्बिरमा मेरो मनको एउटा सानो टुक्रा बसेको छ।",
    items: [
      { id: "mem-01", src: "assets/images/saya-01.jpeg", alt: "Saya portrait 01", caption: "A frame I always come back to", dateLabel: "Frame 01 · Portrait", note: "Edit caption anytime inside js/config.js or right here.", orientation: "portrait", width: 1186, height: 1599, rotation: -2.4, palette: "blush" },
      { id: "mem-02", src: "assets/images/saya-04.jpeg", alt: "Saya landscape moment 02", caption: "Wide light & quiet magic", dateLabel: "Frame 02 · Wide Frame", note: "Tap zoom controls or double-click to view up close.", orientation: "landscape", width: 1599, height: 1186, rotation: 1.8, palette: "champagne" },
      { id: "mem-03", src: "assets/images/saya-06.jpeg", alt: "Saya portrait 03", caption: "Soft grace in every detail", dateLabel: "Frame 03 · Portrait", note: "Part of Saya's private digital photography album.", orientation: "portrait", width: 1204, height: 1600, rotation: -1.6, palette: "lavender" },
      { id: "mem-04", src: "assets/images/saya-07.jpeg", alt: "Saya portrait 04", caption: "Warmth that stays with the room", dateLabel: "Frame 04 · Portrait", note: "Original photograph preserved untouched in the project folder.", orientation: "portrait", width: 1160, height: 1544, rotation: 2.5, palette: "rose" },
      { id: "mem-05", src: "assets/images/saya-08.jpeg", alt: "Saya portrait 05", caption: "Effortlessly timeless", dateLabel: "Frame 05 · Portrait", note: "Swipe or use arrow keys to move through the album.", orientation: "portrait", width: 1186, height: 1599, rotation: -2.1, palette: "twilight" },
      { id: "mem-06", src: "assets/images/saya-09.jpeg", alt: "Saya portrait 06", caption: "A quiet piece of happiness", dateLabel: "Frame 06 · Portrait", note: "Curated exclusively for Saya Gurung.", orientation: "portrait", width: 1024, height: 1536, rotation: 1.7, palette: "pearl" },
      { id: "mem-07", src: "assets/images/saya-18.jpeg", alt: "Saya landscape moment 07", caption: "Moments meant to be framed", dateLabel: "Frame 07 · Wide Frame", note: "A wide editorial frame from your collection.", orientation: "landscape", width: 1599, height: 1186, rotation: -1.4, palette: "blush" },
      { id: "mem-08", src: "assets/images/saya-10.jpeg", alt: "Saya portrait 08", caption: "Gentle light, unforgettable mood", dateLabel: "Frame 08 · Portrait", note: "Click + or scroll wheel to zoom in smoothly.", orientation: "portrait", width: 1200, height: 1600, rotation: 2.2, palette: "lavender" },
      { id: "mem-09", src: "assets/images/saya-12.jpeg", alt: "Saya portrait 09", caption: "One of my favourite views", dateLabel: "Frame 09 · Portrait", note: "Unique frame verified without duplicates.", orientation: "portrait", width: 1200, height: 1600, rotation: -2.6, palette: "champagne" },
      { id: "mem-10", src: "assets/images/saya-13.jpeg", alt: "Saya portrait 10", caption: "Every angle feels like poetry", dateLabel: "Frame 10 · Portrait", note: "Made with love by Gaurab Shrestha.", orientation: "portrait", width: 1200, height: 1600, rotation: 1.9, palette: "rose" },
      { id: "mem-11", src: "assets/images/saya-15.jpeg", alt: "Saya portrait 11", caption: "The kind of calm I adore", dateLabel: "Frame 11 · Portrait", note: "Switch to Scrapbook view to see polaroid framing.", orientation: "portrait", width: 960, height: 1280, rotation: -1.9, palette: "twilight" },
      { id: "mem-12", src: "assets/images/saya-19.jpeg", alt: "Saya landscape moment 12", caption: "Held gently in memory", dateLabel: "Frame 12 · Wide Frame", note: "Wide-aspect frame from your shared folder.", orientation: "landscape", width: 1599, height: 1066, rotation: 1.5, palette: "pearl" },
      { id: "mem-13", src: "assets/images/saya-02.jpeg", alt: "Saya portrait 13", caption: "A tiny spark of joy", dateLabel: "Frame 13 · Portrait", note: "Every real frame tells its own quiet story.", orientation: "portrait", width: 584, height: 700, rotation: -2.2, palette: "blush" },
      { id: "mem-14", src: "assets/images/saya-03.jpeg", alt: "Saya tall portrait 14", caption: "Grace in motion", dateLabel: "Frame 14 · Tall Frame", note: "Best appreciated in Masonry or Fullscreen view.", orientation: "portrait", width: 899, height: 1599, rotation: 2.3, palette: "lavender" },
      { id: "mem-15", src: "assets/images/saya-05.jpeg", alt: "Saya square portrait 15", caption: "Simple, soft, and real", dateLabel: "Frame 15 · Square", note: "A balanced square frame for the album.", orientation: "square", width: 716, height: 732, rotation: -1.5, palette: "champagne" },
      { id: "mem-16", src: "assets/images/saya-20.jpeg", alt: "Saya landscape moment 16", caption: "Worth remembering forever", dateLabel: "Frame 16 · Wide Frame", note: "Landscape highlight from your collection.", orientation: "landscape", width: 1599, height: 1186, rotation: 1.6, palette: "rose" },
      { id: "mem-17", src: "assets/images/saya-14.jpeg", alt: "Saya tall portrait 17", caption: "A glimpse worth keeping", dateLabel: "Frame 17 · Tall Frame", note: "Tap to expand fullscreen.", orientation: "portrait", width: 708, height: 1536, rotation: -2.0, palette: "twilight" },
      { id: "mem-18", src: "assets/images/saya-16.jpeg", alt: "Saya tall portrait 18", caption: "Pure, effortless charm", dateLabel: "Frame 18 · Tall Frame", note: "Add a personal note right here anytime.", orientation: "portrait", width: 708, height: 1536, rotation: 2.1, palette: "pearl" },
      { id: "mem-19", src: "assets/images/saya-21.jpeg", alt: "Saya tall portrait 19", caption: "Another favourite snapshot", dateLabel: "Frame 19 · Tall Frame", note: "Original photograph kept untouched.", orientation: "portrait", width: 720, height: 1600, rotation: -1.7, palette: "blush" },
      { id: "mem-20", src: "assets/images/saya-22.jpeg", alt: "Saya tall portrait 20", caption: "Stillness & soft beauty", dateLabel: "Frame 20 · Tall Frame", note: "Part of Saya's 22-photo album.", orientation: "portrait", width: 720, height: 1600, rotation: 1.9, palette: "lavender" },
      { id: "mem-21", src: "assets/images/saya-11.jpeg", alt: "Saya tall strip 21", caption: "A vertical story frame", dateLabel: "Frame 21 · Tall Strip", note: "Click to zoom and inspect every detail.", orientation: "portrait", width: 439, height: 1219, rotation: -2.3, palette: "champagne" },
      { id: "mem-22", src: "assets/images/saya-17.jpeg", alt: "Saya portrait 22", caption: "Here's to every frame ahead", dateLabel: "Frame 22 · Keepsake", note: "31 December 2026 — Happy Birthday, Babe.", orientation: "portrait", width: 352, height: 480, rotation: 1.4, palette: "rose" },
    ],
  },

  // 5b. Dedicated Video Gallery (8 Unique Real Videos with Poster Thumbnails)
  videos: {
    chapterLabel: "Chapter II · In Motion",
    heading: "Moving Memories",
    subheading: "Eight real clips captured in motion — click any thumbnail to open the cinema player with full playback controls.",
    nepaliSubtitle: "चलिरहेका मीठा पलहरू — कुनै पनि भिडियोमा थिचेर हेर।",
    items: [
      { id: "vid-01", src: "assets/videos/saya-video-01.mp4", poster: "assets/videos/posters/poster-01.jpg", title: "Reel 01 — A Moment in Motion", duration: "0:15", resolution: "576×1024", caption: "Press play to watch with sound — background music pauses automatically.", loop: false },
      { id: "vid-02", src: "assets/videos/saya-video-02.mp4", poster: "assets/videos/posters/poster-02.jpg", title: "Reel 02 — Soft & Effortless", duration: "0:12", resolution: "480×848", caption: "A little clip worth replaying.", loop: false },
      { id: "vid-03", src: "assets/videos/saya-video-03.mp4", poster: "assets/videos/posters/poster-03.jpg", title: "Reel 03 — Time Standing Still", duration: "0:15", resolution: "576×1024", caption: "Use arrows or swipe inside the cinema viewer to browse clips.", loop: false },
      { id: "vid-04", src: "assets/videos/saya-video-04.mp4", poster: "assets/videos/posters/poster-04.jpg", title: "Reel 04 — Unfiltered Grace", duration: "0:14", resolution: "478×850", caption: "Original video preserved untouched in the project folder.", loop: false },
      { id: "vid-05", src: "assets/videos/saya-video-05.mp4", poster: "assets/videos/posters/poster-05.jpg", title: "Reel 05 — A Blink of Magic", duration: "0:01", resolution: "478×850", caption: "Short keepsake loop — set to repeat smoothly.", loop: true },
      { id: "vid-06", src: "assets/videos/saya-video-06.mp4", poster: "assets/videos/posters/poster-06.jpg", title: "Reel 06 — Pure Warmth", duration: "0:15", resolution: "576×768", caption: "Part of Saya's moving memories reel.", loop: false },
      { id: "vid-07", src: "assets/videos/saya-video-07.mp4", poster: "assets/videos/posters/poster-07.jpg", title: "Reel 07 — Forever Favourite", duration: "0:38", resolution: "478×850", caption: "A longer keepsake moment saved just for you.", loop: false },
      { id: "vid-08", src: "assets/videos/saya-video-08.mp4", poster: "assets/videos/posters/poster-08.jpg", title: "Reel 08 — Held in Motion", duration: "0:26", resolution: "478×850", caption: "One of eight unique reels in Saya's album.", loop: false },
    ],
  },

  // 6. The Smile That Makes Me Fall Again
  smile: {
    chapterLabel: "Chapter III · The Centre of It All",
    line1: "If I had to choose one thing I love most about you...",
    line2: "IT WOULD BE YOUR SMILE.",
    line3: "Because every time I see it, I fall for you all over again.",
    nepaliLine: "तिम्रो मुस्कान हरेक पटक देख्दा, म तिमीमा फेरि फेरि प्रेममा पर्छु।",
    // Optional: set a real dreamy photograph path (e.g. "assets/images/saya-01.jpeg").
    // Leave empty for the ambient starlight aura (never uses a random person's face).
    backgroundPhoto: "assets/images/saya-01.jpeg",
    replayButton: "Replay This Moment",
  },

  // 7. Reasons I Love You
  reasons: {
    chapterLabel: "Chapter IV · Six Quiet Truths",
    heading: "Reasons I Love You",
    subheading: "Tap each card to turn it over and read what my heart holds.",
    nepaliSubtitle: "तिमीलाई माया गर्नुका केही मीठा कारणहरू — कार्ड थिचेर खोल।",
    cards: [
      {
        number: "01",
        title: "Your Smile",
        message: "Your smile has a way of making everything feel better.",
        emblem: "spark",
      },
      {
        number: "02",
        title: "Everything About You",
        message: "I don't need a reason to love you. Everything about you is already a reason.",
        emblem: "infinity",
      },
      {
        number: "03",
        title: "Your Presence",
        message: "Even ordinary moments feel special when you're part of them.",
        emblem: "moon",
      },
      {
        number: "04",
        title: "Your Beautiful Heart",
        message: "The person you are makes you even more beautiful.",
        emblem: "flower",
      },
      {
        number: "05",
        title: "My Favourite Person",
        message: "Out of all the people in this world, I'm grateful that I found you.",
        emblem: "star",
      },
      {
        number: "06",
        title: "Simply You",
        message: "Because there is nobody else quite like you.",
        emblem: "diamond",
      },
    ],
  },

  // 8. Our Story — Two Years Together
  timeline: {
    chapterLabel: "Chapter V · Our Story",
    heading: "Two Years, Countless Feelings, One Beautiful Story.",
    subheading: "Every chapter of our story, written from my heart for you.",
    nepaliSubtitle: "करिब दुई वर्षको हाम्रो सुन्दर यात्रा — हरेक पल अविस्मरणीय।",
    milestones: [
      {
        id: "tl-1",
        date: "Where It Began",
        title: "💗 The Day We Met",
        description:
          "Our story began with a few messages online while we were in college. What started as simple conversations on WhatsApp slowly became something special. Then came the day we finally met face to face at college. Our first little walk together gave us the chance to know each other better, share our thoughts and take the first steps towards something beautiful. Little did I know that this simple beginning would become one of my favourite stories.",
        isPlaceholder: false,
      },
      {
        id: "tl-2",
        date: "Simple Words, Real Feelings",
        title: "💌 Our First Conversation",
        description:
          "It all started with a message on WhatsApp, followed by our first face-to-face conversation at college. At first, we were just two people getting to know each other, but those little conversations gradually became a beautiful part of my everyday life. Looking back, I never imagined that such simple moments would mean so much to me.",
        isPlaceholder: false,
      },
      {
        id: "tl-3",
        date: "College Farewell",
        title: "🌸 A Favourite Memory",
        description:
          "Honestly, every moment spent with you has a special place in my heart. But one memory I will always treasure is our college farewell programme. Getting to spend some quiet time together, away from everyone else, made that day even more memorable. It wasn't about where we were or what we were doing; it was simply about being together. And that was enough to make it unforgettable.",
        isPlaceholder: false,
      },
      {
        id: "tl-4",
        date: "Every Time We Meet",
        title: "❤️ A Special Moment",
        description:
          "I could never choose just one special moment because every time I meet you, it becomes a memory worth keeping. Whether we are talking, laughing, walking together or simply enjoying each other's company, every little moment feels precious to me. You have a beautiful way of making ordinary days feel extraordinary. I don't just treasure the big moments; I treasure every moment with you.",
        isPlaceholder: false,
      },
      {
        id: "tl-5",
        date: "31 December 2026",
        title: "🎂 Today Is Your Birthday, Babe",
        description:
          "Almost two years of memories, smiles, little adventures and countless reasons to fall in love with you again and again. And today, we celebrate something truly special — the day the world was blessed with someone as beautiful as you.\n\nHappy Birthday, my Saya, my Babe! ❤️\n\nMay your smile never fade, your heart always stay happy, and your dreams come true one by one. I hope this new chapter brings you endless happiness, love and beautiful surprises.\n\nThank you for becoming such a precious part of my life. If I could choose again, I would still choose you, in every lifetime and in every story.\n\nWith all my love,\nGaurab ❤️",
        isPlaceholder: false,
      },
    ],
  },

  // 9. The Digital Love Letter
  letter: {
    chapterLabel: "Chapter VI · Sealed With Love",
    heading: "A Letter Written Just For You",
    subheading: "Break the wax seal to unfold it slowly.",
    nepaliSubtitle: "तिम्रै लागि लेखिएको एउटा सानो प्रेम पत्र।",
    envelopeHint: "Tap the wax seal to open",
    envelopeFrontTo: "For My Dearest Saya",
    envelopeFrontFrom: "With love, Gaurab",
    salutation: "My dearest Saya,",
    dateLine: "31 December 2026",
    paragraphs: [
      "Happy Birthday, Babe.",
      "I don't know if words will ever be enough to explain how special you are to me.",
      "Everything about you makes me happy, but your smile has a magic of its own. Every time I see it, I fall for you all over again.",
      "Two years ago, our story began. And I'm grateful for every beautiful moment that has brought us here.",
      "I hope your life is filled with happiness, success, peace, laughter, and everything your heart wishes for.",
      "Never stop smiling, because your smile is one of my favourite things in this world.",
      "Thank you for being you.",
      "Happy Birthday, my beautiful girl.",
    ],
    signOff: "With all my love,",
    signature: "Gaurab ❤️",
    replayButton: "Replay Writing",
    showAllButton: "Read All at Once",
    foldButton: "Fold Letter",
  },

  // 10. Romantic Music Player
  // Built-in "Starlight Music Box" plays immediately via Web Audio API (no download/copyright).
  // For the two preferred songs, place legally obtained files in /assets/music/
  // OR click "+ Add Song" inside the player to load them directly in your browser.
  music: {
    tracks: [
      {
        id: "track-youtube-main",
        title: "Our Song (YouTube)",
        artist: "Official YouTube Embed",
        type: "youtube",
        youtubeId: "GYlvpL635Iw",
        src: "",
        note: "Streams directly via the official YouTube embed when you tap play.",
      },
      {
        id: "track-ambient",
        title: "Starlight Music Box",
        artist: "Original Ambient · Built-in",
        type: "ambient",
        src: "",
        note: "Gentle synthesized music box & warm pad ready to play offline anytime.",
      },
      {
        id: "track-i-will-always",
        title: "I Will Always Love You",
        artist: "Custom Audio Slot",
        type: "audio",
        src: "assets/music/i-will-always-love-you.mp3",
        note: "Place your licensed MP3 at assets/music/i-will-always-love-you.mp3 or add it via '+ Add Song'.",
      },
      {
        id: "track-thousand-years",
        title: "A Thousand Years",
        artist: "Custom Audio Slot",
        type: "audio",
        src: "assets/music/a-thousand-years.mp3",
        note: "Place your licensed MP3 at assets/music/a-thousand-years.mp3 or add it via '+ Add Song'.",
      },
    ],
  },

  // 11. Final Surprise — The Most Important Moment
  finale: {
    chapterLabel: "Final Chapter · One Last Wish",
    leadLine: "One last thing, Babe...",
    wishSetup: "If I could make one wish today...",
    wishReveal: "I would wish to see that beautiful smile of yours, every single day.",
    gratitude1: "Thank you for being part of my life, Saya.",
    gratitude2: "Happy Birthday, my love.",
    gratitude3: "Forever grateful for you.",
    signOff: "— Gaurab",
    nepaliFinale: "सधैं यस्तै मुस्कुराइराख, मेरो माया। जन्मदिनको अथाह शुभकामना।",
    closingBanner: "THE WORLD IS MORE BEAUTIFUL WITH YOU IN IT. ♡",
    triggerButton: "Reveal Final Surprise",
    celebrateButton: "Light Up the Sky",
    replayFinaleButton: "Replay This Moment",
    replayAllButton: "Replay From the Beginning",
  },
};
