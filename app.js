<<<<<<< HEAD
class TodoApp {
    constructor() {
        this.tasks = this.loadTasks();
        this.taskInput = document.getElementById('taskInput');
        this.addBtn = document.getElementById('addBtn');
        this.prioritySelect = document.getElementById('prioritySelect');
        this.taskList = document.getElementById('taskList');
        this.emptyState = document.getElementById('emptyState');
        this.pendingCount = document.getElementById('pendingCount');
        this.completedCount = document.getElementById('completedCount');
        this.clearBtn = document.getElementById('clearCompleted');
        this.clearAllBtn = document.getElementById('clearAll');
        this.langZhBtn = document.getElementById('langZh');
        this.langEnBtn = document.getElementById('langEn');
        this.themeBtns = document.querySelectorAll('.theme-btn');

        this.language = this.loadLanguage();
        this.theme = this.loadTheme();

        this.init();
    }

    init() {
        this.render();
        this.bindEvents();
    }

    bindEvents() {
        this.addBtn.addEventListener('click', () => this.addTask());
        
        this.taskInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.addTask();
            }
        });

        this.clearBtn.addEventListener('click', () => this.clearCompleted());
        this.clearAllBtn.addEventListener('click', () => this.clearAll());

        // Language switch
        this.langZhBtn.addEventListener('click', () => this.switchLanguage('zh'));
        this.langEnBtn.addEventListener('click', () => this.switchLanguage('en'));

        // Theme switch
        this.themeBtns.forEach(btn => {
            btn.addEventListener('click', () => this.switchTheme(btn.dataset.theme));
        });
    }

    loadTasks() {
        try {
            const stored = localStorage.getItem('todoTasks');
            return stored ? JSON.parse(stored) : [];
        } catch (e) {
            console.error('加载任务失败:', e);
            return [];
        }
    }

    saveTasks() {
        try {
            localStorage.setItem('todoTasks', JSON.stringify(this.tasks));
        } catch (e) {
            console.error('保存任务失败:', e);
        }
    }

    loadLanguage() {
        try {
            return localStorage.getItem('todoLanguage') || 'zh';
        } catch (e) {
            console.error('加载语言失败:', e);
            return 'zh';
        }
    }

    saveLanguage(lang) {
        try {
            localStorage.setItem('todoLanguage', lang);
        } catch (e) {
            console.error('保存语言失败:', e);
        }
    }

    loadTheme() {
        try {
            return localStorage.getItem('todoTheme') || 'light';
        } catch (e) {
            console.error('加载主题失败:', e);
            return 'light';
        }
    }

    saveTheme(theme) {
        try {
            localStorage.setItem('todoTheme', theme);
        } catch (e) {
            console.error('保存主题失败:', e);
        }
    }

    addTask() {
        const text = this.taskInput.value.trim();
        
        if (!text) {
            this.taskInput.focus();
            return;
        }

        const task = {
            id: Date.now(),
            text: text,
            completed: false,
            priority: this.prioritySelect.value,
            createdAt: new Date().toISOString()
        };

        this.tasks.unshift(task);
        this.saveTasks();
        this.render();
        
        this.taskInput.value = '';
        this.prioritySelect.value = 'medium';
        this.taskInput.focus();
    }

    toggleTask(id) {
        const task = this.tasks.find(t => t.id === id);
        if (task) {
            task.completed = !task.completed;
            this.saveTasks();
            this.render();
        }
    }

    deleteTask(id) {
        this.tasks = this.tasks.filter(t => t.id !== id);
        this.saveTasks();
        this.render();
    }

    clearCompleted() {
        this.tasks = this.tasks.filter(t => !t.completed);
        this.saveTasks();
        this.render();
    }

    clearAll() {
        if (confirm(this.translate('clearAllConfirm'))) {
            this.tasks = [];
            this.saveTasks();
            this.render();
        }
    }

    editTask(id) {
        const task = this.tasks.find(t => t.id === id);
        if (task) {
            const newText = prompt(this.translate('editTask'), task.text);
            if (newText && newText.trim()) {
                task.text = newText.trim();
                this.saveTasks();
                this.render();
            }
        }
    }

    switchLanguage(lang) {
        this.language = lang;
        this.saveLanguage(lang);
        this.updateLanguageUI();
        this.render();
    }

    switchTheme(theme) {
        this.theme = theme;
        this.saveTheme(theme);
        this.updateThemeUI();
    }

    updateLanguageUI() {
        this.langZhBtn.classList.toggle('active', this.language === 'zh');
        this.langEnBtn.classList.toggle('active', this.language === 'en');
    }

    updateThemeUI() {
        document.body.className = this.theme;
        this.themeBtns.forEach(btn => {
            btn.classList.toggle('active', btn.dataset.theme === this.theme);
        });
    }

    translate(key) {
        const translations = {
            zh: {
                title: '📋 我的待办清单',
                subtitle: '记录你的每一个任务',
                placeholder: '今天要做什么？',
                addTask: '➕ 添加任务',
                priority: '优先级：',
                high: '高',
                medium: '中',
                low: '低',
                pending: '待完成',
                completed: '已完成',
                clearCompleted: '清空已完成',
                clearAll: '全部清空',
                clearAllConfirm: '确定要清空所有任务吗？',
                editTask: '编辑任务：',
                emptyState: '还没有任务，添加一个吧！'
            },
            en: {
                title: '📋 My Todo List',
                subtitle: 'Record every task',
                placeholder: 'What to do today?',
                addTask: '➕ Add Task',
                priority: 'Priority:',
                high: 'High',
                medium: 'Medium',
                low: 'Low',
                pending: 'Pending',
                completed: 'Completed',
                clearCompleted: 'Clear Completed',
                clearAll: 'Clear All',
                clearAllConfirm: 'Are you sure to clear all tasks?',
                editTask: 'Edit task:',
                emptyState: 'No tasks yet, add one!' 
            }
        };
        return translations[this.language][key];
    }

    updateStats() {
        const pending = this.tasks.filter(t => !t.completed).length;
        const completed = this.tasks.filter(t => t.completed).length;
        
        this.pendingCount.textContent = pending;
        this.completedCount.textContent = completed;
    }

    render() {
        this.updateStats();
        this.updateLanguageUI();
        this.updateThemeUI();

        // Update UI elements with translations
        document.querySelector('.header h1').textContent = this.translate('title');
        document.querySelector('.subtitle').textContent = this.translate('subtitle');
        this.taskInput.placeholder = this.translate('placeholder');
        this.addBtn.textContent = this.translate('addTask');
        document.querySelector('.priority-label').textContent = this.translate('priority');
        this.clearBtn.textContent = this.translate('clearCompleted');
        this.clearAllBtn.textContent = this.translate('clearAll');
        document.querySelector('.empty-state p').textContent = this.translate('emptyState');

        // Update priority options
        const priorityOptions = document.querySelectorAll('#prioritySelect option');
        priorityOptions.forEach(option => {
            if (option.value === 'high') option.textContent = this.translate('high');
            if (option.value === 'medium') option.textContent = this.translate('medium');
            if (option.value === 'low') option.textContent = this.translate('low');
        });

        // Update stat labels
        document.querySelectorAll('.stat-label')[0].textContent = this.translate('pending');
        document.querySelectorAll('.stat-label')[1].textContent = this.translate('completed');

        if (this.tasks.length === 0) {
            this.taskList.innerHTML = '';
            this.emptyState.classList.add('show');
            return;
        }

        this.emptyState.classList.remove('show');
        
        this.taskList.innerHTML = this.tasks.map(task => `
            <li class="task-item ${task.completed ? 'completed' : ''}" data-id="${task.id}">
                <div class="checkbox ${task.completed ? 'checked' : ''}" onclick="app.toggleTask(${task.id})">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3">
                        <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>
                </div>
                <span class="priority-badge ${task.priority}">
                    ${task.priority === 'high' ? this.translate('high') : task.priority === 'medium' ? this.translate('medium') : this.translate('low')}
                </span>
                <span class="task-text" onclick="app.editTask(${task.id})"><strong>${this.escapeHtml(task.text)}</strong></span>
                <div class="task-actions">
                    <button class="edit-btn" onclick="app.editTask(${task.id})" title="${this.translate('editTask')}">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
                            <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
                        </svg>
                    </button>
                    <button class="delete-btn" onclick="app.deleteTask(${task.id})" title="删除任务">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <polyline points="3 6 5 6 21 6"></polyline>
                            <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                        </svg>
                    </button>
                </div>
            </li>
        `).join('');
    }

    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }
}

