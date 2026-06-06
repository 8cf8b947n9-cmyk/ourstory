let currentDate = new Date();

const dateDisplay = document.getElementById('current-date-display');
const prevDateBtn = document.getElementById('prev-date-btn');
const nextDateBtn = document.getElementById('next-date-btn');
const diaryWall = document.getElementById('diary-wall');

const modal = document.getElementById('diary-modal');
const openModalBtn = document.getElementById('open-modal-btn');
const closeModalBtn = document.getElementById('close-modal-btn');
const submitDiaryBtn = document.getElementById('submit-diary-btn');

const authorInput = document.getElementById('author-input');
const contentInput = document.getElementById('content-input');

function formatDateKey(date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
}

function updateDateDisplay() {
    const year = currentDate.getFullYear();
    const month = String(currentDate.getMonth() + 1).padStart(2, '0');
    const day = String(currentDate.getDate()).padStart(2, '0');
    
    const week = ['일', '월', '화', '수', '목', '금', '토'];
    const dayOfWeek = week[currentDate.getDay()];

    dateDisplay.textContent = `${year}년 ${month}월 ${day}일 (${dayOfWeek})`;
    renderDiaries();
}

function getDiariesFromStorage() {
    const key = formatDateKey(currentDate);
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : [];
}

function renderDiaries() {
    diaryWall.innerHTML = '';
    const diaries = getDiariesFromStorage();

    if (diaries.length === 0) {
        diaryWall.innerHTML = `<p style="grid-column: 1/-1; text-align: center; color: rgba(255,255,255,0.9); font-size: 1.4rem; padding-top: 50px;">오늘 작성된 포스트잇 일기가 없습니다. 첫 일기를 남겨보세요!</p>`;
        return;
    }

    diaries.forEach(diary => {
        const postit = document.createElement('div');
        postit.classList.add('postit');
        
        const randomRotation = (Math.random() * 6 - 3).toFixed(1);
        postit.style.setProperty('--rotation', `${randomRotation}deg`);

        postit.innerHTML = `
            <div class="postit-content">${escapeHtml(diary.content)}</div>
            <div class="postit-author">From. ${escapeHtml(diary.author)}</div>
        `;
        diaryWall.appendChild(postit);
    });
}

function escapeHtml(text) {
    return text
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");
}

prevDateBtn.addEventListener('click', () => {
    currentDate.setDate(currentDate.getDate() - 1);
    updateDateDisplay();
});

nextDateBtn.addEventListener('click', () => {
    currentDate.setDate(currentDate.getDate() + 1);
    updateDateDisplay();
});

openModalBtn.addEventListener('click', () => {
    modal.classList.remove('hidden');
    authorInput.focus();
});

closeModalBtn.addEventListener('click', () => {
    modal.classList.add('hidden');
    authorInput.value = '';
    contentInput.value = '';
});

submitDiaryBtn.addEventListener('click', () => {
    const author = authorInput.value.trim();
    const content = contentInput.value.trim();

    if (!author || !content) {
        alert('이름과 일기 내용을 모두 입력해주세요!');
        return;
    }

    const key = formatDateKey(currentDate);
    const diaries = getDiariesFromStorage();

    diaries.push({ author, content });
    localStorage.setItem(key, JSON.stringify(diaries));

    authorInput.value = '';
    contentInput.value = '';
    modal.classList.add('hidden');

    renderDiaries();
});

updateDateDisplay();

window.addEventListener('load', () => {
    const loadingScreen = document.getElementById('loading-screen');
    loadingScreen.classList.add('fade-out');
    
    setTimeout(() => {
        loadingScreen.remove();
    }, 500);
});