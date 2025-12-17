// YDS Coach App Logic
// Ver 2.1 - Cleaned & Stabilized

// -- Configuration & Data --
const TARGET_DATE = new Date("2026-02-15T10:00:00").getTime();

const VOCAB_DATABASE = [
    { word: "Sacrifice", type: "Verb", meaning: "Feda etmek", example: "Having sacrificed hundreds of hours..." },
    { word: "Alleviate", type: "Verb", meaning: "Hafifletmek", example: "Cannot alleviate the pain." },
    { word: "Prolong", type: "Verb", meaning: "Uzatmak (süre)", example: "Prolonged exposure to sun." },
    { word: "Yield", type: "Verb", meaning: "Ürün vermek / Teslim olmak", example: "Yielded positive results." },
    { word: "Refrain", type: "Verb", meaning: "Kaçınmak", example: "Refrain from interacting with others." },
    { word: "Dread", type: "Noun", meaning: "Dehşet, korku", example: "Consumed by a sense of dread." },
    { word: "Hurdle", type: "Noun", meaning: "Engel", example: "Difficult hurdles to overcome." },
    { word: "Collaboration", type: "Noun", meaning: "İş birliği", example: "Require international collaboration." },
    { word: "Distinct", type: "Adj", meaning: "Belirgin, farklı", example: "Two distinct types." },
    { word: "Efficacy", type: "Noun", meaning: "Yarar, etki", example: "Testing the efficacy of new medicines." },
    { word: "Scarcity", type: "Noun", meaning: "Kıtlık", example: "Scarcity of resources." },
    { word: "Notoriously", type: "Adv", meaning: "Kötü şöhretle / Bilinen", example: "Notoriously difficult to study." },
    { word: "Substitute", type: "Noun", meaning: "Yedek / Alternatif", example: "Economical substitute to power lamps." },
    { word: "Implausible", type: "Adj", meaning: "İnanılmaz, mantıksız", example: "Account for the implausible." },
    { word: "Cherish", type: "Verb", meaning: "Değer vermek / Bağrına basmak", example: "Secretly cherishing superstitions." },
    { word: "Exertion", type: "Noun", meaning: "Çaba, efor", example: "Mental exertion." },
    { word: "Vigilant", type: "Adj", meaning: "Tetikte, uyanık", example: "Less vigilant about avoiding predators." },
    { word: "Intact", type: "Adj", meaning: "Bütün, bozulmamış", example: "Pass through us intact." }
];

const DAILY_QUESTS = [
    { id: 1, text: "Günün Kelimeleri: Start 'Vocabulary' (12 Kelime)", type: "vocab", completed: false },
    { id: 2, text: "Okuma Parçası: 'Shy People' & Analiz", type: "reading", completed: false },
    { id: 3, text: "Soru Çözümü: İlk 10 Gramer Sorusu", type: "study", completed: false },
    { id: 4, text: "KÜTÜPHANE: 2019-2025 Arası 16 Sınav Hazır ✅", type: "system", completed: true }
];

const ROADMAP_DATA = [
    { id: 'tenses', title: '1. Tenses (Zamanlar)', status: 'active', desc: 'Şimdiki Durum: Başlangıç' },
    { id: 'modals', title: '2. Modals', status: 'locked', desc: '' },
    { id: 'passive', title: '3. Passive Voice', status: 'locked', desc: '' },
    { id: 'conj', title: '4. Bağlaçlar (Conjunctions)', status: 'locked', desc: '⚠️ Kritik Konu' },
    { id: 'skills', title: '5. Çeviri & Cümle', status: 'locked', desc: '' }
];


// Load questions from external file (questions.js)
const QUIZ_DATA = window.QUIZ_DATA || [];
console.log(`Loaded ${QUIZ_DATA.length} questions from external DB.`);

