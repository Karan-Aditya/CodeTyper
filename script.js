const SNIPPETS_DATA = {"python":{"easy":[{"code":"def hello_world():\n    print('Hello, World!')\n    return True","description":"Simple hello world function"},{"code":"def add(a, b):\n    return a + b\n\nresult = add(5, 3)","description":"Basic addition function"},{"code":"numbers = [1, 2, 3, 4, 5]\nfor num in numbers:\n    print(num * 2)","description":"Loop through list and double values"}],"medium":[{"code":"def fibonacci(n):\n    if n <= 1:\n        return n\n    return fibonacci(n-1) + fibonacci(n-2)","description":"Recursive fibonacci"},{"code":"class Counter:\n    def __init__(self):\n        self.count = 0\n    \n    def increment(self):\n        self.count += 1","description":"Simple class with counter"},{"code":"def process_data(items):\n    return [x**2 for x in items if x % 2 == 0]","description":"List comprehension with filtering"}],"hard":[{"code":"def merge_sort(arr):\n    if len(arr) <= 1:\n        return arr\n    mid = len(arr) // 2\n    left = merge_sort(arr[:mid])\n    right = merge_sort(arr[mid:])\n    return merge(left, right)","description":"Merge sort algorithm"},{"code":"def decorator(func):\n    def wrapper(*args, **kwargs):\n        print(f'Calling {func.__name__}')\n        return func(*args, **kwargs)\n    return wrapper","description":"Python decorator pattern"},{"code":"class TreeNode:\n    def __init__(self, val=0, left=None, right=None):\n        self.val = val\n        self.left = left\n        self.right = right","description":"Binary tree node definition"}]},"javascript":{"easy":[{"code":"function greet(name) {\n    return `Hello, ${name}!`;\n}\n\ngreet('Developer');","description":"Simple greeting function"},{"code":"const numbers = [1, 2, 3, 4, 5];\nconst doubled = numbers.map(n => n * 2);","description":"Map over array"},{"code":"const obj = { name: 'CodeTyper', version: '1.0' };\nconsole.log(obj.name);","description":"Object creation and access"}],"medium":[{"code":"class Calculator {\n    constructor() {\n        this.result = 0;\n    }\n    \n    add(a, b) {\n        return a + b;\n    }\n}","description":"ES6 class definition"},{"code":"async function fetchData(url) {\n    const response = await fetch(url);\n    return await response.json();\n}","description":"Async/await fetch"},{"code":"const promise = new Promise((resolve, reject) => {\n    if (Math.random() > 0.5) resolve('Success');\n    else reject('Error');\n});","description":"Promise creation"}],"hard":[{"code":"function* generator() {\n    yield 1;\n    yield 2;\n    yield 3;\n}\n\nfor (const value of generator()) {\n    console.log(value);\n}","description":"Generator function"},{"code":"const memoize = (fn) => {\n    const cache = {};\n    return (...args) => {\n        const key = JSON.stringify(args);\n        if (key in cache) return cache[key];\n        return cache[key] = fn(...args);\n    };\n};","description":"Memoization pattern"},{"code":"class BinarySearchTree {\n    constructor(value) {\n        this.value = value;\n        this.left = null;\n        this.right = null;\n    }\n}","description":"Binary search tree node"}]},"java":{"easy":[{"code":"public class HelloWorld {\n    public static void main(String[] args) {\n        System.out.println(\"Hello, World!\");\n    }\n}","description":"Classic hello world"},{"code":"public int add(int a, int b) {\n    return a + b;\n}\n\npublic void display(int result) {\n    System.out.println(result);\n}","description":"Simple methods"},{"code":"int[] numbers = {1, 2, 3, 4, 5};\nfor (int num : numbers) {\n    System.out.println(num);\n}","description":"Array iteration"}],"medium":[{"code":"class Counter {\n    private int count = 0;\n    \n    public void increment() {\n        count++;\n    }\n    \n    public int getCount() {\n        return count;\n    }\n}","description":"Simple class with encapsulation"},{"code":"public class Animal {\n    public void speak() {\n        System.out.println(\"Animal sound\");\n    }\n}\n\nclass Dog extends Animal {\n    public void speak() {\n        System.out.println(\"Woof!\");\n    }\n}","description":"Inheritance example"},{"code":"ArrayList<String> list = new ArrayList<>();\nlist.add(\"Apple\");\nlist.add(\"Banana\");\nfor (String item : list) {\n    System.out.println(item);\n}","description":"ArrayList usage"}],"hard":[{"code":"interface Observer {\n    void update(Subject subject);\n}\n\nclass Subject {\n    private List<Observer> observers = new ArrayList<>();\n    \n    public void notifyObservers() {\n        for (Observer observer : observers) {\n            observer.update(this);\n        }\n    }\n}","description":"Observer pattern"},{"code":"public class BinarySearchTree<T extends Comparable<T>> {\n    private Node<T> root;\n    \n    private static class Node<T> {\n        T value;\n        Node<T> left, right;\n    }\n}","description":"Generic binary tree"},{"code":"public synchronized void criticalSection() {\n    if (counter > 0) {\n        counter--;\n        System.out.println(\"Decrement: \" + counter);\n    }\n}","description":"Thread synchronization"}]},"cpp":{"easy":[{"code":"#include <iostream>\nusing namespace std;\n\nint main() {\n    cout << \"Hello, World!\" << endl;\n    return 0;\n}","description":"Hello world in C++"},{"code":"int add(int a, int b) {\n    return a + b;\n}\n\nint main() {\n    int result = add(5, 3);\n    return 0;\n}","description":"Simple function"},{"code":"int arr[] = {1, 2, 3, 4, 5};\nfor (int i = 0; i < 5; i++) {\n    cout << arr[i] << \" \";\n}\nreturn 0;","description":"Array iteration"}],"medium":[{"code":"class Rectangle {\nprivate:\n    int width, height;\npublic:\n    Rectangle(int w, int h) : width(w), height(h) {}\n    int area() { return width * height; }\n};","description":"Class with constructor"},{"code":"template<typename T>\nT max(T a, T b) {\n    return (a > b) ? a : b;\n}\n\nint main() {\n    cout << max(10, 20) << endl;\n    return 0;\n}","description":"Template functions"},{"code":"struct Node {\n    int data;\n    Node* next;\n    Node(int val) : data(val), next(nullptr) {}\n};","description":"Linked list node"}],"hard":[{"code":"template<typename T>\nclass SmartPtr {\nprivate:\n    T* ptr;\npublic:\n    SmartPtr(T* p) : ptr(p) {}\n    ~SmartPtr() { delete ptr; }\n    T* operator->() { return ptr; }\n    T& operator*() { return *ptr; }\n};","description":"Smart pointer implementation"},{"code":"class Observer {\npublic:\n    virtual ~Observer() {}\n    virtual void update() = 0;\n};\n\nclass ConcreteObserver : public Observer {\npublic:\n    void update() override { cout << \"Updated!\" << endl; }\n};","description":"Observer pattern with virtual"},{"code":"template<typename T>\nclass BSTree {\nprivate:\n    struct Node { T val; Node* left; Node* right; };\n    Node* root;\n    void insert(Node*& node, T val);\npublic:\n    void insert(T val) { insert(root, val); }\n};","description":"Generic binary search tree"}]},"c":{"easy":[{"code":"#include <stdio.h>\n\nint main() {\n    printf(\"Hello, World!\\n\");\n    return 0;\n}","description":"Hello world in C"},{"code":"int add(int a, int b) {\n    return a + b;\n}\n\nint main() {\n    int result = add(10, 20);\n    printf(\"%d\\n\", result);\n    return 0;\n}","description":"Simple function"},{"code":"int arr[] = {1, 2, 3, 4, 5};\nint size = 5;\nfor (int i = 0; i < size; i++) {\n    printf(\"%d \", arr[i]);\n}\nreturn 0;","description":"Array iteration"}],"medium":[{"code":"struct Point {\n    int x, y;\n};\n\nstruct Point createPoint(int x, int y) {\n    struct Point p;\n    p.x = x;\n    p.y = y;\n    return p;\n}","description":"Struct definition and function"},{"code":"int* createArray(int size) {\n    int* arr = (int*)malloc(size * sizeof(int));\n    return arr;\n}\n\nvoid deleteArray(int* arr) {\n    free(arr);\n}","description":"Dynamic memory allocation"},{"code":"typedef struct Node {\n    int data;\n    struct Node* next;\n} Node;\n\nNode* createNode(int value) {\n    Node* n = (Node*)malloc(sizeof(Node));\n    n->data = value;\n    n->next = NULL;\n    return n;\n}","description":"Linked list node definition"}],"hard":[{"code":"typedef struct BSTNode {\n    int data;\n    struct BSTNode* left;\n    struct BSTNode* right;\n} BSTNode;\n\nBSTNode* insert(BSTNode* root, int value) {\n    if (root == NULL) {\n        BSTNode* node = (BSTNode*)malloc(sizeof(BSTNode));\n        node->data = value;\n        node->left = node->right = NULL;\n        return node;\n    }\n    if (value < root->data) {\n        root->left = insert(root->left, value);\n    } else {\n        root->right = insert(root->right, value);\n    }\n    return root;\n}","description":"Binary search tree insertion"},{"code":"void* binarySearch(void* arr, int target, int size, int elemSize, int (*compare)(const void*, const void*)) {\n    for (int i = 0; i < size; i++) {\n        void* elem = (char*)arr + (i * elemSize);\n        if (compare(elem, &target) == 0) {\n            return elem;\n        }\n    }\n    return NULL;\n}","description":"Generic binary search with function pointer"},{"code":"typedef struct {\n    int* data;\n    int size;\n    int capacity;\n} Vector;\n\nvoid vectorPush(Vector* v, int value) {\n    if (v->size >= v->capacity) {\n        v->capacity *= 2;\n        v->data = (int*)realloc(v->data, v->capacity * sizeof(int));\n    }\n    v->data[v->size++] = value;\n}","description":"Dynamic vector implementation"}]}};

