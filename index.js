const allQuestions = {
    easy: [
        { type: 'radio', text: 'Що таке callback функція?', options: ['Функція, яка викликається автоматично', 'Функція, яка передається як аргумент', 'Функція, яка повертає Promise'], correct: 'Функція, яка передається як аргумент', points: 1 },
        { type: 'radio', text: 'Який метод використовується для створення Promise?', options: ['new Promise()', 'Promise.create()', 'createPromise()'], correct: 'new Promise()', points: 1 },
        { type: 'radio', text: 'Які стани може мати Promise?', options: ['pending, fulfilled, rejected', 'waiting, done, error', 'started, finished, failed'], correct: 'pending, fulfilled, rejected', points: 1 },
        { type: 'checkbox', text: 'Які методи є у Promise?', options: ['.then()', '.catch()', '.finally()', '.done()'], correct: ['.then()', '.catch()', '.finally()'], points: 2 },
        { type: 'select', text: 'Який метод Promise виконується завжди?', options: ['.then()', '.catch()', '.finally()'], correct: '.finally()', points: 1 },
        { type: 'text', text: 'Доповніть: new Promise((resolve, ___) => {})', correct: 'reject', points: 2 },
        { type: 'radio', text: 'Що повертає метод .then()?', options: ['Новий Promise', 'Значення з callback', 'Undefined'], correct: 'Новий Promise', points: 1 },
        { type: 'text', text: 'Напишіть код виклику callback з num', correct: 'callback(num)', points: 2 },
        { type: 'checkbox', text: 'Які проблеми вирішують Promises?', options: ['Callback hell', 'Складність обробки помилок', 'Швидкість'], correct: ['Callback hell', 'Складність обробки помилок'], points: 2 },
        { type: 'radio', text: 'Що таке Promise chaining?', options: ['Послідовний виклик .then()', 'Створення масиву Promise', 'Вкладені Promise'], correct: 'Послідовний виклик .then()', points: 1 },
        { type: 'text', text: 'Який метод обробляє помилки?', correct: 'catch', points: 2 },
        { type: 'select', text: 'Promise.resolve(5).then(x => x * 2).then(x => x + 3) = ?', options: ['5', '10', '13'], correct: '13', points: 1 },
        { type: 'radio', text: 'Callback функція може бути асинхронною?', options: ['Так', 'Ні'], correct: 'Так', points: 1 },
        { type: 'checkbox', text: 'Що є асинхронним?', options: ['setTimeout()', 'fetch()', 'console.log()', 'Promise'], correct: ['setTimeout()', 'fetch()', 'Promise'], points: 2 },
        { type: 'radio', text: 'Синхронний код блокує виконання?', options: ['Так', 'Ні'], correct: 'Так', points: 1 }
    ],
    medium: [
        { type: 'text', text: 'Напишіть: new Promise((resolve) => setTimeout(() => resolve("Done"), ___))', correct: '1000', points: 2 },
        { type: 'radio', text: 'Promise.resolve(1).then(x => x + 1).catch(() => 5) виведе:', options: ['1', '2', '5'], correct: '2', points: 1 },
        { type: 'checkbox', text: 'Методи для масивів промісів?', options: ['Promise.all()', 'Promise.race()', 'Promise.every()'], correct: ['Promise.all()', 'Promise.race()'], points: 2 },
        { type: 'text', text: 'Метод що чекає всі проміси?', correct: 'all', points: 2 },
        { type: 'radio', text: 'Promise.race() повертає?', options: ['Результат найшвидшого', 'Масив результатів'], correct: 'Результат найшвидшого', points: 1 },
        { type: 'text', text: 'Callback для подвоєння: x => x * ___', correct: '2', points: 2 },
        { type: 'select', text: 'Що відбувається при reject()?', options: ['Promise fulfilled', 'Promise rejected'], correct: 'Promise rejected', points: 1 },
        { type: 'checkbox', text: 'Що правильно про callback?', options: ['Може бути асинхронним', 'Завжди синхронний', 'Може приймати аргументи'], correct: ['Може бути асинхронним', 'Може приймати аргументи'], points: 2 },
        { type: 'radio', text: 'Що таке callback hell?', options: ['Помилка', 'Глибоко вкладені callback'], correct: 'Глибоко вкладені callback', points: 1 },
        { type: 'text', text: 'Обробка помилки: promise.then().___((err) => {})', correct: 'catch', points: 2 },
        { type: 'radio', text: 'async/await з callback?', options: ['Так, через Promise', 'Ні'], correct: 'Так, через Promise', points: 1 },
        { type: 'checkbox', text: 'Переваги Promise?', options: ['Читабельність', 'Обробка помилок', 'Швидкість'], correct: ['Читабельність', 'Обробка помилок'], points: 2 },
        { type: 'text', text: 'Rejected Promise: Promise.___("error")', correct: 'reject', points: 2 },
        { type: 'radio', text: 'Promise можна відмінити?', options: ['Так', 'Ні'], correct: 'Ні', points: 1 },
        { type: 'select', text: 'Після .then() виконується?', options: ['Новий .then()', '.catch()', 'Обидва'], correct: 'Обидва', points: 1 }
    ],
    hard: [
        { type: 'text', text: 'delay: return new Promise(resolve => ___(resolve, ms))', correct: 'setTimeout', points: 2 },
        { type: 'radio', text: 'console.log(1); await Promise; console.log(2); console.log(3);', options: ['1,2,3', '1,3,2'], correct: '1,3,2', points: 1 },
        { type: 'checkbox', text: 'Promise.all() з rejected?', options: ['Весь реджектиться', 'Інші виконуються', 'Помилка першого'], correct: ['Весь реджектиться', 'Інші виконуються', 'Помилка першого'], points: 2 },
        { type: 'text', text: 'Найшвидший успішний? Promise.___', correct: 'any', points: 2 },
        { type: 'radio', text: 'Event Loop це?', options: ['Цикл подій', 'Функція промісів'], correct: 'Цикл подій', points: 1 },
        { type: 'checkbox', text: 'Фази Event Loop?', options: ['Timers', 'Poll', 'Check', 'Execute'], correct: ['Timers', 'Poll', 'Check'], points: 2 },
        { type: 'select', text: 'Мікротаски vs макротаски?', options: ['Мікро після макро', 'Макро після мікро'], correct: 'Мікро після макро', points: 1 },
        { type: 'text', text: 'Паралельне виконання: Promise.___(arr)', correct: 'all', points: 2 },
        { type: 'radio', text: 'Promise.resolve().then(() => Promise.resolve(4)) виведе:', options: ['undefined', '4'], correct: '4', points: 1 },
        { type: 'checkbox', text: 'Що створює мікротаску?', options: ['Promise.then()', 'setTimeout()', 'queueMicrotask()'], correct: ['Promise.then()', 'queueMicrotask()'], points: 2 },
        { type: 'text', text: 'Reject через 2 сек: setTimeout(() => ___(), 2000)', correct: 'reject', points: 2 },
        { type: 'radio', text: 'Зупинити Promise?', options: ['Так', 'Ні', 'З AbortController'], correct: 'З AbortController', points: 1 },
        { type: 'select', text: 'Promise.allSettled() повертає?', options: ['Тільки fulfilled', 'Всі результати'], correct: 'Всі результати', points: 1 },
        { type: 'text', text: 'then може повернути: return new ___(resolve => {})', correct: 'Promise', points: 2 },
        { type: 'checkbox', text: 'Асинхронні операції?', options: ['fetch()', 'alert()', 'Promise'], correct: ['fetch()', 'Promise'], points: 2 }
    ]
};