const TENSE_EXAMPLES = {
    'simple_present': [
        "Water boils at 100 degrees Celsius. (Bilimsel Gerçek)",
        "The train leaves at 9 AM every morning. (Tarife/Program)",
        "He works as a doctor in a big hospital. (Kalıcı Durum)",
        "I usually drink coffee, but today I am drinking tea. (Genel Alışkanlık)",
        "Unless you study hard, you cannot pass the exam. (Koşul Cümlesi)"
    ],
    'present_cont': [
        "Listen! The baby is crying upstairs. (Anlık - Konuşma Anı)",
        "We are meeting with the manager tomorrow. (Planlanmış Gelecek)",
        "The climate is changing rapidly these days. (Değişen Durum)",
        "You are always complaining about the food! (Rahatsız Edici Tekrar - Always)",
        "I am living in London for now, until I find a flat in Paris. (Geçici Durum)"
    ],
    'present_perfect': [
        "I have lost my wallet. I can't find it. (Etkisi Devam Ediyor)",
        "She has worked here for ten years. (Geçmişte Başladı, Hala Devam)",
        "We haven't seen each other since we graduated. (Since Kuralı)",
        "Have you ever been to Japan? (Tecrübe Sorusu)",
        "The government has recently (Son zamanlarda) announced a new policy. (Yeni/Güncel Haber)"
    ],
    'present_perfect_cont': [
        "I have been waiting for you for two hours! (Süreç Vurgusu)",
        "It has been raining all day. The streets are wet. (Eylem Bitti, İzleri Var)",
        "How long have you been learning English? (Süreç Sorusu)",
        "She has been working on this project since January.",
        "They have been arguing for hours."
    ],
    'simple_past': [
        "I graduated from university in 2015. (Net Tarih - Bitti)",
        "She went to the cinema yesterday. (Zaman Zarfı: Yesterday)",
        "We lived in that house when I was a child. (Eski Alışkanlık/Durum)",
        "Did you call him last night?",
        "Columbus discovered America in 1492."
    ],
    'past_cont': [
        "I was studying when the electricity went off. (Kesilen Eylem)",
        "At 8 PM last night, we were having dinner. (Geçmişte Belirli An)",
        "While (İken) she was sleeping, I was cleaning the house. (O uyuyorken ben temizlik yapıyordum)",
        "He was constantly (Sürekli) talking during the movie. (Rahatsız edici tekrar)",
        "I wasn't listening to you, sorry."
    ],
    'past_perfect': [
        "By the time (O ana kadar) I arrived, the train had left. (Sıralama: 1.Tren gitti -> 2.Ben geldim)",
        "She realized that she had forgotten her purse. (Unutma eylemi daha eski olduğu için 'Had Forgotten' - V3)",
        "I had never seen such a beautiful view before. (Geçmişteki o ana kadarki tecrübe)",
        "After he had finished his work, he went out. (Önce iş bitti, sonra çıktı)",
        "They had already (Çoktan) eaten (Eat -> Eaten V3) when we joined them. (Biz geldiğimizde yemek bitmişti)"
    ],
    'past_perfect_cont': [
        "He had been running (Koşmaktaydı) for two hours when he collapsed (Yere yığıldı). (Sebep: Koşması / Sonuç: Yığılması)",
        "It had been snowing (Yağıyordu/Yağmaktaydı) for days before the roads were cleared. (Yollar açılana kadar kar süreci devam etti)",
        "They had been waiting for months for a reply. (Süreç vurgusu)",
        "She was tired because she had been working all night. (Yorgunluğunun sebebi tüm gece çalışıyor olmasıydı)",
        "How long had you been driving when it started to rain?"
    ],
    'future_simple': [
        "I think it will rain tomorrow. (Tahmin)",
        "I promise I will help you with your homework. (Söz/Karar)",
        "The phone is ringing. I'll answer it. (Anlık Karar)",
        "Better days will come.",
        "Will you marry me? (Teklif)"
    ],
    'future_cont': [
        "Don't call me at 9 PM. I will be sleeping then. (Gelecekte Belirli An)",
        "This time next week, we will be flying to Rome.",
        "Will you be using the car tomorrow? (Kibar Rica)",
        "I will be waiting for you at the station.",
        "They will be discussing the budget in the meeting."
    ],
    'future_perfect': [
        "By 2050, scientists will have found a cure for cancer. (O tarihe kadar bitmiş olacak)",
        "I will have finished this report by 5 PM.",
        "They will have been married for 50 years next month.",
        "By the time you get here, I will have left.",
        "Will you have completed the task by Monday?"
    ],
    'future_perfect_cont': [
        "By next year, I will have been working here for 20 years. (Süreç + Gelecek)",
        "By the time he retires, he will have been teaching for 40 years.",
        "She will have been driving for 6 hours by the time she arrives.",
        "How long will you have been studying by exam time?",
        "(Çok nadir kullanılır, sadece süreç vurgular)."
    ]
};

const READING_CONTENT = {
    title: "Shy People: Hidden Strengths",
    text: `
        <p class="mb-2"><strong>Shyness</strong> is often viewed as a disadvantage in our loud, extroverted world. However, recent studies suggest that shy individuals possess unique strengths that are highly valuable.</p>
        <p class="mb-2">Firstly, shy people tend to be excellent <strong>listeners</strong>. Instead of dominating conversations, they observe and process information deeply. This makes them empathetic friends and insightful problem-solvers.</p>
        <p class="mb-2">Secondly, they are often more <strong>cautious</strong> decision-makers. While this might seem like hesitation, it often safeguards them – and their teams – from impulsive risks. In a business context, this "prudence" is a critical asset.</p>
        <p>In conclusion, rather than trying to "cure" shyness, we should appreciate the <em>quiet power</em> it brings to society. As the saying goes: "Still waters run deep."</p>
    `,
    vocab: ["Disadvantage (Dezavantaj)", "Extroverted (Dışa dönük)", "Observe (Gözlemlemek)", "Insightful (Kavrayışlı/Derin)", "Prudence (Temkin/Basiret)"]
};

// -- State Variables --
let currentVocabIndex = 0;
// let currentQuestionIndex = 0; // This is now window.currentQuestionIndex

// Initialize global quiz state variables
window.currentQuestionIndex = 0;
window.isSorted = false;


// -- Functions --

