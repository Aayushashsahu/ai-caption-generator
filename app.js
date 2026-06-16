/* ============================================
   ReelCraft AI — Caption Generation Engine
   ============================================ */

// ============================================
// Caption Data & Templates
// ============================================

const HOOKS = {
    funny: [
        "POV: You're doing the thing nobody talks about 😂",
        "Nobody asked but here I am anyway 💅",
        "Me trying to be productive today:",
        "This is your sign to stop scrolling and laugh 😭",
        "I didn't choose this life, this life chose me 🤷",
        "Wait for it… 😂",
        "When you realize adulting was a scam:",
        "Tell me you're [niche] without telling me you're [niche]",
    ],
    motivational: [
        "This changed everything for me 💪",
        "Watch this if you needed a sign today 🔥",
        "The comeback is always stronger than the setback",
        "They said I couldn't. Watch this.",
        "Your future self will thank you for this 💯",
        "Start before you're ready. Here's proof:",
        "365 days ago I made a decision…",
        "Discipline > Motivation. Every single time.",
    ],
    aesthetic: [
        "Living in my own little world ✨",
        "Chasing golden hours and good vibes",
        "Some moments are just meant to be felt 🌿",
        "This is what peace looks like",
        "Slow mornings, warm coffee, quiet magic ☕",
        "Romanticizing every little thing 🌸",
        "Life lately, in its most beautiful form",
        "Capturing the in-between moments",
    ],
    informative: [
        "Save this for later 📌 You'll need it",
        "Here's what nobody tells you about [topic]",
        "I wish I knew this sooner 👇",
        "3 things that changed my [niche] game:",
        "Stop doing this if you want results 🚫",
        "The algorithm doesn't want you to see this",
        "Most people get this wrong. Here's the truth:",
        "Bookmark this before it disappears 📚",
    ],
    relatable: [
        "If this isn't me, I don't know what is 😅",
        "Tell me I'm not the only one 💀",
        "This is way too accurate and I feel attacked",
        "Every single time without fail 😤",
        "Why is this literally me though?",
        "I feel personally called out by this",
        "Tag someone who does this 👀",
        "It's giving… exactly what you think it's giving",
    ],
    sassy: [
        "Not me being iconic as usual 💅",
        "Main character energy only ✨",
        "Sorry, can't hear you over how amazing I am",
        "They can copy the recipe but never the sauce 🫡",
        "Plot twist: I don't care 💀",
        "The vibe today? Unbothered. Moisturized. In my lane.",
        "I didn't come this far to only come this far 💫",
        "Ex called. Didn't pick up. Too busy winning.",
    ],
    romantic: [
        "My favorite hello and hardest goodbye 💕",
        "In a world of chaos, you're my calm",
        "Every love story is beautiful, but ours is my favorite",
        "Finding heaven in the little moments with you 🤍",
        "This is what they write songs about",
        "You make ordinary moments extraordinary",
        "To the moon and never back 🌙",
        "Home isn't a place; it's a person",
    ],
    chill: [
        "No rush, no worries, just vibes 😌",
        "Taking life one chill day at a time",
        "Current mood: perfectly unbothered 🎧",
        "Living slow in a fast world",
        "This is fine. Everything is fine. 🧊",
        "Floating through life like 🍃",
        "Zero stress, maximum vibes",
        "Easy does it 🌊",
    ],
    dramatic: [
        "And just like that, everything changed 🎭",
        "Plot twist nobody saw coming…",
        "This was the moment I knew 😳",
        "Cinema. Pure cinema. 🎬",
        "The way my jaw DROPPED 😱",
        "I'm not okay and here's why:",
        "POV: The biggest glow-up of the century",
        "The villain arc begins now 🖤",
    ],
    inspirational: [
        "You were not born to be ordinary 🌟",
        "Dream so big it scares average people",
        "The only limit is the one you set yourself",
        "Every great story starts with a single step",
        "Be the energy you want to attract ✨",
        "Your potential is limitless. Start believing it.",
        "One year from now, you'll wish you started today",
        "Growth isn't comfortable, but it's worth it 🌱",
    ]
};