let appState = {
    snippets: SNIPPETS_DATA,
    currentSnippet: null,
    selectedLanguage: null,
    selectedDifficulty: null,
    selectedTimeMode: null,
    
    // Typing session state
    typedText: '',
    startTime: null,
    endTime: null,
    timeRemaining: null,
    timerInterval: null,
    hasStarted: false,
    isComplete: false,
    
    // Results
    results: null,
    progressHistory: []
};

function loadSnippets() {
    appState.snippets = SNIPPETS_DATA;
}

// Theme Management
function initTheme() {
    const savedTheme = localStorage.getItem('codetyper-theme') || 'dark';
    setTheme(savedTheme);
    
    const themeBtn = document.getElementById('theme-toggle');
    themeBtn.addEventListener('click', () => {
        const newTheme = document.body.classList.contains('light-mode') ? 'dark' : 'light';
        setTheme(newTheme);
        localStorage.setItem('codetyper-theme', newTheme);
    });
}

function setTheme(theme) {
    if (theme === 'light') {
        document.body.classList.add('light-mode');
        document.getElementById('theme-toggle').querySelector('.theme-icon').textContent = '☀️';
    } else {
        document.body.classList.remove('light-mode');
        document.getElementById('theme-toggle').querySelector('.theme-icon').textContent = '🌙';
    }
}