function initCountdown() {
    const updateTimer = () => {
        const now = new Date().getTime();
        const distance = TARGET_DATE - now;

        if (distance < 0) {
            const daysEl = document.getElementById('countdown-days');
            const hoursEl = document.getElementById('countdown-hours');
            if (daysEl) daysEl.innerText = "00";
            if (hoursEl) hoursEl.innerText = "00";
            return;
        }

        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));

        const daysEl = document.getElementById('countdown-days');
        const hoursEl = document.getElementById('countdown-hours');

        if (daysEl) daysEl.innerText = days < 10 ? `0${days}` : days;
        if (hoursEl) hoursEl.innerText = hours < 10 ? `0${hours}` : hours;
    };

    updateTimer();
    setInterval(updateTimer, 60000); // Update every minute
}

function renderQuests() {
    const list = document.getElementById('quest-list');
    if (!list) return;
    list.innerHTML = '';

    DAILY_QUESTS.forEach(quest => {
        const item = document.createElement('div');
        item.className = `p-4 rounded-xl border transition-all flex items-center gap-4 group ${quest.completed ? 'bg-emerald-500/10 border-emerald-500/30' : 'bg-gray-800/40 border-gray-700 hover:border-blue-500/50 hover:bg-gray-800/60'}`;

        // Checkbox area (Toggle Completion)
        const checkbox = document.createElement('div');
        checkbox.className = `w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors cursor-pointer ${quest.completed ? 'bg-emerald-500 border-emerald-500' : 'border-gray-500 group-hover:border-blue-400'}`;
        checkbox.innerHTML = quest.completed ? '<svg class="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg>' : '';
        checkbox.onclick = (e) => {
            e.stopPropagation();
            toggleQuest(quest.id);
        };

        // Text Content
        const textSpan = document.createElement('span');
        textSpan.className = `flex-1 ${quest.completed ? 'text-gray-400 line-through' : 'text-gray-200'}`;
        textSpan.innerText = quest.text;

        // "Open" Action for Reading
        if (quest.type === 'reading') {
            textSpan.className += " cursor-pointer hover:text-blue-400 underline decoration-dotted underline-offset-4";
            textSpan.onclick = () => openReadingModal();
            const icon = document.createElement('span');
            icon.innerHTML = '📖';
            icon.className = "text-xl cursor-pointer hover:scale-110 transition-transform";
            icon.onclick = () => openReadingModal();
            item.appendChild(icon);
        }

        item.prepend(checkbox);
        item.appendChild(textSpan);
        list.appendChild(item);
    });
}

function toggleQuest(id) {
    const quest = DAILY_QUESTS.find(q => q.id === id);
    if (quest) {
        quest.completed = !quest.completed;
        renderQuests();
    }
}

function loadDailyVocab() {
    const container = document.querySelector('.glass-panel.relative');
    if (!container) return;

    updateVocabCard();

    // Re-bind button (simple way)
    const btn = container.querySelector('button');
    if (btn) {
        btn.onclick = () => {
            currentVocabIndex = (currentVocabIndex + 1) % VOCAB_DATABASE.length;
            updateVocabCard();
        };
    }
}

function updateVocabCard() {
    const wordObj = VOCAB_DATABASE[currentVocabIndex];
    const container = document.querySelector('.glass-panel.relative');
    if (!container) return;

    container.querySelector('h3').innerText = wordObj.word;
    container.querySelector('p.italic').innerText = wordObj.type;
    container.querySelectorAll('p')[1].innerText = wordObj.meaning;
    container.querySelector('.text-xs').innerText = `"${wordObj.example}"`;
}

function renderRoadmap() {
    const container = document.getElementById('roadmap-container');
    if (!container) return;

    container.innerHTML = '';
    const progress = getUserProgress();

    // Tenses is always index 0. Unlock logic pushes 'modals' etc.
    // We map Roadmap items and check if their ID is in unlocked_stages

    ROADMAP_DATA.forEach((item, index) => {
        let status = 'locked';
        let isUnlocked = progress.unlocked_stages.includes(item.id);

        // Special case: If previous is finished? User logic simple: "80 correct -> next opens".
        // We will trust 'unlocked_stages' array.
        if (isUnlocked) {
            status = 'active';
            // If the NEXT one is ALSO unlocked, maybe mark this one as 'completed' (Clean Visuals)
            // But for now, let's keep it simple as "Active" or "Locked".
            // Actually, if I have passed Tenses (Modals unlocked), Tenses should probably strictly look "Done" or just "Open".
            // Let's stick to 'active' for now to show it's accessible.
        }

        const div = document.createElement('div');
        let colorClass = 'bg-gray-800/50 border-gray-700 text-gray-500 opacity-60';
        let icon = '🔒';

        if (status === 'active') {
            colorClass = 'bg-blue-900/30 border-blue-500 text-blue-100 ring-1 ring-blue-500 shadow-lg shadow-blue-500/20 opacity-100 cursor-pointer hover:bg-blue-900/50';
            icon = '📍';

            // If subsequent stage is open, mark this as "Passed/Done" visually?
            // e.g. if 'modals' is unlocked, then 'tenses' is effectively 'completed'.
            // Simple check:
            const nextItem = ROADMAP_DATA[index + 1];
            if (nextItem && progress.unlocked_stages.includes(nextItem.id)) {
                colorClass = 'bg-emerald-900/30 border-emerald-500 text-emerald-400 opacity-100';
                icon = '✅';
                status = 'completed';
            }
        }

        div.className = `p-3 rounded-lg border flex flex-col gap-1 ${colorClass} transition-all relative`;

        // Click event for active/completed items
        if (status !== 'locked') {
            div.onclick = () => loadTopic(item.id);
        }

        // Locked Overlay logic not needed if we handle opacity/icon

        // Progress Info (Only for Tenses currently tracked)
        let proressInfo = '';
        if (item.id === 'tenses') {
            const tensesCorrect = progress.tenses_correct || 0;
            proressInfo = `<div class="text-[10px] text-blue-300 mt-1">Doğru: ${tensesCorrect} / 80 (Baraj)</div>`;
        }

        div.innerHTML = `
            <div class="text-xs font-bold uppercase tracking-wider opacity-70">
                ${status === 'locked' ? 'KİLİTLİ' : (status === 'completed' ? 'TAMAMLANDI' : 'ŞU AN')}
            </div>
            <div class="font-semibold text-sm truncate">${icon} ${item.title}</div>
            ${item.desc ? `<div class="text-xs mt-1 text-yellow-500/80">${item.desc}</div>` : ''}
            ${proressInfo}
        `;
        container.appendChild(div);
    });
}