const BODIES = {
    lifestyle: [
        "Just another day of trying to have it all figured out (spoiler: I don't, and that's okay).",
        "Little pockets of joy that make everything worth it.",
        "The beauty is always in the details. Look closer.",
        "Creating a life I don't need a vacation from — one day at a time.",
    ],
    fitness: [
        "Showing up for yourself is the hardest part. But once you start, there's no going back.",
        "It's not about being perfect. It's about being better than yesterday.",
        "Your body can do incredible things. Trust the process and keep pushing.",
        "Sweat is just your fat crying. Let it flow 💦",
    ],
    food: [
        "Made with love, eaten with zero regrets 🍽️",
        "If food is the way to someone's heart, consider mine wide open.",
        "Simple ingredients, maximum flavor. That's the secret.",
        "Life's too short for boring meals. Let's make something incredible.",
    ],
    travel: [
        "Collecting moments, not things. This one goes straight to the favorites.",
        "My passport is my most prized possession. The stamps tell my story.",
        "Wandering isn't always about finding yourself — sometimes it's about losing the noise.",
        "Home is wherever the WiFi connects automatically ✈️",
    ],
    fashion: [
        "Fashion is art. Your body is the canvas. Dress like the masterpiece you are.",
        "Style isn't about the price tag. It's about the confidence you wear it with.",
        "Outfit of the day, confidence of the century 💫",
        "This look was a whole mood from concept to execution.",
    ],
    tech: [
        "The future isn't coming — it's already here. Stay ahead or get left behind.",
        "Technology isn't just tools; it's possibilities waiting to be unlocked.",
        "Breaking down complex things into simple, beautiful solutions.",
        "Building the future, one line of code at a time 💻",
    ],
    beauty: [
        "Beauty is not about perfection; it's about expression.",
        "Your glow is an inside job, but a little highlighter never hurt anyone ✨",
        "Skin care is self-care. Don't skip the routine.",
        "Confidence is the best makeup you can wear.",
    ],
    business: [
        "Building an empire, one smart decision at a time 💼",
        "Your 9-to-5 could be someone else's 5-to-9 side hustle. Choose your grind wisely.",
        "Success isn't overnight. It's hundreds of early mornings no one sees.",
        "The hustle is real, but so are the results.",
    ],
    education: [
        "Learning something new every day and sharing it with you.",
        "Knowledge is the only investment that pays unlimited dividends 📖",
        "The more you learn, the more you realize how much you don't know.",
        "Education doesn't end at graduation. It's a lifelong journey.",
    ],
    entertainment: [
        "This is the content you didn't know you needed 🎬",
        "Entertainment with a purpose — or maybe just pure chaos. You decide.",
        "Making the internet a little more fun, one reel at a time.",
        "Your daily dose of serotonin, delivered fresh.",
    ],
    gaming: [
        "Level up IRL or in the game — either way, we're winning 🎮",
        "This play was absolutely legendary. GG only.",
        "Gaming isn't a hobby, it's a lifestyle. And I'm all in.",
        "Respawn and go again. That's the gamer mindset.",
    ],
    pets: [
        "My heart has four paws and a wagging tail 🐾",
        "Proof that animals are the best thing on this planet.",
        "Who needs therapy when you have this furry angel?",
        "Pet tax: paid in full. You're welcome 🥰",
    ],
    art: [
        "Every stroke tells a story. This one speaks volumes 🎨",
        "Creating art isn't about perfection — it's about feeling.",
        "Lost in the colors, found in the creation.",
        "Art is how we decorate space; music is how we decorate time.",
    ],
    music: [
        "Music is what feelings sound like 🎶",
        "This song hits different at 2 AM and you know it.",
        "Turn up the volume and let the world fade away.",
        "Creating sounds that move souls.",
    ],
    other: [
        "Some things don't need a category — they just need to be experienced.",
        "Doing my own thing and loving every second of it.",
        "Life is too short to fit into a single niche.",
        "Just out here making it happen, one day at a time.",
    ]
};

const CTAS = [
    "Follow for more! 🔔",
    "Double tap if you agree! ❤️",
    "Save this for later 📌",
    "Share with someone who needs this! 🙌",
    "Drop a 🔥 if you felt this!",
    "Tag your bestie in the comments 👇",
    "Follow the journey — best is yet to come!",
    "Comment your favorite part below! 💬",
    "Link in bio for more ✨",
    "Turn on notifications so you never miss a post 🔔",
];

