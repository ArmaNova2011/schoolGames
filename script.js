
let score = 0;
let questionCounter = 0;
let availableQuestions = [];
let timerInterval;
let timeLeft = 10;
let lives = 3;

// رمز Developer Mode را با رمز قبلی خودت جایگزین کن
const DEV_PASSWORD = "OPEN_my-gamesDevMode";

// ==========================================
// DOM Elements
// ==========================================

// منوها
const mainMenuScreen = document.getElementById('main-menu-screen');
const arabicMenuScreen = document.getElementById('arabic-menu-screen');
const arabicNotesScreen = document.getElementById('arabic-notes-screen');
const startScreen = document.getElementById('start-screen');

// دکمه‌های منوی اصلی
const btnGeography = document.getElementById('btn-geography');
const btnArabic = document.getElementById('btn-arabic');
const devModeBtn = document.getElementById('btn-dev-mode');
const btnEmailDev = document.getElementById('btn-email-dev');
const btnBackToMainFromGeo = document.getElementById('btn-back-to-main-from-geo');

// دکمه‌های منوی عربی
const btnArabicQuiz = document.getElementById('btn-arabic-quiz');
const btnArabicNotes = document.getElementById('btn-arabic-notes');
const btnBackToMain = document.getElementById('btn-back-to-main');
const btnBackToArabic = document.getElementById('btn-back-to-arabic');

// صفحه مسابقه
const quizScreen = document.getElementById('quiz-screen');
const endScreen = document.getElementById('end-screen');

const startBtn = document.getElementById('start-btn');
const nextBtn = document.getElementById('next-btn');
const restartBtn = document.getElementById('restart-btn');
const backToMenuBtn = document.getElementById('back-to-menu-btn');

const questionText = document.getElementById('question-text');
const optionsContainer = document.getElementById('options-container');
const scoreDisplay = document.getElementById('score');
const questionNumberDisplay = document.getElementById('question-number');
const finalScoreDisplay = document.getElementById('final-score');
const timerDisplay = document.getElementById('timer');
const livesDisplay = document.getElementById('lives');

// Developer Mode
const passwordModal = document.getElementById('password-modal');
const devPasswordInput = document.getElementById('dev-password');
const submitPasswordBtn = document.getElementById('submit-password');
const cancelPasswordBtn = document.getElementById('cancel-password');

const devScreen = document.getElementById('dev-screen');
const viewQuestionsBtn = document.getElementById('view-questions-btn');
const backToStartBtn = document.getElementById('back-to-start-btn');

const questionsListScreen = document.getElementById('questions-list-screen');
const questionsListContainer = document.getElementById('questions-list-container');
const backToDevBtn = document.getElementById('back-to-dev-btn');

// فرم ثبت رکورد
const recordForm = document.getElementById('record-form');
const playerNameInput = document.getElementById('player-name');
const recordMessage = document.getElementById('record-message');
const submitScoreBtn = document.getElementById('submit-score-btn');

// ==========================================
// مدیریت آهنگ‌ها
// ==========================================

const audioQuiz = document.getElementById('bgm-quiz');
const audioDev = document.getElementById('bgm-dev');
const audioEnd = document.getElementById('sfx-end');

const quizLoopStart = 1.2;
const quizLoopEnd = 118.9;

const devLoopStart = 34.598;
const devLoopEnd = 50.480;

// به‌روزرسانی نمایش جان‌ها
function updateLivesDisplay() {
    if (livesDisplay) {
        livesDisplay.innerText = '❤️'.repeat(lives);
    }
}

// کم کردن جان
function loseLife() {
    lives--;

    updateLivesDisplay();

    if (lives <= 0) {
        clearInterval(timerInterval);
        setTimeout(() => {
            endGame();
        }, 1500);
    }
}

// پخش آهنگ مسابقه
function playQuizMusic() {
    audioQuiz.pause();
    audioQuiz.currentTime = 0;

    audioQuiz.play().catch(e =>
        console.log("پخش کوییز نیاز به تعامل دارد:", e)
    );

    if (window.quizLoopInterval) {
        clearInterval(window.quizLoopInterval);
    }

    window.quizLoopInterval = setInterval(() => {
        if (audioQuiz.currentTime >= quizLoopEnd) {
            audioQuiz.currentTime = quizLoopStart;
        }
    }, 100);
}