function loadTopic(topicId) {
    // Basic router logic
    if (topicId === 'tenses') {
        // Already loaded usually, but reload if needed
        window.currentQuestionIndex = 0;
        // Optionally shuffle or filter
        renderQuiz();
        alert("TENSES (Zamanlar) konusu yüklendi.");
    } else if (topicId === 'modals') {
        alert("🚧 Modals modülü hazırlanıyor... \n(Tenses barajını geçtiyseniz burası açılır).");
        // Future: Load MODALS_DATA
    } else {
        alert("Bu konu henüz aktif değil.");
    }
}

function openReadingModal() {
    const modal = document.createElement('div');
    modal.id = 'reading-modal';
    modal.className = "fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4 backdrop-blur-sm animate-fade-in";
    modal.onclick = (e) => { if (e.target === modal) modal.remove(); };

    modal.innerHTML = `
        <div class="bg-gray-900 border border-gray-700 rounded-xl w-full max-w-2xl max-h-[80vh] overflow-y-auto relative shadow-2xl">
            <div class="sticky top-0 bg-gray-900/95 backdrop-blur border-b border-gray-700 p-4 flex justify-between items-center z-10">
                <h3 class="text-xl font-bold text-emerald-400">📚 ${READING_CONTENT.title}</h3>
                <button onclick="document.getElementById('reading-modal').remove()" class="text-gray-500 hover:text-white text-xl">✕</button>
            </div>
            
            <div class="p-6 space-y-6">
                <div class="text-lg text-gray-300 leading-relaxed font-serif">
                    ${READING_CONTENT.text}
                </div>
                
                <div class="bg-blue-900/20 border border-blue-500/30 rounded-lg p-4">
                    <strong class="text-blue-400 block mb-2 text-sm uppercase tracking-wider">Kritik Kelimeler</strong>
                    <div class="flex flex-wrap gap-2">
                        ${READING_CONTENT.vocab.map(v => `<span class="bg-blue-900/40 text-blue-200 px-2 py-1 rounded text-sm border border-blue-500/20">${v}</span>`).join('')}
                    </div>
                </div>

                <div class="text-center">
                    <button onclick="completeReadingTask(); document.getElementById('reading-modal').remove()" class="bg-emerald-600 hover:bg-emerald-500 text-white px-8 py-3 rounded-lg font-bold transition-all shadow-lg hover:shadow-emerald-500/20">
                        Okudum & Anladım ✅
                    </button>
                </div>
            </div>
        </div>
    `;
    document.body.appendChild(modal);
}

function completeReadingTask() {
    const q = DAILY_QUESTS.find(x => x.type === 'reading');
    if (q && !q.completed) {
        toggleQuest(q.id);
    }
}

