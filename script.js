// ===== Получаем элементы =====
const username = document.querySelector("#username");
const bio = document.querySelector("#bio");
const avatar = document.querySelector("#avatar");
const nameInput = document.querySelector("#nameInput");
const changeNameBtn = document.querySelector("#changeNameBtn");
const changeAvatarBtn = document.querySelector("#changeAvatarBtn");
const toggleBioBtn = document.querySelector("#toggleBioBtn");
const toggleHobbiesBtn = document.querySelector("#toggleHobbiesBtn");
const hobbies = document.querySelector("#hobbies");
const themeBtn = document.querySelector("#themeBtn");
const likeBtn = document.querySelector("#likeBtn");
const likesSpan = document.querySelector("#likes");
const resetBtn = document.querySelector("#resetBtn");

// ===== Исходные значения (для сброса) =====
const DEFAULT_NAME = "Екатерина";
const DEFAULT_LIKES = 0;
let likesCount = 0;

// ===== Фото: массив путей и текущий индекс =====
const avatars = ["images/avatar1.jpg", "images/avatar2.jpg"];
let avatarIndex = 0;

// ===== Лайки =====
likeBtn.addEventListener("click", () => {
    likesCount++;
    likesSpan.textContent = likesCount;
});

// ===== Смена имени по кнопке (с проверкой на пустоту) =====
changeNameBtn.addEventListener("click", () => {
    const newName = nameInput.value.trim();

    if (newName === "") {
        // Проверка: имя не может быть пустым
        alert("Имя не может быть пустым!");
        return;
    }

    username.textContent = newName;
    nameInput.value = "";
});

// ===== Смена имени в реальном времени =====
nameInput.addEventListener("input", () => {
    const newName = nameInput.value.trim();
    username.textContent = newName === "" ? DEFAULT_NAME : newName;
});

// ===== Смена фото по кнопке =====
changeAvatarBtn.addEventListener("click", () => {
    avatarIndex = (avatarIndex + 1) % avatars.length; 
    avatar.src = avatars[avatarIndex];
});

// ===== Скрытие/показ биографии =====
toggleBioBtn.addEventListener("click", () => {
    bio.classList.toggle("hidden");
    toggleBioBtn.textContent = bio.classList.contains("hidden")
        ? "Показать биографию"
        : "Скрыть биографию";
});

// ===== Скрытие/показ хобби =====
toggleHobbiesBtn.addEventListener("click", () => {
    hobbies.classList.toggle("hidden");
    toggleHobbiesBtn.textContent = hobbies.classList.contains("hidden")
        ? "Показать хобби"
        : "Скрыть хобби";
});

// ===== Переключение темы =====
themeBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark-theme");
    themeBtn.textContent = document.body.classList.contains("dark-theme")
        ? "Светлая тема"
        : "Тёмная тема";
});

// ===== Сброс имени и лайков =====
resetBtn.addEventListener("click", () => {
    likesCount = DEFAULT_LIKES;
    likesSpan.textContent = likesCount;
    username.textContent = DEFAULT_NAME;
    nameInput.value = "";
});