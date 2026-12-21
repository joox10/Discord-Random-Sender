require('dotenv').config();
const Discord = require('discord.js-selfbot-v13');

const TOKENS = (process.env.TOKENS || '').split(',').map(t => t.trim()).filter(Boolean);
const CHANNEL_IDS = (process.env.CHANNEL_IDS || '').split(',').map(id => id.trim()).filter(Boolean);

const MIN_DELAY = Number(process.env.MIN_DELAY) || 30000; // 30 ثانية
const MAX_DELAY = Number(process.env.MAX_DELAY) || 90000; // 90 ثانية

const arabicWords = [
    "مرحباً", "كيف", "أنت", "اليوم", "الجو", "جميل", "رائع", "الوقت", "ممتع", "تعلم",
    "السعادة", "الحياة", "التقدم", "البرمجة", "الذكاء", "الإبداع", "النجاح", "الصداقة", "العمل", "المرح",
    "الفكرة", "المستقبل", "القوة", "القراءة", "المعرفة", "التطور", "التحدي", "الابتكار", "الحكمة", "المغامرة",
    "الشجاعة", "العزيمة", "الأمل", "الإصرار", "الثقة", "الفرح", "التعاون", "الإرادة", "الإنجاز", "الطموح",
    "الإيجابية", "المحبة", "الحرية", "النجومية", "التألق", "التوازن", "المثابرة", "الإنتاجية", "الإحترام", "الإلهام",
    "الروح", "الكرم", "العطاء", "الإنسانية", "التميز", "السرور", "التفاؤل", "الشغف", "المعجزة", "السكون",
    "الإبداعية", "الخيال", "الفخر", "الشمس", "القمر", "الزهور", "الجمال", "العظمة", "القلب", "النجاح",
    "الفضول", "الإحتراف", "الإنجازات", "التعاون", "التطوير", "التحديات", "الإبتسامة", "الفوز", "الرحمة", "الذكريات",
    "الوضوح", "الشفافية", "المتعة", "التخطيط", "الحيوية", "الطاقة", "المغامرات", "الأمان", "الصبر", "القدرة",
    "الأحلام", "المستحيل", "الوضوح", "الأخلاق", "الهدوء", "الطمأنينة", "المودة", "الإمتنان", "التواصل", "الإرتقاء"
];

const englishWords = [
    "Hello", "how", "are", "you", "today", "the", "weather", "is", "beautiful", "great",
    "time", "enjoy", "learning", "happiness", "life", "progress", "coding", "AI", "creativity",
    "success", "friendship", "work", "fun", "idea", "future", "strength", "reading", "knowledge",
    "development", "challenge", "innovation", "wisdom", "adventure", "courage", "determination",
    "hope", "persistence", "confidence", "joy", "collaboration", "willpower", "achievement",
    "ambition", "positivity", "love", "freedom", "stardom", "brilliance", "balance", "perseverance",
    "productivity", "respect", "inspiration", "spirit", "generosity", "giving", "humanity",
    "excellence", "delight", "optimism", "passion", "miracle", "calmness", "creativity", "imagination",
    "pride", "sun", "moon", "flowers", "beauty", "greatness", "heart", "victory", "curiosity",
    "professionalism", "accomplishments", "teamwork", "growth", "challenges", "smile", "winning",
    "compassion", "memories", "clarity", "transparency", "enjoyment", "planning", "vitality",
    "energy", "adventures", "safety", "patience", "ability", "dreams", "impossible", "ethics",
    "serenity", "peace", "affection", "gratitude", "communication", "elevation"
];

function generateSentenceFromWords(words) {
    const wordCount = Math.floor(Math.random() * 5) + 5;
    const selected = [];
    for (let i = 0; i < wordCount; i++) {
        const randomIndex = Math.floor(Math.random() * words.length);
        selected.push(words[randomIndex]);
    }
    return selected.join(" ") + ".";
}

function generateRandomMessage(lastSent) {
    let message = "";
    for (let attempt = 0; attempt < 5; attempt++) {
        const isArabic = Math.random() < 0.5;
        message = generateSentenceFromWords(isArabic ? arabicWords : englishWords);
        if (!lastSent.includes(message)) break;
    }

    lastSent.push(message);
    if (lastSent.length > 5) lastSent.shift();

    return message;
}

function getRandomDelay(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

function startAccount(token, index) {
    const client = new Discord.Client();
    const lastSent = [];
    const label = `Account #${index + 1}`;

    async function scheduleNextMessage() {
        const delay = getRandomDelay(MIN_DELAY, MAX_DELAY);
        setTimeout(async () => {
            try {
                const channelId = CHANNEL_IDS[Math.floor(Math.random() * CHANNEL_IDS.length)];
                const channel = await client.channels.fetch(channelId);

                if (channel && channel.isText()) {
                    await channel.sendTyping();
                    await new Promise(r => setTimeout(r, getRandomDelay(2000, 4500)));
                    const msg = generateRandomMessage(lastSent);
                    await channel.send(msg);
                    console.log(`[${label} | ${client.user.tag}] SENT (${channelId}): ${msg}`);
                }
            } catch (error) {
                console.error(`[${label}] ERROR:`, error.message);
            } finally {
                scheduleNextMessage();
            }
        }, delay);
    }

    client.on('ready', () => {
        console.log(`[${label}] Logged in as ${client.user.tag}!`);
        scheduleNextMessage();
    });

    client.login(token).catch(err => {
        console.error(`[${label}] Login failed:`, err.message);
    });
}

process.on('unhandledRejection', (err) => console.error('[Unhandled Rejection]:', err.message));

if (TOKENS.length === 0) {
    console.error('يرجى إضافة TOKENS داخل ملف .env');
    process.exit(1);
}

if (CHANNEL_IDS.length === 0) {
    console.error('يرجى إضافة CHANNEL_IDS داخل ملف .env');
    process.exit(1);
}

// تشغيل كل حساب بفاصل زمني بسيط لتجنب الضغط المفاجئ عند البدء
TOKENS.forEach((token, index) => {
    setTimeout(() => startAccount(token, index), index * 3000);
});