// -- Lecture System --
function renderLecture() {
    const container = document.getElementById('lecture-content');
    if (!container) return;

    // Helper to generate clickable grid items
    const createGridItem = (title, subtitle, key, colorClass) => `
        <div onclick="openExamplesModal('${key}')" class="cursor-pointer hover:scale-105 transition-transform bg-gray-900/50 border border-gray-700 hover:border-${colorClass}-400 rounded p-2 text-xs relative group">
            <div class="absolute top-1 right-1 text-gray-600 group-hover:text-${colorClass}-400">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
            </div>
            <strong class="text-${colorClass}-400 block border-b border-gray-700 pb-1 mb-1 truncate pr-4">${title}</strong>
            <div class="text-gray-400 font-mono text-[10px]">${subtitle}</div>
        </div>
    `;

    container.innerHTML = `
        <div class="mb-6">
            <h3 class="text-lg font-bold text-indigo-400 mb-2">🗺️ 12 Tense Büyük Haritası (Kütüphane)</h3>
            <p class="text-sm text-gray-400 mb-4">Herhangi bir tense'e <strong>TIKLAYARAK</strong> o tense ile ilgili 5 kritik örneği görebilirsin. 👆</p>
            
            <div class="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                <!-- PRESENT GROUP -->
                <div class="space-y-2">
                    <div class="text-center text-xs font-bold text-emerald-500 uppercase tracking-widest mb-1">PRESENT</div>
                    ${createGridItem('1. Simple Present', 'Genelleme', 'simple_present', 'emerald')}
                    ${createGridItem('2. Present Cont', 'Şimdiki', 'present_cont', 'emerald')}
                    ${createGridItem('3. Present Perfect', 'Have V3 🏆', 'present_perfect', 'emerald')}
                    ${createGridItem('4. Pres. Perf. Cont', 'Hala sürüyor...', 'present_perfect_cont', 'emerald')}
                </div>
                <!-- PAST GROUP -->
                <div class="space-y-2">
                    <div class="text-center text-xs font-bold text-blue-500 uppercase tracking-widest mb-1">PAST</div>
                    ${createGridItem('5. Simple Past', 'Geçmiş Bitti (V2) 🏆', 'simple_past', 'blue')}
                    ${createGridItem('6. Past Cont', 'O sırada...', 'past_cont', 'blue')}
                    ${createGridItem('7. Past Perfect', 'Mış\'tı (Had V3) 🏆', 'past_perfect', 'blue')}
                    ${createGridItem('8. Past Perf. Cont', 'Yapmaktaydı...', 'past_perfect_cont', 'blue')}
                </div>
                <!-- FUTURE GROUP -->
                <div class="space-y-2">
                    <div class="text-center text-xs font-bold text-indigo-500 uppercase tracking-widest mb-1">FUTURE</div>
                    ${createGridItem('9. Simple Future', 'Will / Going to', 'future_simple', 'indigo')}
                    ${createGridItem('10. Future Cont', 'Yapıyor olacak', 'future_cont', 'indigo')}
                    ${createGridItem('11. Future Perfect', 'Yapmış olacak', 'future_perfect', 'indigo')}
                    ${createGridItem('12. Fut. Perf. Cont', 'Yapıyor olmuş olacak', 'future_perfect_cont', 'indigo')}
                </div>
            </div>
        </div>

        <div class="mb-6">
            <h3 class="text-lg font-bold text-yellow-400 mb-2">🧠 Derinlemesine Analiz & Örnekler (Deep Dive)</h3>
            <p class="text-sm text-gray-400">Haritada gezindiysen, şimdi sınavın en sevdiği ikiliye bakalım.</p>
        </div>

        <!-- 1. The Main Conflict: Have V3 vs V2 -->
        <div class="mb-6 border border-yellow-500/30 rounded-xl overflow-hidden bg-yellow-500/5">
            <div class="bg-yellow-900/40 p-3 text-yellow-200 font-bold text-sm flex items-center gap-2">
                <span>⚔️ BÜYÜK DÜELLO: Present Perfect vs Simple Past</span>
            </div>
            <div class="p-4 space-y-4 text-xs">
                <div class="grid grid-cols-2 gap-4">
                    <div class="bg-gray-900/50 p-3 rounded border border-gray-700">
                        <strong class="text-white block mb-1">PRESENT PERFECT (Have V3)</strong>
                        <p class="text-emerald-400 mb-2 font-mono">"Zaman belirsiz / Devam ediyor"</p>
                        <ul class="list-none space-y-2 text-gray-400">
                            <li>➤ <em>"I <strong>have lost</strong> my key."</em> <br><span class="text-[10px] text-gray-500">(Zaman yok. Anahtar hala kayıp.)</span></li>
                            <li>➤ <em>"I <strong>have lived</strong> here since 2010."</em> <br><span class="text-[10px] text-gray-500">(2010'dan beri, hala yaşıyorum.)</span></li>
                        </ul>
                    </div>
                    <div class="bg-gray-900/50 p-3 rounded border border-gray-700">
                        <strong class="text-white block mb-1">SIMPLE PAST (V2)</strong>
                        <p class="text-red-400 mb-2 font-mono">"Zaman NET / Olay BİTTİ"</p>
                        <ul class="list-none space-y-2 text-gray-400">
                            <li>➤ <em>"I <strong>lost</strong> my key <strong>yesterday</strong>."</em> <br><span class="text-[10px] text-gray-500">(Dün oldu bitti. Şu an bulmuş olabilirim.)</span></li>
                            <li>➤ <em>"I <strong>lived</strong> here <strong>in 2010</strong>."</em> <br><span class="text-[10px] text-gray-500">(2010'da yaşadım ve taşındım. Bitti.)</span></li>
                        </ul>
                    </div>
                </div>
                <div class="text-center text-yellow-500 font-mono bg-black/20 p-2 rounded border border-yellow-500/20">
                    ⚠️ KRİTİK: Cümlede "AGO", "LAST", "IN 1990" görürsen V2 yapıştır. "SINCE", "RECENTLY" görürsen Have V3 yapıştır.
                </div>
            </div>
        </div>

        <!-- 2. The Timeline Master: Past Perfect -->
        <div class="mb-6 bg-indigo-900/10 border border-indigo-500/20 rounded-xl p-4">
            <strong class="text-indigo-300 block text-sm mb-2">🕰️ Geçmişin de Geçmişi: PAST PERFECT (Had V3)</strong>
            <p class="text-xs text-gray-400 mb-3">Tek başına kullanılmaz! Yanında mutlaka "Daha yakın bir geçmiş" (V2) olmalı.</p>

            <div class="space-y-3 bg-gray-900/40 p-3 rounded">
                <div class="flex items-center gap-2 text-xs text-gray-300">
                    <span class="text-indigo-400 font-bold">Örnek 1:</span>
                    <span>"When I <strong>came</strong> home (V2), my mom <strong>had slept</strong> (Had V3)."</span>
                </div>
                <div class="text-[10px] text-gray-500 ml-14">
                    Analiz: Ben geldim (Saat 20:00). Annem uyumuştu (Saat 19:00). Uyuma eylemi daha eski.
                </div>
            </div>

            <div class="mt-3 p-2 bg-indigo-500/10 rounded border border-indigo-500/20 text-center">
                <span class="text-indigo-300 text-xs font-bold">⚡ Şifre: "By the time"</span>
                <p class="text-[10px] text-gray-400 mt-1">"By the time he arrived, the concert had started."</p>
            </div>
        </div>
        
        <!-- Example Modal (Hidden by default) placed inside container to be part of the DOM -->
        <div id="example-modal" class="hidden fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4 backdrop-blur-sm" onclick="closeExamplesModal()">
            <div class="bg-gray-900 border border-gray-700 rounded-xl w-full max-w-lg p-6 relative shadow-2xl" onclick="event.stopPropagation()">
                <button onclick="closeExamplesModal()" class="absolute top-4 right-4 text-gray-500 hover:text-white">✕</button>
                <h3 id="modal-title" class="text-xl font-bold text-white mb-4 border-b border-gray-700 pb-2">Örnekler</h3>
                <ul id="modal-list" class="space-y-3 text-sm text-gray-300">
                    <!-- Dynamic Content -->
                </ul>
            </div>
        </div>
    `;
}