let questions = [];
let currentQuestion = 0;
let userName = '';
let userGroup = '';

function startQuiz() {
    userName = document.getElementById('userName').value.trim();
    userGroup = document.getElementById('userGroup').value.trim();
    const difficulty = document.getElementById('difficulty').value;

    if (userName.length < 2) {
        alert('Ім\'я повинно містити мінімум 2 символи');
        return;
    }

    if (!userGroup.match(/^[А-ЯІЇЄа-яіїє]{2,3}-\d{2}$/)) {
        alert('Введіть групу у форматі ІО-01');
        return;
    }

    if (!difficulty) {
        alert('Оберіть рівень складності');
        return;
    }

    const bank = allQuestions[difficulty];
    questions = shuffle(bank).slice(0, 10);

    document.getElementById('welcomeForm').classList.add('hidden');
    document.getElementById('quizSection').classList.remove('hidden');

    showQuestion();
}

function shuffle(arr) {
    const array = [...arr];
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

function showQuestion() {
    const q = questions[currentQuestion];
    let html = `<div class="question-container">
        <p><strong>Питання ${currentQuestion + 1} з ${questions.length}</strong></p>
        <div class="question-text">${q.text}</div>`;

    if (q.type === 'radio') {
        shuffle(q.options).forEach(opt => {
            html += `<div class="answer-option">
                <label><input type="radio" name="answer" value="${opt}"> ${opt}</label>
            </div>`;
        });
    } else if (q.type === 'checkbox') {
        shuffle(q.options).forEach(opt => {
            html += `<div class="answer-option">
                <label><input type="checkbox" name="answer" value="${opt}"> ${opt}</label>
            </div>`;
        });
    } else if (q.type === 'select') {
        html += '<select id="selectAnswer"><option value="">Оберіть</option>';
        q.options.forEach(opt => html += `<option value="${opt}">${opt}</option>`);
        html += '</select>';
    } else if (q.type === 'text') {
        html += '<input type="text" id="textAnswer" placeholder="Введіть відповідь">';
    }

    html += '</div>';
    document.getElementById('questionContainer').innerHTML = html;

    document.getElementById('progressFill').style.width = ((currentQuestion + 1) / questions.length * 100) + '%';
    document.getElementById('prevBtn').classList.toggle('hidden', currentQuestion === 0);
    document.getElementById('nextBtn').classList.toggle('hidden', currentQuestion === questions.length - 1);
    document.getElementById('submitBtn').classList.toggle('hidden', currentQuestion !== questions.length - 1);
}

function saveAnswer() {
    const q = questions[currentQuestion];

    if (q.type === 'radio') {
        const selected = document.querySelector('input[name="answer"]:checked');
        q.userAnswer = selected ? selected.value : null;
    } else if (q.type === 'checkbox') {
        q.userAnswer = Array.from(document.querySelectorAll('input[name="answer"]:checked')).map(cb => cb.value);
    } else if (q.type === 'select') {
        q.userAnswer = document.getElementById('selectAnswer').value;
    } else if (q.type === 'text') {
        q.userAnswer = document.getElementById('textAnswer').value;
    }
}

function nextQuestion() {
    saveAnswer();
    currentQuestion++;
    showQuestion();
}

function prevQuestion() {
    saveAnswer();
    currentQuestion--;
    showQuestion();
}

function finishQuiz() {
    saveAnswer();

    let score = 0;
    let totalPoints = 0;

    questions.forEach(q => {
        totalPoints += q.points;
        if (checkAnswer(q)) score += q.points;
    });

    document.getElementById('quizSection').classList.add('hidden');
    document.getElementById('resultsSection').classList.remove('hidden');

    const percentage = Math.round((score / totalPoints) * 100);
    document.getElementById('scoreDisplay').textContent = `${score} / ${totalPoints} (${percentage}%)`;

    let message = percentage >= 90 ? 'Відмінно!' : percentage >= 70 ? 'Добре!' : percentage >= 50 ? 'Задовільно' : 'Треба практики';
    document.getElementById('resultMessage').innerHTML = `<h3>${message}</h3>`;

    showReview();
}

function checkAnswer(q) {
    if (!q.userAnswer) return false;

    if (q.type === 'radio' || q.type === 'select') {
        return q.userAnswer === q.correct;
    } else if (q.type === 'checkbox') {
        return JSON.stringify([...q.userAnswer].sort()) === JSON.stringify([...q.correct].sort());
    } else if (q.type === 'text') {
        return q.userAnswer.trim().toLowerCase() === q.correct.toLowerCase();
    }
}

function showReview() {
    let html = '<h3>Перегляд відповідей:</h3>';

    questions.forEach((q, i) => {
        const isCorrect = checkAnswer(q);
        const userAns = !q.userAnswer ? 'Не відповіли' : 
                       q.type === 'checkbox' ? q.userAnswer.join(', ') : q.userAnswer;
        const correctAns = q.type === 'checkbox' ? q.correct.join(', ') : q.correct;

        html += `<div class="review-item ${isCorrect ? 'correct' : 'incorrect'}">
            <p><strong>Питання ${i + 1}:</strong> ${q.text}</p>
            <p><strong>Ваша відповідь:</strong> ${userAns}</p>
            ${!isCorrect ? `<div class="correct-answer"><strong>Правильна:</strong> ${correctAns}</div>` : ''}
        </div>`;
    });

    document.getElementById('answersReview').innerHTML = html;
}