const HASHTAG_SETS = {
    instagram: {
        lifestyle: ["#lifestyle", "#dailylife", "#lifestyleblogger", "#aestheticlife", "#instadaily", "#livingmybestlife", "#goodvibes"],
        fitness: ["#fitness", "#fitfam", "#workout", "#gymmotivation", "#fitnessmotivation", "#healthylifestyle", "#gains"],
        food: ["#foodie", "#foodstagram", "#instafood", "#homemade", "#foodphotography", "#delicious", "#yummy"],
        travel: ["#travel", "#wanderlust", "#travelgram", "#explore", "#adventure", "#instatravel", "#travelphotography"],
        fashion: ["#fashion", "#ootd", "#style", "#fashionista", "#outfitinspo", "#fashionstyle", "#streetstyle"],
        tech: ["#technology", "#tech", "#innovation", "#coding", "#techlife", "#programming", "#startup"],
        beauty: ["#beauty", "#skincare", "#makeup", "#glam", "#beautytips", "#selfcare", "#glow"],
        business: ["#business", "#entrepreneur", "#startup", "#hustle", "#mindset", "#ceo", "#success"],
        education: ["#education", "#learning", "#knowledge", "#study", "#facts", "#learnontiktok", "#didyouknow"],
        entertainment: ["#entertainment", "#funny", "#comedy", "#viral", "#trending", "#fyp", "#explore"],
        gaming: ["#gaming", "#gamer", "#videogames", "#gamingcommunity", "#esports", "#gameplay", "#twitch"],
        pets: ["#pets", "#dogsofinstagram", "#catsofinstagram", "#petsofinstagram", "#cute", "#adorable", "#animals"],
        art: ["#art", "#artist", "#artwork", "#creative", "#drawing", "#painting", "#artoftheday"],
        music: ["#music", "#musician", "#song", "#singing", "#musicproduction", "#newmusic", "#beats"],
        other: ["#reels", "#viral", "#trending", "#explore", "#fyp", "#instagood", "#photooftheday"],
    },
    tiktok: {
        lifestyle: ["#lifestyle", "#foryou", "#fyp", "#aesthetic", "#dayinmylife", "#routine", "#relatable"],
        fitness: ["#fitness", "#gym", "#workout", "#fittok", "#gains", "#motivation", "#health"],
        food: ["#foodtok", "#recipe", "#cooking", "#food", "#yummy", "#homecooking", "#easyrecipe"],
        travel: ["#travel", "#traveltok", "#explore", "#adventure", "#bucketlist", "#travelvlog", "#wanderlust"],
        fashion: ["#fashion", "#ootd", "#grwm", "#fashiontok", "#outfit", "#styleinspo", "#trending"],
        tech: ["#tech", "#techtok", "#technology", "#coding", "#gadgets", "#techreview", "#innovation"],
        beauty: ["#beauty", "#skincare", "#grwm", "#makeup", "#beautytok", "#glowup", "#routine"],
        business: ["#business", "#entrepreneur", "#sidehustle", "#money", "#success", "#motivation", "#biztok"],
        education: ["#learnontiktok", "#education", "#didyouknow", "#facts", "#knowledge", "#edutok", "#schooltok"],
        entertainment: ["#funny", "#comedy", "#viral", "#fyp", "#trending", "#foryoupage", "#entertainment"],
        gaming: ["#gaming", "#gamer", "#gametok", "#gameplay", "#videogames", "#clutch", "#esports"],
        pets: ["#pets", "#dogsoftiktok", "#catsoftiktok", "#cute", "#petstok", "#animals", "#adorable"],
        art: ["#art", "#arttok", "#drawing", "#painting", "#creative", "#artist", "#artwork"],
        music: ["#music", "#song", "#musictok", "#singing", "#newmusic", "#viral", "#musician"],
        other: ["#fyp", "#foryou", "#viral", "#trending", "#foryoupage", "#tiktok", "#explore"],
    },
    youtube: {
        lifestyle: ["#lifestyle", "#vlog", "#dayinmylife", "#routine", "#shorts", "#aesthetic"],
        fitness: ["#fitness", "#workout", "#gym", "#motivation", "#shorts", "#health"],
        food: ["#food", "#recipe", "#cooking", "#shorts", "#foodie", "#homemade"],
        travel: ["#travel", "#vlog", "#explore", "#adventure", "#shorts", "#travelvlog"],
        fashion: ["#fashion", "#ootd", "#style", "#shorts", "#grwm", "#outfit"],
        tech: ["#tech", "#technology", "#gadgets", "#review", "#shorts", "#howto"],
        beauty: ["#beauty", "#skincare", "#makeup", "#grwm", "#shorts", "#beautytips"],
        business: ["#business", "#entrepreneur", "#money", "#hustle", "#shorts", "#motivation"],
        education: ["#education", "#learning", "#facts", "#didyouknow", "#shorts", "#explained"],
        entertainment: ["#entertainment", "#funny", "#comedy", "#shorts", "#viral", "#trending"],
        gaming: ["#gaming", "#gameplay", "#gamer", "#shorts", "#videogames", "#letsplay"],
        pets: ["#pets", "#cute", "#animals", "#shorts", "#dogs", "#cats"],
        art: ["#art", "#drawing", "#painting", "#shorts", "#creative", "#artist"],
        music: ["#music", "#singing", "#song", "#shorts", "#musician", "#cover"],
        other: ["#shorts", "#viral", "#trending", "#subscribe", "#youtube"],
    },
    facebook: {
        lifestyle: ["#lifestyle", "#dailylife", "#livingwell", "#goodvibes", "#reels"],
        fitness: ["#fitness", "#workout", "#health", "#motivation", "#reels"],
        food: ["#food", "#recipe", "#cooking", "#delicious", "#reels"],
        travel: ["#travel", "#adventure", "#explore", "#wanderlust", "#reels"],
        fashion: ["#fashion", "#style", "#ootd", "#outfitinspo", "#reels"],
        tech: ["#tech", "#technology", "#innovation", "#gadgets", "#reels"],
        beauty: ["#beauty", "#skincare", "#makeup", "#selfcare", "#reels"],
        business: ["#business", "#entrepreneur", "#success", "#hustle", "#reels"],
        education: ["#education", "#learning", "#knowledge", "#facts", "#reels"],
        entertainment: ["#entertainment", "#funny", "#comedy", "#viral", "#reels"],
        gaming: ["#gaming", "#gamer", "#videogames", "#gameplay", "#reels"],
        pets: ["#pets", "#animals", "#cute", "#petlover", "#reels"],
        art: ["#art", "#artist", "#creative", "#artwork", "#reels"],
        music: ["#music", "#musician", "#song", "#beats", "#reels"],
        other: ["#reels", "#viral", "#trending", "#fbreels", "#explore"],
    }
};

