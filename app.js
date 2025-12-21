// --- VOCABULARY TRAINER APP --- //

// Auto-launch Vocabulary Trainer
window.addEventListener('load', () => {
    renderVocabularyTrainer();
});

// Main Render Function
function renderVocabularyTrainer() {
    const container = document.getElementById('quiz-container');

    // --- TAB NAVIGATION SYSTEM ---
    if (typeof window.currentTab === 'undefined') window.currentTab = 'VOCAB';

    // Render Tabs
    const tabNav = document.createElement('div');
    tabNav.className = "flex justify-center gap-4 mb-6";
    tabNav.innerHTML = `
        <button onclick="switchTab('VOCAB')" class="px-6 py-2 rounded-full font-bold transition-all ${window.currentTab === 'VOCAB' ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-500/30' : 'bg-gray-800 text-gray-400 hover:bg-gray-700'}">
            📚 Kelime Avcısı
        </button>
        <button onclick="switchTab('SENTENCE')" class="px-6 py-2 rounded-full font-bold transition-all ${window.currentTab === 'SENTENCE' ? 'bg-indigo-500 text-white shadow-lg shadow-indigo-500/30' : 'bg-gray-800 text-gray-400 hover:bg-gray-700'}">
            🧪 Cümle Laboratuvarı
        </button>
    `;

    // Clear and Append Tabs + Content Container
    const contentWrapper = document.getElementById('app-content-wrapper') || document.createElement('div');
    contentWrapper.id = 'app-content-wrapper';

    // Reset container only if not already structured
    if (!document.getElementById('app-content-wrapper')) {
        container.innerHTML = '';
        container.appendChild(tabNav);
        container.appendChild(contentWrapper);
    } else {
        // Just update tabs visual state
        container.firstElementChild.innerHTML = tabNav.innerHTML;
    }

    // --- ROUTING ---
    if (window.currentTab === 'SENTENCE') {
        renderSentenceLab(contentWrapper);
        return;
    }

    // --- VOCABULARY TRAINER LOGIC (Existing) ---
    // Target contentWrapper instead of container for Vocab
    const renderContainer = contentWrapper;

    const blacklist = ['english', 'yds', 'question', 'questions', 'answer', 'answers', 'page', 'choose', 'correct', 'following', 'passage', 'bir', 'soru', 'cevap', 'veya', 'testlerin', 'option', 'sentence', 'according', 'dialogue', 'iii', 'iv', 'v'];

    const vocabList = (window.YDS_VOCABULARY || []).filter(item =>
        item.word.length > 3 &&
        !blacklist.includes(item.word.toLowerCase()) &&
        !item.context.includes("A) B) C)")
    ).slice(0, 1000);

    if (vocabList.length === 0) {
        renderContainer.innerHTML = `<div class="p-8 text-center text-red-400 bg-gray-800 rounded-xl">Kelime verisi bulunamadı. Lütfen vocabulary_database.js dosyasını kontrol edin.</div>`;
        return;
    }


    // State management
    if (typeof window.appState === 'undefined') window.appState = 'ENCODE';

    // Auto-Repair State if invalid
    if (typeof window.learnedWords === 'undefined') {
        const savedLearned = localStorage.getItem('yds_learned_words');
        let parsedLearned = savedLearned ? JSON.parse(savedLearned) : [];

        // CRITICAL FIX: Sanitize learned words against current database
        // Remove words that no longer exist in the DB (prevents "Ghost Review Questions")
        const validWordSet = new Set(vocabList.map(v => v.word));
        const sanitizedLearned = parsedLearned.filter(w => validWordSet.has(w));

        if (sanitizedLearned.length !== parsedLearned.length) {
            console.log("Sanitized learnedWords: Removed", parsedLearned.length - sanitizedLearned.length, "orphaned words.");
            localStorage.setItem('yds_learned_words', JSON.stringify(sanitizedLearned));
        }

        window.learnedWords = sanitizedLearned;
    }

    // --- SHUFFLED ORDER LOGIC (Fixing "Alphabetical" Complaint) ---
    // Instead of picking random each time, we create a randomized playlist once.
    let shuffledIndices = JSON.parse(localStorage.getItem('yds_shuffled_indices') || '[]');

    // If indices are missing or size mismatch (due to new words), regenerate shuffle
    if (shuffledIndices.length !== vocabList.length) {
        console.log("Regenerating Shuffled Playlist...");
        shuffledIndices = Array.from({ length: vocabList.length }, (_, i) => i);
        // Fisher-Yates Shuffle
        for (let i = shuffledIndices.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [shuffledIndices[i], shuffledIndices[j]] = [shuffledIndices[j], shuffledIndices[i]];
        }
        localStorage.setItem('yds_shuffled_indices', JSON.stringify(shuffledIndices));
        // Reset index too to be safe
        window.currentVocabIndex = 0;
        localStorage.setItem('yds_vocab_index', 0);
    }

    // Load Current Index in Playlist
    if (typeof window.currentVocabIndex === 'undefined') {
        const savedIndex = localStorage.getItem('yds_vocab_index');
        window.currentVocabIndex = savedIndex ? parseInt(savedIndex) : 0;
    }

    // Ensure Loop / Completion
    if (window.currentVocabIndex >= shuffledIndices.length) {
        container.innerHTML = `<div class="p-10 text-center text-emerald-400 text-3xl font-bold">🎉 TEBRİKLER! <br> Tüm kelimeleri bitirdin! <br> <button class="mt-4 px-6 py-2 bg-gray-700 rounded text-base" onclick="localStorage.clear(); location.reload();">Başa Dön</button></div>`;
        return;
    }

    const realIndex = shuffledIndices[window.currentVocabIndex];
    const item = vocabList[realIndex];

    // If word is already learned (from prev session?), ideally we skip it?
    // But for "Playlist" logic, we just show it. Or we can auto-skip.
    // Let's Auto-Skip learned words to keep momentum
    if (window.learnedWords.includes(item.word)) {
        window.currentVocabIndex++;
        localStorage.setItem('yds_vocab_index', window.currentVocabIndex);
        renderVocabularyTrainer(); // Recurse
        return;
    }

    // Track active word for consistency across re-renders
    window.activeWord = item;

    const progressText = `${window.currentVocabIndex + 1} / ${vocabList.length}`;

    // --- STAGE 1: ENCODE (Kodlama & Çalışma) ---
    if (window.appState === 'ENCODE') {
        renderContainer.innerHTML = `
            <div class="max-w-3xl mx-auto bg-purple-900/40 rounded-3xl p-8 border border-purple-500/30 shadow-2xl backdrop-blur-xl animate-fade-in relative overflow-hidden">
                <div class="absolute top-0 left-0 w-2 h-full bg-purple-500"></div>
                


                <div class="text-center mb-8">
                    <h2 class="text-6xl font-black text-white mb-2 tracking-tight">${item.word}</h2>
                    <div class="text-3xl text-purple-300 font-serif italic mb-6">${item.translation || '...'}</div>
                    
                    <!-- Synonym is HIDDEN in Step 1 for Discovery Mode -->

                    <div class="bg-purple-800/20 p-6 rounded-xl border border-purple-500/20 inline-block max-w-lg">
                        <span class="text-4xl block mb-2">💡</span>
                        <p class="text-xl text-purple-100 font-medium font-handwriting">"${item.mnemonic || 'Kodlama bulunamadı.'}"</p>
                    </div>
                </div>

                <button onclick="window.appState='WRITE'; renderVocabularyTrainer();" class="w-full py-4 bg-purple-600 hover:bg-purple-500 text-white font-bold rounded-xl transition-all shadow-lg flex items-center justify-center gap-2 text-lg">
                    <span>Hafızaya Attım, Sor Gelsin</span>
                    <span>✍️</span>
                </button>
            </div>
        `;
        return;
    }

    // --- STAGE 2: SYNONYM QUIZ (Eş Anlamlıyı Seç) ---
    if (window.appState === 'WRITE') {
        const synonymCorrect = item.synonym;

        // Fallback: If no synonym, use classic "Write" mode
        if (!synonymCorrect) {
            setTimeout(() => document.getElementById('type-input')?.focus(), 100);
            renderContainer.innerHTML = `
                <div class="max-w-3xl mx-auto bg-blue-900/40 rounded-3xl p-8 border border-blue-500/30 shadow-2xl backdrop-blur-xl animate-fade-in relative overflow-hidden">
                    <div class="absolute top-0 left-0 w-2 h-full bg-blue-500"></div>
                    <div class="flex justify-between items-start mb-8">
                        <span class="bg-blue-900/80 text-blue-200 px-3 py-1 rounded-lg text-xs font-bold tracking-wider uppercase">✍️ Yazı Egzersizi (2/3)</span>
                    </div>
                    <div class="text-center mb-10">
                        <p class="text-gray-400 mb-2">Bu kelimenin İngilizcesini yaz:</p>
                        <div class="text-3xl text-white font-bold mb-6">"${item.translation}"</div>
                        <input type="text" id="type-input" 
                            class="bg-gray-800 border-2 border-blue-500/50 text-white text-3xl text-center rounded-xl p-4 w-full focus:outline-none focus:border-blue-400 transition-colors uppercase placeholder-gray-700"
                            placeholder="Buraya Yaz..." 
                            onkeyup="checkTyping(this, '${item.word}')">
                        <div id="type-feedback" class="h-6 mt-2 text-red-400 font-bold text-sm"></div>
                    </div>
                </div>
            `;
            return;
        }

        // Generate Options for Synonym Quiz
        const synonymDistractors = vocabList
            .filter(i => i.id !== item.id && i.synonym)
            .sort(() => 0.5 - Math.random())
            .slice(0, 3)
            .map(d => ({ text: d.synonym, isCorrect: false }));

        // Ensure we have 3 distractors
        const dummyDistractors = ["feature", "option", "result", "method", "problem", "solution", "issue", "factor"];
        while (synonymDistractors.length < 3) {
            synonymDistractors.push({ text: dummyDistractors[Math.floor(Math.random() * dummyDistractors.length)], isCorrect: false });
        }

        const synonymOptions = [{ text: synonymCorrect, isCorrect: true }, ...synonymDistractors].sort(() => 0.5 - Math.random());

        renderContainer.innerHTML = `
            <div class="max-w-4xl mx-auto bg-blue-900/40 rounded-3xl p-8 border border-blue-500/30 shadow-2xl backdrop-blur-xl animate-fade-in relative overflow-hidden">
                <div class="absolute top-0 left-0 w-2 h-full bg-blue-500"></div>
                


                <div class="text-center mb-8">
                    <h2 class="text-5xl font-black text-white mb-2 tracking-tight">${item.word}</h2>
                    <p class="text-blue-300 italic mb-6">Bu kelimenin eş anlamlısı aşağıdakilerden hangisidir?</p>
                    
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                        ${synonymOptions.map(opt => `
                            <button onclick="checkSynonymOption(this, ${opt.isCorrect})" class="p-6 bg-gray-800/80 hover:bg-gray-700 border border-gray-600 rounded-xl text-xl text-gray-200 transition-all font-bold hover:border-blue-500/50 flex items-center justify-center gap-3 group">
                                <span class="group-hover:text-blue-400 transition-colors">${opt.text.toUpperCase()}</span>
                            </button>
                        `).join('')}
                    </div>
                </div>
            </div>
        `;
        return;
    }

    // --- STAGE 3: TRANSLATION QUIZ (Cümle Çevirisi) ---
    if (window.appState === 'QUIZ') {
        const correct = item.context_tr || "Çeviri bulunamadı";
        const distractors = vocabList
            .filter(i => i.id !== item.id && i.context_tr)
            .sort(() => 0.5 - Math.random())
            .slice(0, 3)
            .map(d => ({
                id: d.id,
                text: d.context_tr,
                isCorrect: false
            }));

        const options = [{ id: item.id, text: correct, isCorrect: true }, ...distractors].sort(() => 0.5 - Math.random());

        // Highlight target word in context, with inline synonym
        const synonymText = item.synonym ? ` <span class="text-gray-300 font-medium text-lg mx-1">(= ${item.synonym.toUpperCase()})</span>` : '';
        const contextDisplay = item.context.replace(new RegExp(`\\b${item.word}\\b`, 'gi'), `<span class="text-yellow-400 font-bold border-b-2 border-yellow-400">${item.word.toUpperCase()}${synonymText}</span>`);

        renderContainer.innerHTML = `
            <div class="max-w-4xl mx-auto bg-emerald-900/40 rounded-3xl p-8 border border-emerald-500/30 shadow-2xl backdrop-blur-xl animate-fade-in relative overflow-hidden">
                <div class="absolute top-0 left-0 w-2 h-full bg-emerald-500"></div>
                


                <div class="text-center mb-8">
                    <!-- English Sentence -->
                            "${contextDisplay}"
                        </p>
                    </div>
                    
                    <p class="text-emerald-400/80 text-sm uppercase tracking-widest font-bold mb-4">Bu cümlenin Türkçe karşılığı hangisi?</p>
                    
                    <div class="space-y-3">
                        ${options.map(opt => `
                            <button onclick="checkContextOption(this, ${opt.isCorrect})" class="w-full p-4 bg-gray-800/80 hover:bg-gray-700 border border-gray-600 rounded-xl text-lg text-gray-300 transition-all text-left group hover:border-emerald-500/50 flex items-start gap-4">
                                <span class="bg-gray-700 text-gray-400 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold group-hover:bg-emerald-900 group-hover:text-emerald-400 flex-shrink-0 mt-1">?</span>
                                <span class="leading-snug text-base">${opt.text}</span>
                            </button>
                        `).join('')}
                    </div>
                </div>
            </div>
        `;
        return;
    }

    // --- REVIEW STAGE: SPACED REPETITION (Hatırlatma Turu) ---
    if (window.appState === 'REVIEW') {
        // Determine Review Word if not set
        if (!window.reviewWord) {
            const learned = window.learnedWords || [];
            if (learned.length === 0) {
                window.nextWord(); // No review possible
                return;
            }
            const randomLearned = learned[Math.floor(Math.random() * learned.length)];
            window.reviewWord = vocabList.find(i => i.word === randomLearned) || vocabList[0];
        }

        const rItem = window.reviewWord;
        const correctSyn = rItem.synonym || "NONE";

        const distractors = vocabList
            .filter(i => i.id !== rItem.id && i.synonym)
            .sort(() => 0.5 - Math.random())
            .slice(0, 3)
            .map(d => ({ text: d.synonym, isCorrect: false }));

        const options = [{ text: correctSyn, isCorrect: true }, ...distractors].sort(() => 0.5 - Math.random());

        container.innerHTML = `
            <div class="max-w-4xl mx-auto bg-amber-900/40 rounded-3xl p-8 border border-amber-500/30 shadow-2xl backdrop-blur-xl animate-fade-in relative overflow-hidden">
                <div class="absolute top-0 left-0 w-2 h-full bg-amber-500"></div>
                
                <div class="flex justify-between items-start mb-6">
                    <span class="bg-amber-900/80 text-amber-200 px-3 py-1 rounded-lg text-xs font-bold tracking-wider uppercase">⚡ Hatırlatma Turu</span>
                    <span class="text-amber-400/50 text-xs font-mono">TEKRAR</span>
                </div>

                <div class="text-center mb-8">
                    <h2 class="text-5xl font-black text-white mb-2 tracking-tight">${rItem.word}</h2>
                    <p class="text-amber-300 italic mb-6">Bu kelimenin eş anlamlısı neydi?</p>
                    
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                        ${options.map(opt => `
                            <button onclick="checkReviewOption(this, ${opt.isCorrect})" class="p-6 bg-gray-800/80 hover:bg-gray-700 border border-gray-600 rounded-xl text-xl text-gray-200 transition-all font-bold hover:border-amber-500/50 flex items-center justify-center gap-3 group">
                                <span class="group-hover:text-amber-400 transition-colors">${opt.text.toUpperCase()}</span>
                            </button>
                        `).join('')}
                    </div>
                </div>
            </div>
        `;
        return;
    }
}