// پخش آهنگ Developer Mode
function playDevMusic() {
    audioDev.currentTime = 0;

    audioDev.play().catch(e =>
        console.log("پخش Dev نیاز به تعامل دارد:", e)
    );

    if (window.devLoopInterval) {
        clearInterval(window.devLoopInterval);
    }

    window.devLoopInterval = setInterval(() => {
        if (audioDev.currentTime >= devLoopEnd) {
            audioDev.currentTime = devLoopStart;
        }
    }, 100);
}

// پخش آهنگ پایان بازی
function playEndMusic() {
    audioEnd.pause();
    audioEnd.currentTime = 0;

    audioEnd.play().catch(e =>
        console.log("پخش آهنگ پایان بازی ممکن نشد:", e)
    );
}

// محو کردن آهنگ Developer Mode
function fadeOutDevMusic(callback) {
    let volume = audioDev.volume;

    const fadeInterval = setInterval(() => {
        if (volume > 0.05) {
            volume -= 0.05;
            audioDev.volume = volume;
        } else {
            clearInterval(fadeInterval);

            audioDev.pause();
            audioDev.volume = 1;

            if (window.devLoopInterval) {
                clearInterval(window.devLoopInterval);
            }

            if (callback) callback();
        }
    }, 50);
}

// محو کردن آهنگ مسابقه
function fadeOutQuizMusic(callback) {
    let volume = audioQuiz.volume;

    const fadeInterval = setInterval(() => {
        if (volume > 0.05) {
            volume -= 0.05;
            audioQuiz.volume = volume;
        } else {
            clearInterval(fadeInterval);

            audioQuiz.pause();
            audioQuiz.volume = 1;

            if (window.quizLoopInterval) {
                clearInterval(window.quizLoopInterval);
            }

            if (callback) callback();
        }
    }, 50);
}

// ==========================================
// منطق منوی اصلی
// ==========================================

// ورود به بخش جغرافیا
btnGeography.addEventListener('click', () => {
    mainMenuScreen.classList.remove('active');
    startScreen.classList.add('active');
});

// ورود به بخش عربی
btnArabic.addEventListener('click', () => {
    mainMenuScreen.classList.remove('active');
    arabicMenuScreen.classList.add('active');
});

// دکمه بازگشت از جغرافیا به منوی اصلی
btnBackToMainFromGeo.addEventListener('click', () => {
    startScreen.classList.remove('active');
    mainMenuScreen.classList.add('active');
});

// ==========================================
// منطق منوی عربی
// ==========================================

// مسابقه عربی
btnArabicQuiz.addEventListener('click', () => {
    alert('این بخش هنوز آماده نیست! منتظر سوالات عربی باشید.');
});

// ورود به جزوه‌های عربی
btnArabicNotes.addEventListener('click', () => {
    arabicMenuScreen.classList.remove('active');
    arabicNotesScreen.classList.add('active');
});

// بازگشت از منوی عربی به منوی اصلی
btnBackToMain.addEventListener('click', () => {
    arabicMenuScreen.classList.remove('active');
    mainMenuScreen.classList.add('active');
});

// بازگشت از جزوه‌ها به منوی عربی
btnBackToArabic.addEventListener('click', () => {
    arabicNotesScreen.classList.remove('active');
    arabicMenuScreen.classList.add('active');
});

// ==========================================
// دکمه ایمیل برنامه‌نویس
// ==========================================

btnEmailDev.addEventListener('click', () => {
    window.location.href =
        'mailto:your.email@example.com?subject=SchoolGames%20Feedback';
});

// ==========================================
// شروع بازی جغرافیا
// ==========================================

startBtn.addEventListener('click', () => startGame());
restartBtn.addEventListener('click', () => startGame());