const TEMPLATES = [
    {
        emoji: "☀️",
        name: "Morning Routine",
        desc: "Aesthetic morning vibes & daily rituals",
        topic: "My aesthetic morning routine with coffee and journaling",
        mood: "aesthetic",
        niche: "lifestyle",
        tags: ["morning", "routine"]
    },
    {
        emoji: "💪",
        name: "Gym Motivation",
        desc: "Workout clips & fitness transformation",
        topic: "Intense workout session hitting personal records at the gym",
        mood: "motivational",
        niche: "fitness",
        tags: ["workout", "gym"]
    },
    {
        emoji: "🍳",
        name: "Recipe Reel",
        desc: "Quick cooking videos & food content",
        topic: "Making a delicious homemade pasta recipe step by step",
        mood: "chill",
        niche: "food",
        tags: ["recipe", "cooking"]
    },
    {
        emoji: "✈️",
        name: "Travel Montage",
        desc: "Breathtaking destinations & adventures",
        topic: "Exploring a beautiful tropical destination with stunning views",
        mood: "aesthetic",
        niche: "travel",
        tags: ["travel", "explore"]
    },
    {
        emoji: "😂",
        name: "Comedy Skit",
        desc: "Funny relatable moments & skits",
        topic: "Funny relatable moment that everyone has experienced",
        mood: "funny",
        niche: "entertainment",
        tags: ["funny", "comedy"]
    },
    {
        emoji: "💼",
        name: "Business Tips",
        desc: "Entrepreneurship & success mindset",
        topic: "Sharing 3 business tips that transformed my income",
        mood: "informational",
        niche: "business",
        tags: ["business", "tips"]
    },
    {
        emoji: "👗",
        name: "OOTD / GRWM",
        desc: "Get ready with me & outfit inspiration",
        topic: "Get ready with me for a night out with a stunning outfit",
        mood: "sassy",
        niche: "fashion",
        tags: ["ootd", "grwm"]
    },
    {
        emoji: "🐾",
        name: "Pet Moments",
        desc: "Adorable and funny pet content",
        topic: "My pet doing the most adorable and funny thing ever",
        mood: "funny",
        niche: "pets",
        tags: ["pets", "cute"]
    },
    {
        emoji: "🌅",
        name: "Sunset Vibes",
        desc: "Golden hour & nature aesthetic",
        topic: "Watching a breathtaking sunset with calming vibes",
        mood: "chill",
        niche: "lifestyle",
        tags: ["sunset", "vibes"]
    },
    {
        emoji: "📚",
        name: "Did You Know?",
        desc: "Educational facts & knowledge drops",
        topic: "Sharing an mind-blowing fact that will surprise everyone",
        mood: "informative",
        niche: "education",
        tags: ["facts", "learn"]
    },
    {
        emoji: "🎮",
        name: "Gaming Clip",
        desc: "Epic plays & gaming highlights",
        topic: "An absolutely insane gaming play that nobody expected",
        mood: "dramatic",
        niche: "gaming",
        tags: ["gaming", "clutch"]
    },
    {
        emoji: "💄",
        name: "Beauty Glow-up",
        desc: "Makeup transformations & skincare",
        topic: "Incredible makeup transformation and glow-up reveal",
        mood: "dramatic",
        niche: "beauty",
        tags: ["makeup", "glow"]
    },
];

// ============================================
// Caption Generation Engine
// ============================================

class CaptionEngine {
    constructor() {
        this.history = this.loadHistory();
    }

    generate(config) {
        const { topic, platform, mood, niche, length, includeEmojis, includeHashtags, includeCTA, includeHook } = config;
        const captions = [];
        const numCaptions = 4;

        for (let i = 0; i < numCaptions; i++) {
            let parts = [];

            // Hook line
            if (includeHook) {
                const hookPool = HOOKS[mood] || HOOKS.motivational;
                let hook = this.pickRandom(hookPool);
                const nicheLabel = niche.charAt(0).toUpperCase() + niche.slice(1);
                hook = hook.replace(/\[niche\]/g, nicheLabel).replace(/\[topic\]/g, topic);
                parts.push(hook);
            }

            // Body text — construct from templates + topic-specific content
            const bodyPool = BODIES[niche] || BODIES.other;
            const bodyLine = this.pickRandom(bodyPool);
            
            // Build a custom line based on the topic
            const topicLine = this.generateTopicLine(topic, mood, i);

            if (length === 'short') {
                parts.push(topicLine);
            } else if (length === 'medium') {
                parts.push(topicLine);
                parts.push(bodyLine);
            } else {
                parts.push(topicLine);
                parts.push(bodyLine);
                parts.push(this.generateExtendedContent(topic, mood, niche));
            }

            // CTA
            if (includeCTA) {
                parts.push('');
                parts.push(this.pickRandom(CTAS));
            }

            let captionText = parts.join('\n');

            // Strip emojis if not wanted
            if (!includeEmojis) {
                captionText = captionText.replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\u{FE00}-\u{FE0F}\u{1F900}-\u{1F9FF}\u{200D}\u{20E3}\u{E0020}-\u{E007F}]/gu, '').trim();
            }

            // Hashtags
            let hashtags = '';
            if (includeHashtags) {
                const hashtagPool = HASHTAG_SETS[platform]?.[niche] || HASHTAG_SETS.instagram.other;
                const topicTags = this.generateTopicHashtags(topic);
                const allTags = [...new Set([...this.shuffle([...hashtagPool]).slice(0, 5), ...topicTags.slice(0, 3)])];
                hashtags = allTags.join(' ');
            }