// Global modal functions
function openExamplesModal(tenseKey) {
    const modal = document.getElementById('example-modal');
    const titleEl = document.getElementById('modal-title');
    const listEl = document.getElementById('modal-list');

    if (!modal || !TENSE_EXAMPLES[tenseKey]) return;

    // Set Title
    titleEl.innerText = tenseKey.replace(/_/g, ' ').toUpperCase() + " ÖRNEKLERİ";
    titleEl.className = "text-xl font-bold text-white mb-4 border-b border-gray-700 pb-2";

    // Set Content
    listEl.innerHTML = TENSE_EXAMPLES[tenseKey].map(ex => `
        <li class="flex gap-3">
            <span class="text-yellow-500 font-bold">➤</span>
            <span>${ex.replace(/\((.*?)\)/, '<br><span class="text-xs text-gray-500 italic">$1</span>')}</span>
        </li>
    `).join('');

    modal.classList.remove('hidden');
}

function closeExamplesModal() {
    const modal = document.getElementById('example-modal');
    if (modal) modal.classList.add('hidden');
}

function renderQuiz() {
    // 1. Sort by difficulty for 'Study Mode'
    // TENSE_QUESTIONS_DB.sort((a, b) => a.difficulty - b.difficulty); 
    // Actually, let's keep the user in a mix or sorted? User asked for "Kolaydan zora" (Easy to Hard).
    // So we MUST sort.

    // We sort the global bag to ensure order
    if (!window.isSorted) {
        QUIZ_DATA.sort((a, b) => a.difficulty - b.difficulty);
        window.currentQuestionIndex = 0;
        window.isSorted = true;
    }

    const q = QUIZ_DATA[window.currentQuestionIndex];
    if (!q) {
        // End of list
        const container = document.getElementById('quiz-container');
        container.innerHTML = `
            <div class="text-center p-10">
                <div class="text-6xl mb-4">🏆</div>
                <h2 class="text-2xl font-bold text-emerald-400">Tebrikler Şampiyon!</h2>
                <p class="text-gray-400 mt-2">100 soruluk etabı tamamladın.</p>
                <button onclick="location.reload()" class="mt-6 px-6 py-2 bg-blue-600 rounded hover:bg-blue-500">Başa Dön</button>
            </div>
        `;
        return;
    }

    const qText = document.getElementById('question-text');
    if (qText) qText.innerHTML = `<span class="text-yellow-500 font-bold tracking-widest text-xs block mb-2">⚡ SORU ${window.currentQuestionIndex + 1} / ${QUIZ_DATA.length} | SEVİYE ${q.difficulty || '?'}</span>${q.question}`;

    const qStatus = document.getElementById('quiz-status');
    if (qStatus) qStatus.innerText = `Soru ${window.currentQuestionIndex + 1} / ${QUIZ_DATA.length}`;

    const container = document.getElementById('options-container');
    if (!container) return;

    container.innerHTML = '';

    // Clear previous explanation
    const oldExp = document.getElementById('explanation-box');
    if (oldExp) oldExp.remove();

    q.options.forEach((opt, index) => {
        const btn = document.createElement('button');
        btn.className = "w-full text-left p-4 rounded-lg border border-gray-600 hover:border-blue-500 hover:bg-gray-700/50 transition-all text-gray-300";
        btn.innerText = opt;
        btn.onclick = () => checkAnswer(index, q.correct, btn);
        container.appendChild(btn);
    });

    // Handle Prev Button Visibility
    const prevBtn = document.getElementById('prev-btn');
    if (prevBtn) {
        if (window.currentQuestionIndex > 0) {
            prevBtn.classList.remove('hidden');
        } else {
            prevBtn.classList.add('hidden');
        }
    }
}