// Helper Functions
window.checkTyping = (input, target) => {
    const val = input.value.trim().toLowerCase();
    const cleanTarget = target.trim().toLowerCase();
    const feedback = document.getElementById('type-feedback');

    if (val === cleanTarget) {
        input.classList.add('border-green-500', 'text-green-400');
        input.classList.remove('border-blue-500', 'text-white');
        feedback.innerText = "SÜPER! 🎉";
        setTimeout(() => {
            window.appState = 'QUIZ';
            renderVocabularyTrainer();
        }, 600);
    } else if (cleanTarget.startsWith(val)) {
        feedback.innerText = "";
    } else {
        feedback.innerText = "Yanlış gidiyor...";
    }
};

window.checkSynonymOption = (btn, isCorrect) => {
    if (isCorrect) {
        btn.classList.add('bg-blue-900', 'border-blue-500');
        btn.querySelector('span').classList.add('text-blue-300');

        setTimeout(() => {
            window.appState = 'QUIZ';
            renderVocabularyTrainer();
        }, 400);
    } else {
        btn.classList.add('bg-red-900/50', 'border-red-500/50', 'shake');
        setTimeout(() => btn.classList.remove('bg-red-900/50', 'border-red-500/50', 'shake'), 500);
    }
};

window.checkContextOption = (btn, isCorrect) => {
    if (isCorrect) {
        btn.classList.add('bg-emerald-900', 'border-emerald-500');
        btn.querySelector('span').innerText = '✅';
        btn.querySelector('span').classList.add('bg-emerald-600', 'text-white');

        // Auto-Advance
        setTimeout(() => {
            window.nextWord();
        }, 1000);
    } else {
        btn.classList.add('bg-red-900/50', 'border-red-500/50', 'shake');
        setTimeout(() => btn.classList.remove('bg-red-900/50', 'border-red-500/50', 'shake'), 500);
    }
};

