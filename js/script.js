// ========================================
// SETTINGS & THEME FUNCTIONALITY
// ========================================

let userName = '';
let pomodoroDuration = 25; // default 25 minutes

function loadSettings() {
    // Load theme
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        document.body.classList.add('dark-mode');
    }
    
    // Load user name
    const savedName = localStorage.getItem('userName');
    if (savedName) {
        userName = savedName;
    }
    
    // Load pomodoro duration
    const savedDuration = localStorage.getItem('pomodoroDuration');
    if (savedDuration) {
        pomodoroDuration = parseInt(savedDuration);
        document.getElementById('pomodoro-time').value = pomodoroDuration;
    }
}

function toggleTheme() {
    document.body.classList.toggle('dark-mode');
    const isDark = document.body.classList.contains('dark-mode');
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
}

function openSettings() {
    const modal = document.getElementById('settings-modal');
    modal.classList.add('active');
    
    // Load current values
    document.getElementById('user-name').value = userName;
    document.getElementById('pomodoro-time').value = pomodoroDuration;
}

function closeSettings() {
    const modal = document.getElementById('settings-modal');
    modal.classList.remove('active');
}

function saveUserName() {
    const nameInput = document.getElementById('user-name');
    userName = nameInput.value.trim();
    localStorage.setItem('userName', userName);
    updateGreeting();
    alert('Name saved successfully!');
}

function savePomodoroTime() {
    const timeInput = document.getElementById('pomodoro-time');
    const newDuration = parseInt(timeInput.value);
    
    if (newDuration >= 1 && newDuration <= 60) {
        pomodoroDuration = newDuration;
        localStorage.setItem('pomodoroDuration', pomodoroDuration);
        
        // Reset timer with new duration
        if (!isRunning) {
            timeLeft = pomodoroDuration * 60;
            updateTimerDisplay();
        }
        
        alert('Pomodoro duration saved successfully!');
    } else {
        alert('Please enter a duration between 1 and 60 minutes.');
    }
}

// ========================================
// CLOCK & GREETING FUNCTIONALITY
// ========================================

function updateClock() {
    const now = new Date();
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    const seconds = String(now.getSeconds()).padStart(2, '0');
    
    document.getElementById('clock').textContent = `${hours}:${minutes}:${seconds}`;
}

function updateGreeting() {
    const now = new Date();
    const hour = now.getHours();
    const greetingText = document.getElementById('greeting-text');
    
    let greeting = '';
    if (hour >= 5 && hour < 12) {
        greeting = 'Selamat Pagi';
    } else if (hour >= 12 && hour < 15) {
        greeting = 'Selamat Siang';
    } else if (hour >= 15 && hour < 18) {
        greeting = 'Selamat Sore';
    } else {
        greeting = 'Selamat Malam';
    }
    
    // Add user name if set
    if (userName) {
        greetingText.textContent = `${greeting}, ${userName}!`;
    } else {
        greetingText.textContent = `${greeting}!`;
    }
}

function updateDate() {
    const now = new Date();
    const days = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
    const months = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
    
    const dayName = days[now.getDay()];
    const date = now.getDate();
    const month = months[now.getMonth()];
    const year = now.getFullYear();
    
    document.getElementById('date-next').textContent = `${dayName}, ${date} ${month} ${year}`;
}

// ========================================
// FOCUS TIMER FUNCTIONALITY
// ========================================

let timerInterval = null;
let timeLeft = 25 * 60; // Will be updated from settings
let isRunning = false;