const app = new TodoApp();
=======
class TodoApp {
    constructor() {
        this.tasks = this.loadTasks();
        this.taskInput = document.getElementById('taskInput');
        this.addBtn = document.getElementById('addBtn');
        this.taskList = document.getElementById('taskList');
        this.emptyState = document.getElementById('emptyState');
        this.pendingCount = document.getElementById('pendingCount');
        this.completedCount = document.getElementById('completedCount');
        this.clearBtn = document.getElementById('clearCompleted');

        this.init();
    }

    init() {
        this.render();
        this.bindEvents();
    }

    bindEvents() {
        this.addBtn.addEventListener('click', () => this.addTask());
        
        this.taskInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.addTask();
            }
        });

        this.clearBtn.addEventListener('click', () => this.clearCompleted());
    }

    loadTasks() {
        try {
            const stored = localStorage.getItem('todoTasks');
            return stored ? JSON.parse(stored) : [];
        } catch (e) {
            console.error('加载任务失败:', e);
            return [];
        }
    }

    saveTasks() {
        try {
            localStorage.setItem('todoTasks', JSON.stringify(this.tasks));
        } catch (e) {
            console.error('保存任务失败:', e);
        }
    }

    addTask() {
        const text = this.taskInput.value.trim();
        
        if (!text) {
            this.taskInput.focus();
            return;
        }

        const task = {
            id: Date.now(),
            text: text,
            completed: false,
            createdAt: new Date().toISOString()
        };

        this.tasks.unshift(task);
        this.saveTasks();
        this.render();
        
        this.taskInput.value = '';
        this.taskInput.focus();
    }

    toggleTask(id) {
        const task = this.tasks.find(t => t.id === id);
        if (task) {
            task.completed = !task.completed;
            this.saveTasks();
            this.render();
        }
    }

    deleteTask(id) {
        this.tasks = this.tasks.filter(t => t.id !== id);
        this.saveTasks();
        this.render();
    }

    clearCompleted() {
        this.tasks = this.tasks.filter(t => !t.completed);
        this.saveTasks();
        this.render();
    }

    updateStats() {
        const pending = this.tasks.filter(t => !t.completed).length;
        const completed = this.tasks.filter(t => t.completed).length;
        
        this.pendingCount.textContent = pending;
        this.completedCount.textContent = completed;
    }

    render() {
        this.updateStats();

        if (this.tasks.length === 0) {
            this.taskList.innerHTML = '';
            this.emptyState.classList.add('show');
            return;
        }

        this.emptyState.classList.remove('show');
        
        this.taskList.innerHTML = this.tasks.map(task => `
            <li class="task-item ${task.completed ? 'completed' : ''}" data-id="${task.id}">
                <div class="checkbox ${task.completed ? 'checked' : ''}" onclick="app.toggleTask(${task.id})">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3">
                        <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>
                </div>
                <span class="task-text">${this.escapeHtml(task.text)}</span>
                <button class="delete-btn" onclick="app.deleteTask(${task.id})" title="删除任务">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <polyline points="3 6 5 6 21 6"></polyline>
                        <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                    </svg>
                </button>
            </li>
        `).join('');
    }

    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }
}

const app = new TodoApp();
>>>>>>> 7c0951db6a0f2037a57dc3a282673c4e568f76ec