window.checkReviewOption = (btn, isCorrect) => {
    if (isCorrect) {
        btn.classList.add('bg-amber-900', 'border-amber-500');
        btn.querySelector('span').classList.add('text-amber-300');

        // Resume Normal Flow after Review
        setTimeout(() => {
            window.reviewWord = null;
            // Go to NEXT new word (resume playlist)
            window.nextWord(true); // pass flag to skip learning current review word 
        }, 800);
    } else {
        btn.classList.add('bg-red-900/50', 'border-red-500/50', 'shake');
        setTimeout(() => btn.classList.remove('bg-red-900/50', 'border-red-500/50', 'shake'), 500);
    }
};

window.nextWord = (fromReview = false) => {
    // If we are coming from a review, we don't save the review word as "learned" again.
    // We just want to RESUME the playlist.
    // Actually, nextWord handles "Current Active Word".
    // If fromReview is true, we should NOT increment index yet? 
    // NO. nextWord is called TO INCREMENT.
    // If we finished a Review, we want to go back to ENCODE of the NEXT word (or current word if we paused before encode).
    // Let's decide: Review happens BETWEEN words.
    // So `nextWord` calls `render`. `render` checks if `wordsSinceReview >= 5`.

    // Logic:
    // 1. Identify Current Word (The one we just finished learning in Stage 3)
    const currentWord = window.activeWord;

    // 2. Mark as Learned (if valid & not from review)
    if (!fromReview && currentWord && !window.learnedWords.includes(currentWord.word)) {
        window.learnedWords.push(currentWord.word);
        localStorage.setItem('yds_learned_words', JSON.stringify(window.learnedWords));
    }

    // ALWAYS Increment Review Counter if not coming from review
    if (!fromReview) {
        let count = parseInt(localStorage.getItem('yds_review_counter') || '0');
        count++;
        localStorage.setItem('yds_review_counter', count);

        console.log("Review Counter:", count); // Debug

        // Trigger Review?
        if (count >= 5) {
            // Reset Counter
            localStorage.setItem('yds_review_counter', 0);

            // Check if we have learned words to review
            const learnedCount = (window.learnedWords || []).length;
            if (learnedCount > 0) {
                window.appState = 'REVIEW';

                // Review interrupts the flow. We advance the index for the *next* word now, 
                // so when review is done, we land on the new word.
                window.currentVocabIndex++;
                localStorage.setItem('yds_vocab_index', window.currentVocabIndex);

                renderVocabularyTrainer();
                return;
            }
        }
    }

    if (fromReview) {
        window.appState = 'ENCODE';
    } else {
        window.currentVocabIndex++;
        localStorage.setItem('yds_vocab_index', window.currentVocabIndex);
        window.appState = 'ENCODE';
    }

    renderVocabularyTrainer();
};