            captions.push({
                id: Date.now() + i,
                text: captionText,
                hashtags: hashtags,
                platform,
                mood,
                niche,
                charCount: captionText.length + (hashtags ? hashtags.length + 1 : 0),
            });
        }

        // Save to history
        this.saveToHistory({
            topic,
            platform,
            mood,
            niche,
            captions,
            timestamp: new Date().toISOString()
        });

        return captions;
    }

    generateTopicLine(topic, mood, variation) {
        const topicLower = topic.toLowerCase();
        const moodPhrases = {
            funny: [
                `Honestly, ${topicLower} is a whole vibe and nobody can tell me otherwise 😂`,
                `The way ${topicLower} just hits different every single time 💀`,
                `If ${topicLower} isn't your thing, we can't be friends. Sorry not sorry.`,
                `${topic} — the plot twist nobody expected but everyone needed 😭`,
            ],
            motivational: [
                `${topic} taught me that consistency beats talent every time 💪`,
                `When I started focusing on ${topicLower}, everything shifted.`,
                `${topic} — this is what dedication looks like. No shortcuts.`,
                `Every day is a new chance to level up. ${topic} is just the beginning 🔥`,
            ],
            aesthetic: [
                `There's something magical about ${topicLower} that words can't capture ✨`,
                `${topic} — moments like these make life feel like a movie 🎬`,
                `Aesthetically obsessed with ${topicLower} and I'm not sorry about it.`,
                `Finding beauty in ${topicLower}. The simple things hit hardest 🌿`,
            ],
            informative: [
                `Here's what most people get wrong about ${topicLower} 👇`,
                `${topic} — breaking it down so you don't have to figure it out the hard way.`,
                `The truth about ${topicLower} that nobody talks about.`,
                `Everything I wish I knew about ${topicLower} when I first started 📌`,
            ],
            relatable: [
                `${topic} is literally my entire personality at this point 😅`,
                `If you've ever experienced ${topicLower}, you know exactly what I mean.`,
                `POV: You're deep into ${topicLower} and there's no going back.`,
                `${topic} — tell me you relate without telling me you relate 👀`,
            ],
            sassy: [
                `${topic}? Doing it better than everyone else. As usual 💅`,
                `The audacity to be this good at ${topicLower}. Can't relate to being average.`,
                `${topic} — served, delivered, eaten, and left no crumbs ✨`,
                `Main character doing ${topicLower} things. Background characters take notes.`,
            ],
            romantic: [
                `${topic} — these are the moments I want to remember forever 💕`,
                `My heart is so full. ${topicLower} with you is everything.`,
                `Some things are better felt than explained. ${topic} is one of them 🤍`,
                `${topic} — love written in every detail.`,
            ],
            chill: [
                `${topic} on a lazy day is genuinely unmatched 😌`,
                `No agenda, no rush. Just ${topicLower} and good energy.`,
                `${topic} — the kind of content your soul needs today 🧊`,
                `Taking it slow with ${topicLower}. Life's not a race.`,
            ],
            dramatic: [
                `${topic} — and THAT'S when everything changed 😳`,
                `You're NOT ready for this. ${topicLower} just went to another level 🔥`,
                `The plot twist: ${topicLower} was the main character all along 🎭`,
                `${topic}. Cinema. Absolute cinema. 🎬`,
            ],
            inspirational: [
                `${topic} is proof that anything is possible when you believe 🌟`,
                `Started this journey with ${topicLower} and never looked back.`,
                `${topic} — your reminder that you're capable of incredible things.`,
                `Let ${topicLower} be your inspiration to start something new today ✨`,
            ]
        };

        const phrases = moodPhrases[mood] || moodPhrases.motivational;
        return phrases[variation % phrases.length];
    }

    generateExtendedContent(topic, mood, niche) {
        const extensions = [
            `What started as a simple interest in ${topic.toLowerCase()} turned into something so much bigger. And I'm here for every moment of it.`,
            `The journey with ${topic.toLowerCase()} has been incredible. From day one to now, the growth has been unreal.`,
            `If you told me a year ago I'd be this passionate about ${topic.toLowerCase()}, I wouldn't have believed you. But life has a funny way of surprising you.`,
            `Here's the thing about ${topic.toLowerCase()} — it's not just about the end result. It's about who you become along the way.`,
        ];
        return this.pickRandom(extensions);
    }

    generateTopicHashtags(topic) {
        const words = topic.toLowerCase()
            .replace(/[^a-z0-9\s]/g, '')
            .split(/\s+/)
            .filter(w => w.length > 3);
        
        const tags = [];
        if (words.length >= 2) {
            tags.push('#' + words.slice(0, 2).join(''));
        }
        words.forEach(w => {
            if (w.length > 4 && tags.length < 4) {
                tags.push('#' + w);
            }
        });
        return [...new Set(tags)];
    }

    pickRandom(arr) {
        return arr[Math.floor(Math.random() * arr.length)];
    }

    shuffle(arr) {
        for (let i = arr.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [arr[i], arr[j]] = [arr[j], arr[i]];
        }
        return arr;
    }

    // History management
    loadHistory() {
        try {
            return JSON.parse(localStorage.getItem('reelcraft_history') || '[]');
        } catch { return []; }
    }

    saveToHistory(entry) {
        this.history.unshift(entry);
        if (this.history.length > 50) this.history = this.history.slice(0, 50);
        localStorage.setItem('reelcraft_history', JSON.stringify(this.history));
    }

    clearHistory() {
        this.history = [];
        localStorage.removeItem('reelcraft_history');
    }
}