function startGame() {

    // مخفی کردن تمام منوها و صفحات قبلی
    mainMenuScreen.classList.remove('active');
    arabicMenuScreen.classList.remove('active');
    arabicNotesScreen.classList.remove('active');
    startScreen.classList.remove('active');

    endScreen.classList.remove('active');
    devScreen.classList.remove('active');
    questionsListScreen.classList.remove('active');

    // نمایش صفحه مسابقه
    quizScreen.classList.add('active');

    document.body.classList.remove('developer-mode');

    // توقف آهنگ‌های قبلی
    audioDev.pause();
    audioEnd.pause();
    audioEnd.currentTime = 0;

    if (window.devLoopInterval) {
        clearInterval(window.devLoopInterval);
    }

    // بازگرداندن فرم ثبت رکورد
    recordForm.style.display = 'flex';
    playerNameInput.value = '';
    recordMessage.style.display = 'none';

    // صفر کردن امتیاز و شمارنده
    score = 0;
    questionCounter = 0;
    lives = 3;

    updateLivesDisplay();

    scoreDisplay.innerText = `امتیاز: ${score}`;

    // فعلاً فقط سوالات جغرافیا استفاده می‌شوند
    availableQuestions = [...geographyQuestions];

    playQuizMusic();
    showQuestion();
}

// ==========================================
// منطق Developer Mode
// ==========================================

// نمایش پنجره رمز عبور
devModeBtn.addEventListener('click', () => {
    passwordModal.classList.add('active');
});

// انصراف از وارد کردن رمز
cancelPasswordBtn.addEventListener('click', () => {
    passwordModal.classList.remove('active');
    devPasswordInput.value = '';
});

// بررسی رمز عبور
submitPasswordBtn.addEventListener('click', () => {

    if (devPasswordInput.value === DEV_PASSWORD) {

        passwordModal.classList.remove('active');

        mainMenuScreen.classList.remove('active');
        startScreen.classList.remove('active');

        devScreen.classList.add('active');

        document.body.classList.add('developer-mode');

        devPasswordInput.value = '';

        playDevMusic();

    } else {
        alert('رمز عبور اشتباه است!');
    }
});

// بازگشت از Developer Mode به منوی اصلی
backToStartBtn.addEventListener('click', () => {

    fadeOutDevMusic(() => {

        devScreen.classList.remove('active');

        mainMenuScreen.classList.add('active');

        document.body.classList.remove('developer-mode');

    });

});

// نمایش لیست سوالات
viewQuestionsBtn.addEventListener('click', () => {

    devScreen.classList.remove('active');

    questionsListScreen.classList.add('active');

    renderQuestionsList();

});

// بازگشت از لیست سوالات به Developer Mode
backToDevBtn.addEventListener('click', () => {

    questionsListScreen.classList.remove('active');

    devScreen.classList.add('active');

});

// نمایش سوالات جغرافیا در Developer Mode
function renderQuestionsList() {

    questionsListContainer.innerHTML = '';

    geographyQuestions.forEach((q, index) => {

        const div = document.createElement('div');

        div.classList.add('question-item');

        const correctOption = q.options[q.correctAnswer];

        div.innerHTML = `
            <p><strong>سوال ${index + 1}:</strong> ${q.question}</p>
            <p>پاسخ صحیح:
                <span class="correct-answer">${correctOption}</span>
            </p>
        `;

        questionsListContainer.appendChild(div);

    });

}

// ==========================================
// نمایش سوال
// ==========================================

function showQuestion() {

    clearInterval(timerInterval);

    // اگر همه سوالات تمام شدند، دوباره از اول شروع کن
    if (availableQuestions.length === 0) {
        availableQuestions = [...geographyQuestions];
    }

    questionCounter++;

    questionNumberDisplay.innerText = `سوال ${questionCounter}`;

    // انتخاب تصادفی سوال
    const questionIndex = Math.floor(
        Math.random() * availableQuestions.length
    );

    const currentQuestion = availableQuestions[questionIndex];

    availableQuestions.splice(questionIndex, 1);

    questionText.innerText = currentQuestion.question;

    optionsContainer.innerHTML = "";

    nextBtn.classList.remove('show');

    // ساخت دکمه‌های گزینه‌ها
    currentQuestion.options.forEach((option, index) => {

        const button = document.createElement('button');

        button.innerText = option;

        button.classList.add('option-btn');

        button.addEventListener('click', () => {
            selectAnswer(
                index,
                button,
                currentQuestion.correctAnswer
            );
        });

        optionsContainer.appendChild(button);

    });

    // شروع تایمر
    timeLeft = 10;

    timerDisplay.innerText = timeLeft;

    timerInterval = setInterval(() => {

        timeLeft--;

        timerDisplay.innerText = timeLeft;

        if (timeLeft <= 0) {

            clearInterval(timerInterval);

            handleTimeOut(currentQuestion.correctAnswer);

        }

    }, 1000);

}