// Navigation
function showPage(pageId) {
    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active');
    });
    document.getElementById(pageId).classList.add('active');
}

// Landing Page
function initLanding() {
    const startBtn = document.getElementById('start-btn');
    startBtn.addEventListener('click', () => {
        resetSetup();
        showPage('setup-page');
    });
}

// Setup Page
function initSetup() {
    const optionCards = document.querySelectorAll('.option-card');
    const startTypingBtn = document.getElementById('start-typing-btn');
    const backBtn = document.getElementById('back-from-setup');
    
    // Initialize button as disabled
    updateStartButton();
    
    optionCards.forEach(card => {
        card.addEventListener('click', () => {
            const type = card.dataset.type;
            const value = card.dataset.value;
            
            // Remove active from siblings
            const siblings = document.querySelectorAll(`[data-type="${type}"]`);
            siblings.forEach(s => s.classList.remove('active'));
            
            // Add active to clicked
            card.classList.add('active');
            
            // Update state
            appState[`selected${type.charAt(0).toUpperCase() + type.slice(1)}`] = value;
            
            // Enable/disable start button
            updateStartButton();
        });
    });
    
    startTypingBtn.addEventListener('click', startTypingSession);
    backBtn.addEventListener('click', () => {
        resetSetup();
        showPage('landing-page');
    });
}