// ============================================
// UI Controller
// ============================================

class App {
    constructor() {
        this.engine = new CaptionEngine();
        this.currentCaptions = [];
        this.initElements();
        this.initEvents();
        this.initParticles();
        this.renderTemplates();
        this.renderHistory();
        this.loadTheme();
    }

    initElements() {
        this.el = {
            // Inputs
            reelTopic: document.getElementById('reelTopic'),
            topicCount: document.getElementById('topicCount'),
            platform: document.getElementById('platform'),
            mood: document.getElementById('mood'),
            niche: document.getElementById('niche'),
            captionLength: document.getElementById('captionLength'),
            toggleEmojis: document.querySelector('#toggleEmojis input'),
            toggleHashtags: document.querySelector('#toggleHashtags input'),
            toggleCTA: document.querySelector('#toggleCTA input'),
            toggleHook: document.querySelector('#toggleHook input'),
            
            // Buttons
            generateBtn: document.getElementById('generateBtn'),
            regenerateBtn: document.getElementById('regenerateBtn'),
            clearHistoryBtn: document.getElementById('clearHistoryBtn'),
            themeToggle: document.getElementById('themeToggle'),

            // Output
            emptyState: document.getElementById('emptyState'),
            captionsContainer: document.getElementById('captionsContainer'),

            // Sections
            templatesGrid: document.getElementById('templatesGrid'),
            historyList: document.getElementById('historyList'),

            // Toast
            toast: document.getElementById('toast'),
            toastText: document.getElementById('toastText'),

            // Canvas
            canvas: document.getElementById('particleCanvas'),
        };
    }