// ==========================================
// تمام شدن زمان
// ==========================================

function handleTimeOut(correctAnswerIndex) {

    const allOptions = document.querySelectorAll('.option-btn');

    allOptions.forEach(btn => {
        btn.disabled = true;
    });

    allOptions[correctAnswerIndex].classList.add('correct');

    loseLife();

    nextBtn.classList.add('show');

}

// ==========================================
// بررسی پاسخ
// ==========================================

function selectAnswer(
    selectedIndex,
    selectedButton,
    correctAnswerIndex
) {

    clearInterval(timerInterval);

    const allOptions = document.querySelectorAll('.option-btn');

    allOptions.forEach(btn => {
        btn.disabled = true;
    });

    if (selectedIndex === correctAnswerIndex) {

        // پاسخ صحیح
        selectedButton.classList.add('correct');

        score += 10;

        scoreDisplay.innerText = `امتیاز: ${score}`;

    } else {

        // پاسخ اشتباه
        selectedButton.classList.add('wrong');

        allOptions[correctAnswerIndex].classList.add('correct');

        loseLife();

        score -= 5;

        if (score < 0) {
            score = 0;
        }

        scoreDisplay.innerText = `امتیاز: ${score}`;

    }

    if (audioQuiz.paused && lives > 0) {
        playQuizMusic();
    }

    nextBtn.classList.add('show');

}

// رفتن به سوال بعدی
nextBtn.addEventListener('click', () => {
    showQuestion();
});

// ==========================================
// پایان بازی
// ==========================================

function endGame() {

    clearInterval(timerInterval);

    quizScreen.classList.remove('active');

    endScreen.classList.add('active');

    finalScoreDisplay.innerText = score;

    fadeOutQuizMusic(() => {
        playEndMusic();
    });

}

// ==========================================
// بازگشت از صفحه پایان به منوی اصلی
// ==========================================

backToMenuBtn.addEventListener('click', () => {

    endScreen.classList.remove('active');

    mainMenuScreen.classList.add('active');

    // توقف آهنگ پایان
    audioEnd.pause();
    audioEnd.currentTime = 0;

    // آماده‌سازی دوباره فرم ثبت رکورد
    recordForm.style.display = 'flex';

    playerNameInput.value = '';

    recordMessage.style.display = 'none';

});

// ==========================================
// ثبت رکورد در SheetDB
// ==========================================

const SHEETDB_URL = "https://sheetdb.io/api/v1/vrc427ka0tp2h";

submitScoreBtn.addEventListener('click', function () {

    const name = playerNameInput.value.trim();

    if (name === "") {

        recordMessage.style.display = 'block';

        return;

    }

    recordMessage.style.display = 'none';

    const playerScore = score;

    const time = new Date().toLocaleString('fa-IR');

    const data = {
        "نام": name,
        "امتیاز": playerScore,
        "زمان": time
    };

    fetch(SHEETDB_URL, {

        method: 'POST',

        headers: {
            'Content-Type': 'application/json'
        },

        body: JSON.stringify({
            data: [data]
        })

    })

        .then(response => {

            if (!response.ok) {
                throw new Error('خطا در ثبت رکورد');
            }

            return response.json();

        })

        .then(() => {

            alert('رکوردت ثبت شد!');

            playerNameInput.value = '';

            recordForm.style.display = 'none';

        })

        .catch(error => {

            console.error('Error:', error);

            alert('متأسفانه ثبت نشد. دوباره تلاش کن!');

        });

});