function resetSetup() {
    appState.selectedLanguage = null;
    appState.selectedDifficulty = null;
    appState.selectedTimeMode = null;
    
    document.querySelectorAll('.option-card').forEach(card => {
        card.classList.remove('active');
    });
}

function updateStartButton() {
    const btn = document.getElementById('start-typing-btn');
    const canStart = appState.selectedLanguage && appState.selectedDifficulty && appState.selectedTimeMode;
    btn.disabled = !canStart;
    btn.style.opacity = canStart ? '1' : '0.5';
}

function startTypingSession() {
    if (!appState.selectedLanguage || !appState.selectedDifficulty || !appState.selectedTimeMode) {
        return;
    }
    
    // Load random snippet
    const snippets = appState.snippets[appState.selectedLanguage][appState.selectedDifficulty];
    appState.currentSnippet = snippets[Math.floor(Math.random() * snippets.length)];
    
    // Reset typing state
    appState.typedText = '';
    appState.startTime = null;
    appState.endTime = null;
    appState.hasStarted = false;
    appState.isComplete = false;
    appState.progressHistory = [];
    appState.timeRemaining = parseInt(appState.selectedTimeMode);
    
    // Set up UI
    document.getElementById('language-badge').textContent = appState.selectedLanguage.toUpperCase();
    document.getElementById('timer').textContent = appState.timeRemaining + 's';
    document.getElementById('timer').className = 'timer-display';
    
    const input = document.getElementById('code-input');
    input.value = '';
    
    input.removeEventListener('input', handleTyping);
    input.removeEventListener('keydown', handleKeydown);
    input.addEventListener('input', handleTyping);
    input.addEventListener('keydown', handleKeydown);
    
    showPage('typing-page');
    
    setTimeout(() => {
        input.focus();
        updateDisplay();
    }, 100);
}

function handleKeydown(e) {
    const input = document.getElementById('code-input');
    const expectedText = appState.currentSnippet.code;
    
    if (e.key === 'Tab') {
        e.preventDefault();
        
        if (input.value.length < expectedText.length) {
            const cursorPos = input.selectionStart;
            const beforeCursor = input.value.substring(0, cursorPos);
            const afterCursor = input.value.substring(cursorPos);
            
            input.value = beforeCursor + '\t' + afterCursor;
            input.selectionStart = input.selectionEnd = cursorPos + 1;
            
            handleTyping();
        }
    } else if (e.key === ' ') {
        e.preventDefault();
        if (input.value.length < expectedText.length) {
            input.value += ' ';
            handleTyping();
        }
    }
}

function handleTyping(e) {
    const input = document.getElementById('code-input');
    const newText = input.value;
    const expectedText = appState.currentSnippet.code;
    
    // Prevent typing beyond the code length
    if (newText.length > expectedText.length) {
        input.value = appState.typedText;
        return;
    }
    
    // Start timer on first keystroke
    if (!appState.hasStarted && newText.length > 0) {
        appState.hasStarted = true;
        appState.startTime = Date.now();
        startTimer();
    }
    
    appState.typedText = newText;
    updateDisplay();
    
    // Check if completed
    if (newText === expectedText) {
        completeSession();
    }
}

function startTimer() {
    const timerDisplay = document.getElementById('timer');
    
    appState.timerInterval = setInterval(() => {
        appState.timeRemaining--;
        updateTimerDisplay();
        
        if (appState.timeRemaining <= 0) {
            clearInterval(appState.timerInterval);
            completeSession();
        }
    }, 1000);
}

function updateTimerDisplay() {
    const timerDisplay = document.getElementById('timer');
    timerDisplay.textContent = `${appState.timeRemaining}s`;
    
    if (appState.timeRemaining <= 10) {
        timerDisplay.classList.add('danger');
    } else if (appState.timeRemaining <= 30) {
        timerDisplay.classList.add('warning');
    }
}

function updateDisplay() {
    const expectedText = appState.currentSnippet.code;
    const typedText = appState.typedText;
    
    // Update code display with color coding
    let displayHtml = '';
    for (let i = 0; i < expectedText.length; i++) {
        const char = expectedText[i];
        let className = 'pending';
        
        if (i < typedText.length) {
            if (typedText[i] === expectedText[i]) {
                className = 'correct';
            } else {
                className = 'incorrect';
            }
        } else if (i === typedText.length) {
            className = 'current';
        }
        
        displayHtml += `<span class="${className}">${escapeHtml(char)}</span>`;
    }
    
    document.getElementById('code-display').innerHTML = displayHtml;
    
    // Update stats
    updateStats();
}