// --- TAB SYSTEM LOGIC ---
window.switchTab = (tabName) => {
    window.currentTab = tabName;
    renderVocabularyTrainer(); // Re-render to switch views
};

// --- SENTENCE LAB LOGIC ---
window.renderSentenceLab = (container) => {
    // 1. Get Random Hardcore Sentence
    // We want a new one every time? Or persistent? Random for now.
    // Let's store current sentence index to avoid jump on refresh, but for now simple random is fine for V1.
    // Actually, persistence is better.
    let labIndex = parseInt(localStorage.getItem('yds_lab_index') || '0');
    const labData = window.YDS_SENTENCES || [];

    if (labData.length === 0) {
        container.innerHTML = `<div class="p-8 text-white">Cümle verisi yükleniyor... (Veritabanı kontrol ediliyor)</div>`;
        return;
    }

    // Ensure index looping
    if (labIndex >= labData.length) {
        labIndex = 0;
        localStorage.setItem('yds_lab_index', 0);
    }

    const item = labData[labIndex];

    // Generate Options (Correct + 3 Distractors from other sentences)
    const correct = item.tr;
    const distractors = labData
        .filter(s => s.id !== item.id)
        .sort(() => 0.5 - Math.random())
        .slice(0, 3)
        .map(s => ({ id: s.id, text: s.tr, isCorrect: false }));

    const options = [{ id: item.id, text: correct, isCorrect: true }, ...distractors].sort(() => 0.5 - Math.random());

    container.innerHTML = `
        <div class="max-w-5xl mx-auto bg-indigo-900/40 rounded-3xl p-8 border border-indigo-500/30 shadow-2xl backdrop-blur-xl animate-fade-in relative overflow-hidden">
            <div class="absolute top-0 left-0 w-2 h-full bg-indigo-500"></div>
            
            <!-- Header -->
            <div class="flex justify-between items-center mb-6">
                <span class="bg-indigo-900/80 text-indigo-200 px-4 py-1.5 rounded-lg text-xs font-bold tracking-wider uppercase border border-indigo-500/30">
                    🧪 Cümle Laboratuvarı #${labIndex + 1}
                </span>
                <span class="text-indigo-400 text-xs font-mono opacity-60">HARDCORE MODE</span>
            </div>

            <!-- English Sentence (The Challenge) -->
            <div class="bg-gray-900/80 p-8 rounded-2xl border border-gray-600 mb-8 relative shadow-inner">
                 <p class="text-3xl leading-relaxed text-indigo-50 font-serif font-medium drop-shadow-md">
                    "${item.eng}"
                </p>
                
                <!-- Grammar Analysis Box (Hidden Initially) -->
                <div id="grammar-box" class="hidden mt-6 pt-6 border-t border-gray-700 animate-slide-up">
                     <div class="bg-black/40 p-5 rounded-xl border-l-4 border-indigo-500">
                        <h4 class="text-indigo-400 text-sm font-bold uppercase tracking-widest mb-2 flex items-center gap-2">
                             <span>🧬</span> Gramer Analizi
                        </h4>
                        <p class="text-indigo-100 font-mono text-lg leading-relaxed">
                            ${item.grammar}
                        </p>
                     </div>
                     <button onclick="nextLabSentence()" class="mt-6 w-full py-4 bg-indigo-600 hover:bg-indigo-500 text-white font-bold rounded-xl transition-all shadow-lg flex items-center justify-center gap-2 text-lg">
                        <span>Sıradaki Cümle</span>
                        <span>→</span>
                    </button>
                </div>
            </div>
            
            <p class="text-indigo-400/80 text-sm uppercase tracking-widest font-bold mb-4 text-center">Bu cümlenin en doğru çevirisi hangisi?</p>
            
            <div id="lab-options" class="space-y-3">
                ${options.map(opt => `
                    <button onclick="checkLabOption(this, ${opt.isCorrect})" class="w-full p-5 bg-gray-800/80 hover:bg-gray-700 border border-gray-600 rounded-xl text-lg text-gray-300 transition-all text-left group hover:border-indigo-500/50 flex items-start gap-4 shadow-sm hover:shadow-md">
                        <span class="bg-gray-700 text-gray-400 w-8 h-8 rounded-lg flex items-center justify-center text-sm font-bold group-hover:bg-indigo-900 group-hover:text-indigo-400 flex-shrink-0 mt-0.5 border border-white/5 transition-colors">?</span>
                        <span class="leading-relaxed text-lg">${opt.text}</span>
                    </button>
                `).join('')}
            </div>
        </div>
    `;
};