// -- UNLOCKING LOGIC --
// Storage Key: 'yds_user_progress' -> { tenses_correct: 0, unlocked_stages: ['tenses'] }
const PROGRESS_KEY = 'yds_user_progress';

function getUserProgress() {
    return JSON.parse(localStorage.getItem(PROGRESS_KEY)) || {
        tenses_correct: 0,
        unlocked_stages: ['tenses']
    };
}

function saveUserProgress(progress) {
    localStorage.setItem(PROGRESS_KEY, JSON.stringify(progress));
}

function checkAnswer(selectedOptionIndex, correctOptionIndex, buttonElement) {
    const optionsContainer = document.getElementById('options-container');
    const buttons = optionsContainer.getElementsByTagName('button');

    // Disable all buttons to prevent multiple clicks
    for (let btn of buttons) {
        btn.disabled = true;
        if (btn === buttonElement) {
            // Apply styles based on correctness
            if (selectedOptionIndex === correctOptionIndex) {
                btn.className = "w-full text-left p-4 rounded-lg border border-emerald-500 bg-emerald-500/20 text-white transition-all shadow-[0_0_15px_rgba(16,185,129,0.4)]";

                // --- PROGRESS TRACKING ---
                const progress = getUserProgress();
                // Check if this specific question index was already answered correctly? 
                // For "Simulated Infinite Drill", we just count CORRECT HITS in the current session/topic.
                // User Rule: "bu 100 sorunun 80 ini doğru cevaplanmadıkca"
                progress.tenses_correct = (progress.tenses_correct || 0) + 1;
                saveUserProgress(progress);

                // Check unlocking
                if (progress.tenses_correct >= 80 && !progress.unlocked_stages.includes('modals')) {
                    progress.unlocked_stages.push('modals');
                    saveUserProgress(progress);
                    alert("🎉 TEBRİKLER! \n\nTENSES konusunda 80 doğru barajını geçtin! \nModals konusu açıldı.");
                    renderRoadmap(); // Refresh roadmap UI
                }

                // --- VOCABULARY EXTRACTION TRIGGER ---
                extractAndSaveVocab(QUIZ_DATA[window.currentQuestionIndex].explanation);

            } else {
                btn.className = "w-full text-left p-4 rounded-lg border border-red-500 bg-red-500/20 text-white transition-all";
                // Highlight correct answer
                buttons[correctOptionIndex].className = "w-full text-left p-4 rounded-lg border border-emerald-500 bg-emerald-500/20 text-white transition-all shadow-[0_0_15px_rgba(16,185,129,0.4)]";

                // Even if wrong, show vocab? Or only if correct? 
                // User said "cıktıkca" (as they appear). When explanation is shown, words are seen.
                // Let's add it regardless of Right/Wrong because learning happens on correction too.
                extractAndSaveVocab(QUIZ_DATA[window.currentQuestionIndex].explanation);
            }
        }
    }


    // -- ANALYTICAL FEEDBACK SYSTEM --
    const q = QUIZ_DATA[window.currentQuestionIndex];
    const expDiv = document.createElement('div');
    expDiv.id = 'explanation-box';
    expDiv.className = "mt-4 p-4 rounded-lg border border-yellow-500/30 bg-yellow-500/10 text-gray-300 text-sm animate-fade-in";
    // Generate HTML for the explanation
    expDiv.innerHTML = `<strong class='text-yellow-400 block mb-1'>🔍 Stratejik Analiz:</strong> ${q.explanation}`;

    // Insert after options
    optionsContainer.parentNode.insertBefore(expDiv, optionsContainer.nextSibling);
}

// --- NAVIGATION & VOCABULARY LOGIC ---

function prevQuestion() {
    if (window.currentQuestionIndex > 0) {
        window.currentQuestionIndex--;
        renderQuiz();
    }
}

function extractAndSaveVocab(explanationHtml) {
    const tempDiv = document.createElement("div");
    tempDiv.innerHTML = explanationHtml;
    const cleanText = tempDiv.innerText || tempDiv.textContent;

    // Look for "KELİME:"
    const parts = cleanText.split('KELİME:');
    if (parts.length > 1) {
        const vocabPart = parts[1]; // Get everything after "KELİME:"
        if (vocabPart) {
            const entry = vocabPart.trim();
            const vocabDB = JSON.parse(localStorage.getItem('yds_vocab_bank')) || [];

            if (!vocabDB.some(v => v.raw === entry)) {
                let [word, meaning] = entry.split(':');
                if (!meaning) {
                    word = entry;
                    meaning = '';
                }

                vocabDB.push({
                    word: word ? word.trim() : '',
                    meaning: meaning ? meaning.trim() : '',
                    raw: entry,
                    date: new Date().toISOString()
                });
                localStorage.setItem('yds_vocab_bank', JSON.stringify(vocabDB));
                renderVocabTable();
            }
        }
    }
}