function updateTimerDisplay() {
    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;
    document.getElementById('timer-display').textContent = 
        `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}

function startTimer() {
    if (!isRunning) {
        isRunning = true;
        timerInterval = setInterval(() => {
            if (timeLeft > 0) {
                timeLeft--;
                updateTimerDisplay();
            } else {
                stopTimer();
                alert('Focus session completed! Time for a break.');
            }
        }, 1000);
    }
}

function stopTimer() {
    isRunning = false;
    if (timerInterval) {
        clearInterval(timerInterval);
        timerInterval = null;
    }
}

function resetTimer() {
    stopTimer();
    timeLeft = pomodoroDuration * 60;
    updateTimerDisplay();
}

// ========================================
// TODO LIST FUNCTIONALITY
// ========================================

let todos = [];

function loadTodos() {
    const savedTodos = localStorage.getItem('todos');
    if (savedTodos) {
        todos = JSON.parse(savedTodos);
        renderTodos();
    }
}

function saveTodos() {
    localStorage.setItem('todos', JSON.stringify(todos));
}

function addTodo() {
    const input = document.getElementById('todo-input');
    const text = input.value.trim();
    
    if (text) {
        const todo = {
            id: Date.now(),
            text: text,
            completed: false
        };
        
        todos.push(todo);
        saveTodos();
        renderTodos();
        input.value = '';
    }
}

function toggleTodo(id) {
    const todo = todos.find(t => t.id === id);
    if (todo) {
        todo.completed = !todo.completed;
        saveTodos();
        renderTodos();
    }
}

function deleteTodo(id) {
    todos = todos.filter(t => t.id !== id);
    saveTodos();
    renderTodos();
}

function editTodo(id) {
    const todo = todos.find(t => t.id === id);
    if (todo) {
        const newText = prompt('Edit task:', todo.text);
        if (newText !== null && newText.trim()) {
            todo.text = newText.trim();
            saveTodos();
            renderTodos();
        }
    }
}

function renderTodos() {
    const todoList = document.getElementById('todo-list');
    todoList.innerHTML = '';
    
    todos.forEach(todo => {
        const li = document.createElement('li');
        li.className = `todo-item ${todo.completed ? 'completed' : ''}`;
        
        li.innerHTML = `
            <input type="checkbox" class="todo-checkbox" ${todo.completed ? 'checked' : ''}>
            <span class="todo-text">${todo.text}</span>
            <div class="todo-actions">
                <button class="edit-btn" title="Edit">
                    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"></path>
                    </svg>
                </button>
                <button class="delete-btn" title="Delete">
                    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path>
                    </svg>
                </button>
            </div>
        `;
        
        // Add event listeners
        const checkbox = li.querySelector('.todo-checkbox');
        checkbox.addEventListener('change', () => toggleTodo(todo.id));
        
        const editBtn = li.querySelector('.edit-btn');
        editBtn.addEventListener('click', () => editTodo(todo.id));
        
        const deleteBtn = li.querySelector('.delete-btn');
        deleteBtn.addEventListener('click', () => deleteTodo(todo.id));
        
        todoList.appendChild(li);
    });
}

// ========================================
// QUICK LINKS FUNCTIONALITY
// ========================================

function loadLinks() {
    const savedLinks = localStorage.getItem('quickLinks');
    if (savedLinks) {
        const links = JSON.parse(savedLinks);
        // Links are already in HTML, just save default if not exists
    } else {
        // Save default links
        const defaultLinks = [
            { name: 'Google', url: 'https://google.com' },
            { name: 'GitHub', url: 'https://github.com' }
        ];
        localStorage.setItem('quickLinks', JSON.stringify(defaultLinks));
    }
}

// ========================================
// INITIALIZATION
// ========================================

document.addEventListener('DOMContentLoaded', () => {
    // Load settings first
    loadSettings();
    
    // Initialize clock and greeting
    updateClock();
    updateGreeting();
    updateDate();
    setInterval(updateClock, 1000);
    
    // Initialize timer with saved duration
    timeLeft = pomodoroDuration * 60;
    updateTimerDisplay();
    document.getElementById('start-btn').addEventListener('click', startTimer);
    document.getElementById('stop-btn').addEventListener('click', stopTimer);
    document.getElementById('reset-btn').addEventListener('click', resetTimer);
    
    // Initialize todo list
    loadTodos();
    document.getElementById('add-todo-btn').addEventListener('click', addTodo);
    document.getElementById('todo-input').addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            addTodo();
        }
    });
    
    // Initialize quick links
    loadLinks();
    
    // Settings modal event listeners
    document.getElementById('settings-btn').addEventListener('click', openSettings);
    document.getElementById('close-modal').addEventListener('click', closeSettings);
    document.getElementById('save-name-btn').addEventListener('click', saveUserName);
    document.getElementById('save-time-btn').addEventListener('click', savePomodoroTime);
    
    // Theme toggle
    document.getElementById('theme-toggle').addEventListener('click', toggleTheme);
    
    // Close modal when clicking outside
    document.getElementById('settings-modal').addEventListener('click', (e) => {
        if (e.target.id === 'settings-modal') {
            closeSettings();
        }
    });
});