function updateStats() {
    const typedText = appState.typedText;
    const expectedText = appState.currentSnippet.code;
    
    // Calculate WPM
    if (appState.hasStarted && appState.startTime) {
        const timeElapsed = (Date.now() - appState.startTime) / 1000 / 60; // in minutes
        const words = typedText.length / 5; // standard: 5 chars = 1 word
        const wpm = Math.round(words / timeElapsed) || 0;
        document.getElementById('wpm-display').textContent = Math.max(0, wpm);
    }
    
    // Calculate accuracy
    let correctChars = 0;
    for (let i = 0; i < typedText.length; i++) {
        if (typedText[i] === expectedText[i]) {
            correctChars++;
        }
    }
    
    const accuracy = typedText.length > 0 ? Math.round((correctChars / typedText.length) * 100) : 100;
    document.getElementById('accuracy-display').textContent = accuracy + '%';
    
    // Calculate errors
    const errors = typedText.length - correctChars;
    document.getElementById('errors-display').textContent = errors;
    
    // Track progress
    appState.progressHistory.push({
        time: Date.now() - appState.startTime,
        wpm: Math.max(0, Math.round((typedText.length / 5) / ((Date.now() - appState.startTime) / 1000 / 60))),
        accuracy: accuracy
    });
}

function completeSession() {
    if (appState.isComplete) return;
    appState.isComplete = true;
    
    clearInterval(appState.timerInterval);
    document.getElementById('code-input').removeEventListener('input', handleTyping);
    
    appState.endTime = Date.now();
    
    const typedText = appState.typedText;
    const expectedText = appState.currentSnippet.code;
    const timeElapsed = (appState.endTime - appState.startTime) / 1000 / 60;
    
    // Calculate final stats
    let correctChars = 0;
    let mistypedChars = {};
    
    for (let i = 0; i < typedText.length; i++) {
        if (typedText[i] === expectedText[i]) {
            correctChars++;
        } else {
            const key = `${typedText[i]} (expected: ${expectedText[i]})`;
            mistypedChars[key] = (mistypedChars[key] || 0) + 1;
        }
    }
    
    const accuracy = typedText.length > 0 ? Math.round((correctChars / typedText.length) * 100) : 100;
    const wpm = Math.round((typedText.length / 5) / timeElapsed) || 0;
    const errors = typedText.length - correctChars;
    
    appState.results = {
        wpm: Math.max(0, wpm),
        accuracy: accuracy,
        errors: errors,
        mistypedChars: mistypedChars,
        timeElapsed: Math.round(timeElapsed * 60),
        language: appState.selectedLanguage,
        difficulty: appState.selectedDifficulty,
        timestamp: new Date().toISOString()
    };
    
    saveResults();
    showResults();
}

function saveResults() {
    const key = `codetyper-${appState.selectedLanguage}-${appState.selectedDifficulty}`;
    const scores = JSON.parse(localStorage.getItem(key) || '[]');
    
    scores.push({
        wpm: appState.results.wpm,
        accuracy: appState.results.accuracy,
        errors: appState.results.errors,
        timestamp: appState.results.timestamp
    });
    
    localStorage.setItem(key, JSON.stringify(scores));
}

function showResults() {
    const results = appState.results;
    
    document.getElementById('final-wpm').textContent = results.wpm;
    document.getElementById('final-accuracy').textContent = results.accuracy + '%';
    document.getElementById('final-errors').textContent = results.errors;
    
    // Render mistakes summary
    const mistakesDiv = document.getElementById('mistakes-summary');
    if (Object.keys(results.mistypedChars).length > 0) {
        let mistakesHtml = '<h3>Mistyped Characters</h3>';
        for (const [char, count] of Object.entries(results.mistypedChars)) {
            mistakesHtml += `<div class="mistake-item"><span class="mistake-char">${escapeHtml(char)}</span><span>${count}x</span></div>`;
        }
        mistakesDiv.innerHTML = mistakesHtml;
    } else {
        mistakesDiv.innerHTML = '<h3>Perfect! No mistakes! 🎉</h3>';
    }
    
    // Check personal best
    const key = `codetyper-${appState.selectedLanguage}-${appState.selectedDifficulty}`;
    const scores = JSON.parse(localStorage.getItem(key) || '[]');
    if (scores.length > 0) {
        const bestScore = Math.max(...scores.map(s => s.wpm));
        const personalBestDiv = document.getElementById('personal-best');
        if (results.wpm >= bestScore) {
            personalBestDiv.innerHTML = '🏆 New Personal Best!';
        } else {
            personalBestDiv.innerHTML = `Personal Best: ${bestScore} WPM`;
        }
    }
    
    // Draw chart
    drawProgressChart();
    
    showPage('results-page');
}

