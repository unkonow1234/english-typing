// 鬼畜モード用単語リスト
let hardModeQuestions = [
    { "japanese": "抵抗する、反抗する", "english": "resist" },
    { "japanese": "我慢する、許容する", "english": "tolerate" },
    { "japanese": "階層", "english": "hierarchy" },
    { "japanese": "文房具", "english": "stationery" },
    { "japanese": "耳鼻咽喉科", "english": "otorhinolaryngology" },
    { "japanese": "爆発", "english": "explosion" },
    { "japanese": "冗談", "english": "joke" },
    { "japanese": "闘志", "english": "fighting spirit" },
    { "japanese": "平和", "english": "peace" },
    { "japanese": "定義", "english": "definition" }
];

// ゲーム状態変数
let score = 0;
let lives = 1;  // 鬼畜モードのライフ設定
let timeLeft = 120;  // 120秒（鬼畜モード）
let currentQuestionIndex = 0;
let timer;

// HTML要素の取得
const gameScreen = document.getElementById("game-screen");
const gameOverScreen = document.getElementById("game-over-screen");
const gameClearScreen = document.getElementById("game-clear-screen");
const inputElement = document.getElementById("input");
const scoreElement = document.getElementById("score");
const livesElement = document.getElementById("lives");
const timerElement = document.getElementById("timer");
const questionPlaceholder = document.getElementById("question-placeholder");

// 鬼畜モードのゲーム開始
document.getElementById("start-hard-button").addEventListener("click", () => {
    document.body.classList.add('hard-mode');  // 背景を変更
    document.getElementById("home-screen").style.display = "none";
    gameScreen.style.display = "block";
    startGame(hardModeQuestions, 120, 100);  // 鬼畜モード
});

// ゲーム開始
function startGame(questionList, timerValue, scoreGoal) {
    resetGameState(timerValue);
    shuffleQuestions(questionList);
    showNextQuestion(questionList);
    startTimer(timerValue, scoreGoal);
}

// ゲーム状態のリセット
function resetGameState(timerValue) {
    score = 0;
    lives = 1;  // 鬼畜モードはライフ1
    timeLeft = timerValue;
    currentQuestionIndex = 0;
    scoreElement.textContent = `スコア: ${score}`;
    livesElement.textContent = `ライフ: ${lives}`;
    timerElement.textContent = `残り時間: ${timeLeft}秒`;
    inputElement.value = "";
}

// 問題をシャッフル
function shuffleQuestions(questionList) {
    for (let i = questionList.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [questionList[i], questionList[j]] = [questionList[j], questionList[i]];
    }
}

// 次の問題を表示
function showNextQuestion(questionList) {
    if (currentQuestionIndex < questionList.length) {
        const question = questionList[currentQuestionIndex];
        questionPlaceholder.textContent = question.japanese;
    } else {
        clearInterval(timer);
        switchToGameClearScreen();
    }
}

// 入力判定
inputElement.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
        const userInput = inputElement.value.trim().toLowerCase();
        const question = currentQuestionIndex < hardModeQuestions.length ? hardModeQuestions[currentQuestionIndex] : null;
        const correctAnswer = question ? question.english.toLowerCase() : '';

        if (userInput === correctAnswer) {
            score += 10;
            scoreElement.textContent = `スコア: ${score}`;
        } else {
            lives--;
            livesElement.textContent = `ライフ: ${lives}`;
        }

        inputElement.value = "";
        currentQuestionIndex++;

        if (lives <= 0) {
            clearInterval(timer);
            switchToGameOverScreen();
        } else {
            showNextQuestion(hardModeQuestions);
        }
    }
});

// ゲームオーバー画面に移行
function switchToGameOverScreen() {
    gameScreen.style.display = "none";
    gameOverScreen.style.display = "block";
    document.getElementById("final-score").textContent = `最終スコア: ${score}`;
}

// ゲームクリア画面に移行
function switchToGameClearScreen() {
    gameScreen.style.display = "none";
    gameClearScreen.style.display = "block";
    document.getElementById("final-score-clear").textContent = `最終スコア: ${score}`;
}

// タイマーの開始
function startTimer(timerValue, scoreGoal) {
    timer = setInterval(() => {
        timeLeft--;
        timerElement.textContent = `残り時間: ${timeLeft}秒`;

        if (timeLeft <= 0) {
            clearInterval(timer);
            switchToGameOverScreen();
        }
        if (score >= scoreGoal) {
            clearInterval(timer);
            switchToGameClearScreen();
        }
    }, 1000);
}