    initEvents() {
        // Topic input
        this.el.reelTopic.addEventListener('input', () => {
            const len = this.el.reelTopic.value.length;
            this.el.topicCount.textContent = `${len}/200`;
            if (len > 200) {
                this.el.reelTopic.value = this.el.reelTopic.value.substring(0, 200);
                this.el.topicCount.textContent = '200/200';
            }
        });

        // Generate
        this.el.generateBtn.addEventListener('click', () => this.handleGenerate());
        this.el.regenerateBtn.addEventListener('click', () => this.handleGenerate());

        // Clear history
        this.el.clearHistoryBtn.addEventListener('click', () => {
            this.engine.clearHistory();
            this.renderHistory();
        });

        // Theme toggle
        this.el.themeToggle.addEventListener('click', () => this.toggleTheme());

        // Smooth scroll for nav
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
                link.classList.add('active');
                const id = link.getAttribute('href').slice(1);
                document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
            });
        });

        // Keyboard shortcut
        document.addEventListener('keydown', (e) => {
            if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
                this.handleGenerate();
            }
        });
    }

    async handleGenerate() {
        const topic = this.el.reelTopic.value.trim();
        if (!topic) {
            this.el.reelTopic.focus();
            this.el.reelTopic.style.borderColor = '#EF4444';
            setTimeout(() => this.el.reelTopic.style.borderColor = '', 1500);
            this.showToast('Please describe your reel first! ✍️');
            return;
        }

        // Show loading state
        const btnContent = this.el.generateBtn.querySelector('.btn-generate-content');
        const btnLoading = this.el.generateBtn.querySelector('.btn-generate-loading');
        btnContent.style.display = 'none';
        btnLoading.style.display = 'flex';
        this.el.generateBtn.disabled = true;

        // Simulate AI processing delay
        await this.sleep(800 + Math.random() * 700);

        const config = {
            topic,
            platform: this.el.platform.value,
            mood: this.el.mood.value,
            niche: this.el.niche.value,
            length: this.el.captionLength.value,
            includeEmojis: this.el.toggleEmojis.checked,
            includeHashtags: this.el.toggleHashtags.checked,
            includeCTA: this.el.toggleCTA.checked,
            includeHook: this.el.toggleHook.checked,
        };

        this.currentCaptions = this.engine.generate(config);
        this.renderCaptions(this.currentCaptions);
        this.renderHistory();

        // Reset button
        btnContent.style.display = 'flex';
        btnLoading.style.display = 'none';
        this.el.generateBtn.disabled = false;
        this.el.regenerateBtn.style.display = 'flex';
    }

    renderCaptions(captions) {
        this.el.emptyState.style.display = 'none';
        this.el.captionsContainer.style.display = 'flex';
        this.el.captionsContainer.innerHTML = '';

        // Optimization: Fetch saved IDs once to avoid repeated localStorage parsing
        const savedIds = new Set(JSON.parse(localStorage.getItem('reelcraft_saved') || '[]'));

        captions.forEach((caption, index) => {
            const isSaved = savedIds.has(caption.id);
            const card = document.createElement('div');
            card.className = 'caption-card';
            card.style.animationDelay = `${index * 0.1}s`;
            card.innerHTML = `
                <div class="caption-card-header">
                    <span class="caption-number">Caption ${index + 1}</span>
                    <div class="caption-actions">
                        <button class="btn-copy" data-id="${caption.id}" title="Copy caption">
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <rect x="9" y="9" width="13" height="13" rx="2" ry="2"/>
                                <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>
                            </svg>
                        </button>
                        <button class="btn-save ${isSaved ? 'saved' : ''}" data-id="${caption.id}" title="Save caption">
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="${isSaved ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2">
                                <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/>
                            </svg>
                        </button>
                    </div>
                </div>
                <div class="caption-text">${this.escapeHtml(caption.text)}</div>
                ${caption.hashtags ? `<div class="caption-hashtags">${this.escapeHtml(caption.hashtags)}</div>` : ''}
                <div class="caption-meta">
                    <span class="caption-meta-item">📊 ${caption.charCount} chars</span>
                    <span class="caption-meta-item">📱 ${this.platformName(caption.platform)}</span>
                    <span class="caption-meta-item">${this.moodEmoji(caption.mood)} ${caption.mood}</span>
                </div>
            `;
            this.el.captionsContainer.appendChild(card);
        });

        // Attach copy/save events
        this.el.captionsContainer.querySelectorAll('.btn-copy').forEach(btn => {
            btn.addEventListener('click', () => {
                const id = parseInt(btn.dataset.id);
                const caption = this.currentCaptions.find(c => c.id === id);
                if (caption) {
                    const fullText = caption.text + (caption.hashtags ? '\n\n' + caption.hashtags : '');
                    this.copyToClipboard(fullText);
                }
            });
        });

        this.el.captionsContainer.querySelectorAll('.btn-save').forEach(btn => {
            btn.addEventListener('click', () => {
                const id = parseInt(btn.dataset.id);
                this.toggleSave(id);
                btn.classList.toggle('saved');
                const svg = btn.querySelector('svg path');
                if (btn.classList.contains('saved')) {
                    svg.setAttribute('fill', 'currentColor');
                    this.showToast('Caption saved! 🔖');
                } else {
                    svg.setAttribute('fill', 'none');
                    this.showToast('Caption unsaved');
                }
            });
        });

        // Scroll to output
        this.el.captionsContainer.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }

    renderTemplates() {
        this.el.templatesGrid.innerHTML = '';
        TEMPLATES.forEach(template => {
            const card = document.createElement('div');
            card.className = 'template-card';
            card.innerHTML = `
                <span class="template-emoji">${template.emoji}</span>
                <h3 class="template-name">${template.name}</h3>
                <p class="template-desc">${template.desc}</p>
                <div class="template-tags">
                    ${template.tags.map(t => `<span class="template-tag">${t}</span>`).join('')}
                </div>
            `;
            card.addEventListener('click', () => {
                this.el.reelTopic.value = template.topic;
                this.el.reelTopic.dispatchEvent(new Event('input'));
                if (template.mood) {
                    const moodOption = this.el.mood.querySelector(`option[value="${template.mood}"]`);
                    if (moodOption) this.el.mood.value = template.mood;
                }
                if (template.niche) {
                    const nicheOption = this.el.niche.querySelector(`option[value="${template.niche}"]`);
                    if (nicheOption) this.el.niche.value = template.niche;
                }
                document.getElementById('generator')?.scrollIntoView({ behavior: 'smooth' });
                this.el.reelTopic.focus();
                this.showToast(`Template loaded: ${template.name} ✨`);
            });
            this.el.templatesGrid.appendChild(card);
        });
    }

    renderHistory() {
        const history = this.engine.history;
        if (history.length === 0) {
            this.el.clearHistoryBtn.style.display = 'none';
            this.el.historyList.innerHTML = `
                <div class="empty-state">
                    <div class="empty-icon">
                        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1">
                            <circle cx="12" cy="12" r="10" opacity="0.3"/>
                            <polyline points="12 6 12 12 16 14"/>
                        </svg>
                    </div>
                    <h3 class="empty-title">No history yet</h3>
                    <p class="empty-text">Generated captions will appear here.</p>
                </div>
            `;
            return;
        }

        this.el.clearHistoryBtn.style.display = 'flex';
        this.el.historyList.innerHTML = '';

        history.slice(0, 10).forEach(entry => {
            const item = document.createElement('div');
            item.className = 'history-item';
            const timeStr = this.timeAgo(new Date(entry.timestamp));
            const preview = entry.captions?.[0]?.text?.substring(0, 120) || '';
            item.innerHTML = `
                <div class="history-item-header">
                    <span class="history-topic">
                        ${this.escapeHtml(entry.topic.substring(0, 50))}
                        <span class="history-topic-platform">${this.platformName(entry.platform)}</span>
                    </span>
                    <span class="history-time">${timeStr}</span>
                </div>
                <p class="history-preview">${this.escapeHtml(preview)}…</p>
            `;
            item.addEventListener('click', () => {
                this.el.reelTopic.value = entry.topic;
                this.el.reelTopic.dispatchEvent(new Event('input'));
                this.el.platform.value = entry.platform;
                this.el.mood.value = entry.mood;
                this.el.niche.value = entry.niche;
                if (entry.captions) {
                    this.currentCaptions = entry.captions;
                    this.renderCaptions(entry.captions);
                }
                document.getElementById('generator')?.scrollIntoView({ behavior: 'smooth' });
            });
            this.el.historyList.appendChild(item);
        });
    }

    // ============================================
    // Particle Background
    // ============================================

    initParticles() {
        const canvas = this.el.canvas;
        const ctx = canvas.getContext('2d');
        let particles = [];
        let animationId;

        const resize = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        };

        const createParticles = () => {
            particles = [];
            const count = Math.min(60, Math.floor(canvas.width * canvas.height / 25000));
            for (let i = 0; i < count; i++) {
                particles.push({
                    x: Math.random() * canvas.width,
                    y: Math.random() * canvas.height,
                    size: Math.random() * 2 + 0.5,
                    speedX: (Math.random() - 0.5) * 0.3,
                    speedY: (Math.random() - 0.5) * 0.3,
                    opacity: Math.random() * 0.5 + 0.1,
                    hue: Math.random() > 0.5 ? 270 : 330,
                });
            }
        };

        const animate = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            
            particles.forEach(p => {
                p.x += p.speedX;
                p.y += p.speedY;
                
                if (p.x < 0) p.x = canvas.width;
                if (p.x > canvas.width) p.x = 0;
                if (p.y < 0) p.y = canvas.height;
                if (p.y > canvas.height) p.y = 0;

                ctx.beginPath();
                ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
                ctx.fillStyle = `hsla(${p.hue}, 70%, 60%, ${p.opacity})`;
                ctx.fill();
            });

            // Draw connections
            particles.forEach((p1, i) => {
                particles.slice(i + 1).forEach(p2 => {
                    const dist = Math.hypot(p1.x - p2.x, p1.y - p2.y);
                    if (dist < 120) {
                        ctx.beginPath();
                        ctx.moveTo(p1.x, p1.y);
                        ctx.lineTo(p2.x, p2.y);
                        ctx.strokeStyle = `hsla(280, 60%, 50%, ${0.08 * (1 - dist / 120)})`;
                        ctx.lineWidth = 0.5;
                        ctx.stroke();
                    }
                });
            });

            animationId = requestAnimationFrame(animate);
        };

        resize();
        createParticles();
        animate();

        window.addEventListener('resize', () => {
            resize();
            createParticles();
        });
    }

    // ============================================
    // Utilities
    // ============================================

    toggleTheme() {
        const current = document.documentElement.getAttribute('data-theme');
        const next = current === 'light' ? 'dark' : 'light';
        document.documentElement.setAttribute('data-theme', next);
        localStorage.setItem('reelcraft_theme', next);
    }

    loadTheme() {
        const saved = localStorage.getItem('reelcraft_theme') || 'dark';
        if (saved === 'light') {
            document.documentElement.setAttribute('data-theme', 'light');
        }
    }

    async copyToClipboard(text) {
        try {
            await navigator.clipboard.writeText(text);
            this.showToast('Copied to clipboard! 📋');
        } catch {
            // Fallback
            const ta = document.createElement('textarea');
            ta.value = text;
            ta.style.position = 'fixed';
            ta.style.left = '-9999px';
            document.body.appendChild(ta);
            ta.select();
            document.execCommand('copy');
            document.body.removeChild(ta);
            this.showToast('Copied to clipboard! 📋');
        }
    }

    isSaved(id) {
        const saved = JSON.parse(localStorage.getItem('reelcraft_saved') || '[]');
        return saved.includes(id);
    }

    toggleSave(id) {
        let saved = JSON.parse(localStorage.getItem('reelcraft_saved') || '[]');
        if (saved.includes(id)) {
            saved = saved.filter(s => s !== id);
        } else {
            saved.push(id);
        }
        localStorage.setItem('reelcraft_saved', JSON.stringify(saved));
    }

    showToast(message) {
        this.el.toastText.textContent = message;
        this.el.toast.classList.add('show');
        clearTimeout(this._toastTimer);
        this._toastTimer = setTimeout(() => {
            this.el.toast.classList.remove('show');
        }, 2500);
    }

    platformName(platform) {
        const names = { instagram: 'Instagram', tiktok: 'TikTok', youtube: 'YouTube', facebook: 'Facebook' };
        return names[platform] || platform;
    }

    moodEmoji(mood) {
        const emojis = {
            funny: '😂', motivational: '💪', aesthetic: '✨', informative: '📚',
            relatable: '🤝', sassy: '💅', romantic: '💕', chill: '😎',
            dramatic: '🎭', inspirational: '🌟'
        };
        return emojis[mood] || '🎯';
    }

    timeAgo(date) {
        const now = new Date();
        const diff = Math.floor((now - date) / 1000);
        if (diff < 60) return 'just now';
        if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
        if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
        if (diff < 604800) return `${Math.floor(diff / 86400)}d ago`;
        return date.toLocaleDateString();
    }

    escapeHtml(str) {
        const div = document.createElement('div');
        div.textContent = str;
        return div.innerHTML;
    }

    sleep(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }
}

// ============================================
// Initialize
// ============================================

if (typeof document !== 'undefined') {
    document.addEventListener('DOMContentLoaded', () => {
        new App();
    });
}

if (typeof module !== 'undefined') {
    module.exports = { CaptionEngine };
}