function renderVocabTable() {
    const vocabDB = JSON.parse(localStorage.getItem('yds_vocab_bank')) || [];
    const tbody = document.getElementById('vocab-table-body');
    if (!tbody) return;

    if (vocabDB.length === 0) {
        tbody.innerHTML = '<tr><td class="p-4 text-center text-gray-500 italic" colspan="2">Henüz kelime eklenmedi. Soru çözdükçe burası dolacak...</td></tr>';
        return;
    }

    // Show last 10 or all? User said "tabloya eklesek". Let's show all, maybe scrollable DIV handled in HTML.
    // Reverse order to show newest first
    const rows = [...vocabDB].reverse().map(v => `
        <tr class="hover:bg-gray-800/30 transition-colors">
            <td class="p-4 font-bold text-emerald-400 font-mono">${v.word}</td>
            <td class="p-4 text-gray-300">${v.meaning || v.raw}</td>
        </tr>
    `).join('');

    tbody.innerHTML = rows;
}

// Initial Render
// Initial Render
document.addEventListener('DOMContentLoaded', () => {
    // Basic checks
    if (typeof QUIZ_DATA === 'undefined') {
        console.error("QUIZ_DATA not loaded!");
        document.getElementById('question-text').innerText = "Hata: Sorular yüklenemedi (questions.js eksik).";
        return;
    }
    console.log(`[log] Loaded ${QUIZ_DATA.length} questions from external DB.`);

    renderLecture(); // Load the Tense Map
    renderRoadmap(); // Load the Curriculum
    renderQuiz();    // Start the Quiz
    renderVocabTable(); // Check for existing vocab
});

// If user clicked wrong, highlight the correct one explicitly


function nextQuestion() {
    if (window.currentQuestionIndex < QUIZ_DATA.length - 1) {
        window.currentQuestionIndex++;
        renderQuiz();
    } else {
        showQuizSummary();
    }
}

function showQuizSummary() {
    const container = document.getElementById('quiz-container');
    if (!container) return;

    // Get learned vocab from local storage (or filter from this session if we tracked it)
    // Showing last 10 entries from global bank as a summary
    const vocabDB = JSON.parse(localStorage.getItem('yds_vocab_bank')) || [];
    // Just map the last 10 items reversed
    const recentVocab = vocabDB.slice(-10).reverse();

    let vocabListHtml = recentVocab.map(v => `
        <div class="flex justify-between items-center border-b border-gray-700/50 pb-2 last:border-0">
            <span class="text-emerald-400 font-bold text-sm">${v.word}</span>
            <span class="text-gray-400 text-xs truncate max-w-[150px] text-right">${v.meaning}</span>
        </div>
    `).join('');

    if (recentVocab.length === 0) vocabListHtml = '<div class="text-center text-gray-500 italic text-sm">Henüz kelime eklenmedi.</div>';

    container.innerHTML = `
        <div class="bg-gray-800/80 p-8 rounded-2xl border border-gray-700 text-center animate-fade-in shadow-2xl relative overflow-hidden">
            <div class="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 via-emerald-500 to-purple-500"></div>
            
            <div class="text-6xl mb-4 animate-bounce">🏆</div>
            <h2 class="text-3xl font-bold text-white mb-2">Quiz Tamamlandı!</h2>
            <p class="text-gray-400 mb-6">Harika bir iş çıkardın. İşte çantana eklediğin son kelimeler:</p>

            <div class="bg-gray-900/50 p-6 rounded-xl border border-gray-700 text-left mb-8 max-h-[300px] overflow-y-auto custom-scrollbar">
                <h4 class="text-xs font-bold text-gray-500 uppercase tracking-widest mb-4 sticky top-0 bg-gray-900/90 py-2 backdrop-blur">📝 Son Eklenen Kelimeler</h4>
                <div class="space-y-3">
                    ${vocabListHtml}
                </div>
            </div>

            <div class="flex flex-col md:flex-row gap-4 justify-center">
                <button onclick="location.reload()" class="px-6 py-3 bg-gray-700 hover:bg-gray-600 text-white rounded-lg font-medium transition-all flex items-center justify-center gap-2">
                    🔄 Tekrar Çöz
                </button>
                <button onclick="document.getElementById('roadmap-container').scrollIntoView({behavior: 'smooth'})" class="px-6 py-3 bg-blue-600 hover:bg-blue-500 text-white rounded-lg font-bold shadow-lg shadow-blue-500/20 transition-all flex items-center justify-center gap-2">
                    🗺️ Haritaya Dön
                </button>
            </div>
        </div>
    `;
}

function loadNotes() {
    // Placeholder - removed lecture to focus on Questions as requested
    // Lecture section visibility is now controlled by HTML structure
    // const lectureContainer = document.querySelector('section.bg-gradient-to-br');
    // if (lectureContainer) {
    //    lectureContainer.style.display = 'block'; 
    // }

    // Also hide 'Daily Vocab' as requested "Kelime kartına gerek yok"
    const vocabCard = document.querySelector('.glass-panel.relative.group');
    if (vocabCard) {
        vocabCard.innerHTML = `
            <div class="text-center p-8">
                <div class="text-4xl mb-4">🌪️</div>
                <h3 class="text-xl font-bold text-gray-300">Sonsuz Soru Modu</h3>
                <p class="text-sm text-gray-500 mt-2">Kartlar gizlendi. Sadece soru çöz!</p>
            </div>
        `;
    }
}



// -- Initialization --
// Initial Render handled by the DOMContentLoaded block at line 714.
// Removing duplicate listener.