function drawProgressChart() {
    const canvas = document.getElementById('progress-chart');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    
    if (appState.progressHistory.length === 0) {
        ctx.fillStyle = '#161b22';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.fillStyle = '#8b949e';
        ctx.font = '14px Arial';
        ctx.textAlign = 'center';
        ctx.fillText('Progress chart will appear here', canvas.width / 2, canvas.height / 2);
        return;
    }
    
    // Set canvas size with proper DPI scaling
    const rect = canvas.parentElement.getBoundingClientRect();
    canvas.width = Math.max(rect.width, 400);
    canvas.height = 160;
    
    const data = appState.progressHistory;
    const width = canvas.width;
    const height = canvas.height;
    const padding = 35;
    
    // Find max WPM
    const maxWpm = Math.max(...data.map(d => d.wpm), 10);
    
    // Get colors - use defaults if CSS variables not available
    const bgSecondary = '#161b22';
    const borderColor = '#30363d';
    const accentColor = '#58a6ff';
    
    // Clear canvas
    ctx.fillStyle = bgSecondary;
    ctx.fillRect(0, 0, width, height);
    
    // Draw grid
    ctx.strokeStyle = borderColor;
    ctx.lineWidth = 1;
    ctx.globalAlpha = 0.3;
    for (let i = 0; i <= 5; i++) {
        const y = padding + (i / 5) * (height - 2 * padding);
        ctx.beginPath();
        ctx.moveTo(padding, y);
        ctx.lineTo(width - padding, y);
        ctx.stroke();
    }
    ctx.globalAlpha = 1;
    
    // Draw axes
    ctx.strokeStyle = borderColor;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(padding, height - padding);
    ctx.lineTo(width - padding, height - padding);
    ctx.stroke();
    
    ctx.beginPath();
    ctx.moveTo(padding, padding);
    ctx.lineTo(padding, height - padding);
    ctx.stroke();
    
    // Draw line chart
    ctx.strokeStyle = accentColor;
    ctx.lineWidth = 3;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    
    for (let i = 0; i < data.length; i++) {
        const x = padding + (i / (data.length - 1 || 1)) * (width - 2 * padding);
        const y = height - padding - (data[i].wpm / maxWpm) * (height - 2 * padding);
        
        if (i === 0) {
            ctx.moveTo(x, y);
        } else {
            ctx.lineTo(x, y);
        }
    }
    
    ctx.stroke();
    
    // Draw points
    ctx.fillStyle = accentColor;
    for (let i = 0; i < data.length; i += Math.ceil(data.length / 10)) {
        const x = padding + (i / (data.length - 1 || 1)) * (width - 2 * padding);
        const y = height - padding - (data[i].wpm / maxWpm) * (height - 2 * padding);
        ctx.beginPath();
        ctx.arc(x, y, 4, 0, Math.PI * 2);
        ctx.fill();
    }
}

function escapeHtml(text) {
    const map = {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#039;'
    };
    return text.replace(/[&<>"']/g, m => map[m]);
}

// Results Page
function initResults() {
    const retryBtn = document.getElementById('retry-btn');
    const newChallengeBtn = document.getElementById('new-challenge-btn');
    
    retryBtn.addEventListener('click', () => {
        startTypingSession();
    });
    
    newChallengeBtn.addEventListener('click', () => {
        resetSetup();
        showPage('setup-page');
    });
}

// Initialize app
function initApp() {
    loadSnippets();
    initTheme();
    initLanding();
    initSetup();
    initResults();
    showPage('landing-page');
}

document.addEventListener('DOMContentLoaded', initApp);