window.checkLabOption = (btn, isCorrect) => {
    // Disable all buttons
    const container = document.getElementById('lab-options');
    const buttons = container.querySelectorAll('button');
    buttons.forEach(b => {
        b.disabled = true;
        b.classList.add('opacity-70', 'cursor-not-allowed');
    });

    if (isCorrect) {
        btn.classList.remove('bg-gray-800/80', 'border-gray-600', 'text-gray-300', 'opacity-70');
        btn.classList.add('bg-emerald-900/60', 'border-emerald-500', 'text-emerald-100', 'scale-[1.01]', 'shadow-emerald-900/50');
        btn.innerHTML = `
            <span class="bg-emerald-500 text-white w-8 h-8 rounded-lg flex items-center justify-center text-lg font-bold flex-shrink-0 mt-0.5">✓</span>
            <span class="leading-relaxed text-lg">${btn.querySelector('span:last-child').innerText}</span>
        `;

        // REVEAL GRAMMAR
        document.getElementById('grammar-box').classList.remove('hidden');

        // Play Sound (Optional)
        // const audio = new Audio('https://assets.mixkit.co/active_storage/sfx/2000/2000-preview.mp3');
        // audio.volume = 0.2;
        // audio.play().catch(e => {});

    } else {
        btn.classList.remove('bg-gray-800/80', 'border-gray-600');
        btn.classList.add('bg-red-900/60', 'border-red-500', 'text-red-100');
        btn.innerHTML = `
            <span class="bg-red-500 text-white w-8 h-8 rounded-lg flex items-center justify-center text-lg font-bold flex-shrink-0 mt-0.5">✕</span>
            <span class="leading-relaxed text-lg">${btn.querySelector('span:last-child').innerText}</span>
        `;

        // Show correct button lightly
        buttons.forEach(b => {
            if (b.getAttribute('onclick').includes('true')) { // Hacky but works for generated HTML
                b.classList.add('border-emerald-500/50', 'text-emerald-200/50');
            }
        });

        // Allow retry? No, just show next button maybe? 
        // Let's reveal Grammar anyway so they learn why!
        setTimeout(() => {
            document.getElementById('grammar-box').classList.remove('hidden');
        }, 800);
    }
};

window.nextLabSentence = () => {
    let labIndex = parseInt(localStorage.getItem('yds_lab_index') || '0');
    labIndex++;
    localStorage.setItem('yds_lab_index', labIndex);

    // Re-render
    const wrapper = document.getElementById('app-content-wrapper');
    renderSentenceLab(wrapper);
};
