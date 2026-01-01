const fs = require('fs');
const path = require('path');

console.log('='.repeat(60));
console.log('CodeTyper - Comprehensive Test Suite');
console.log('='.repeat(60));

let passed = 0;
let failed = 0;

function test(name, fn) {
    try {
        fn();
        console.log(`✓ PASS: ${name}`);
        passed++;
    } catch (error) {
        console.log(`✗ FAIL: ${name}`);
        console.log(`  Error: ${error.message}`);
        failed++;
    }
}

// Test 1: File Existence
test('Files exist', () => {
    const files = ['index.html', 'script.js', 'styles.css', 'snippets.json'];
    files.forEach(file => {
        if (!fs.existsSync(file)) throw new Error(`Missing file: ${file}`);
    });
});

// Test 2: JSON Validation
test('snippets.json is valid', () => {
    const data = fs.readFileSync('snippets.json', 'utf8');
    const json = JSON.parse(data);
    if (!json.python || !json.javascript || !json.java || !json.cpp || !json.c) {
        throw new Error('Missing required languages');
    }
});

// Test 3: Snippet Structure
test('Snippet structure is correct', () => {
    const data = JSON.parse(fs.readFileSync('snippets.json', 'utf8'));
    Object.keys(data).forEach(lang => {
        const difficulties = data[lang];
        if (!difficulties.easy || !difficulties.medium || !difficulties.hard) {
            throw new Error(`Language ${lang} missing difficulty levels`);
        }
        ['easy', 'medium', 'hard'].forEach(level => {
            if (!Array.isArray(difficulties[level])) {
                throw new Error(`${lang}.${level} is not an array`);
            }
            difficulties[level].forEach((snippet, idx) => {
                if (!snippet.code || !snippet.description) {
                    throw new Error(`${lang}.${level}[${idx}] missing code or description`);
                }
            });
        });
    });
});

// Test 4: HTML Structure
test('HTML contains required elements', () => {
    const html = fs.readFileSync('index.html', 'utf8');
    const requiredIds = [
        'app', 'landing-page', 'setup-page', 'typing-page', 'results-page',
        'start-btn', 'theme-toggle', 'code-display', 'code-input',
        'timer', 'wpm-display', 'accuracy-display', 'errors-display',
        'final-wpm', 'final-accuracy', 'final-errors',
        'progress-chart', 'mistakes-summary', 'retry-btn', 'new-challenge-btn'
    ];
    requiredIds.forEach(id => {
        if (!html.includes(`id="${id}"`)) {
            throw new Error(`Missing element with id: ${id}`);
        }
    });
});

// Test 5: CSS Syntax
test('CSS is well-formed', () => {
    const css = fs.readFileSync('styles.css', 'utf8');
    const openBraces = (css.match(/{/g) || []).length;
    const closeBraces = (css.match(/}/g) || []).length;
    if (openBraces !== closeBraces) {
        throw new Error(`Brace mismatch: ${openBraces} open, ${closeBraces} close`);
    }
});

// Test 6: JavaScript Key Functions
test('script.js has required functions', () => {
    const js = fs.readFileSync('script.js', 'utf8');
    const requiredFunctions = [
        'loadSnippets', 'initTheme', 'initLanding', 'initSetup', 'initResults',
        'startTypingSession', 'handleTyping', 'handleKeydown', 'updateDisplay',
        'updateStats', 'completeSession', 'showPage', 'escapeHtml'
    ];
    requiredFunctions.forEach(fn => {
        if (!js.includes(`function ${fn}`)) {
            throw new Error(`Missing function: ${fn}`);
        }
    });
});

// Test 7: SNIPPETS_DATA embedded
test('SNIPPETS_DATA is properly embedded', () => {
    const js = fs.readFileSync('script.js', 'utf8');
    if (!js.includes('const SNIPPETS_DATA = {')) {
        throw new Error('SNIPPETS_DATA not found in script.js');
    }
    if (!js.includes('"python"') || !js.includes('"javascript"')) {
        throw new Error('SNIPPETS_DATA missing required languages');
    }
});

// Test 8: CSS Variables
test('CSS variables are defined', () => {
    const css = fs.readFileSync('styles.css', 'utf8');
    const requiredVars = ['--bg-primary', '--accent', '--success', '--error', '--text-primary'];
    requiredVars.forEach(varName => {
        if (!css.includes(varName)) {
            throw new Error(`Missing CSS variable: ${varName}`);
        }
    });
});

// Test 9: Responsive Design
test('Responsive design media queries present', () => {
    const css = fs.readFileSync('styles.css', 'utf8');
    if (!css.includes('@media (max-width: 768px)')) {
        throw new Error('Missing tablet breakpoint');
    }
    if (!css.includes('@media (max-width: 480px)')) {
        throw new Error('Missing mobile breakpoint');
    }
});

// Test 10: Event Listeners Setup
test('Event listeners are properly configured', () => {
    const js = fs.readFileSync('script.js', 'utf8');
    if (!js.includes('addEventListener')) {
        throw new Error('No event listeners found');
    }
    if (!js.includes('DOMContentLoaded')) {
        throw new Error('DOMContentLoaded listener missing');
    }
});

// Test 11: localStorage Usage
test('localStorage integration present', () => {
    const js = fs.readFileSync('script.js', 'utf8');
    if (!js.includes('localStorage.getItem')) {
        throw new Error('localStorage.getItem not found');
    }
    if (!js.includes('localStorage.setItem')) {
        throw new Error('localStorage.setItem not found');
    }
});

// Test 12: Typing Logic
test('Typing validation logic present', () => {
    const js = fs.readFileSync('script.js', 'utf8');
    if (!js.includes('appState.typedText')) {
        throw new Error('Typography tracking missing');
    }
    if (!js.includes('handleTyping')) {
        throw new Error('Handle typing function missing');
    }
});

// Test 13: Stats Calculation
test('WPM and accuracy calculations present', () => {
    const js = fs.readFileSync('script.js', 'utf8');
    if (!js.includes('wpm')) {
        throw new Error('WPM calculation missing');
    }
    if (!js.includes('accuracy')) {
        throw new Error('Accuracy calculation missing');
    }
});

// Test 14: Canvas Chart Logic
test('Canvas chart drawing logic present', () => {
    const js = fs.readFileSync('script.js', 'utf8');
    if (!js.includes('drawProgressChart')) {
        throw new Error('Chart drawing function missing');
    }
    if (!js.includes('canvas.getContext')) {
        throw new Error('Canvas context missing');
    }
});

// Test 15: Theme Support
test('Dark/Light theme support implemented', () => {
    const js = fs.readFileSync('script.js', 'utf8');
    const css = fs.readFileSync('styles.css', 'utf8');
    
    if (!js.includes('light-mode')) {
        throw new Error('Light mode not implemented in JS');
    }
    if (!css.includes('light-mode')) {
        throw new Error('Light mode not implemented in CSS');
    }
});

// Test 16: Mobile Responsiveness
test('Mobile-friendly viewport meta tag', () => {
    const html = fs.readFileSync('index.html', 'utf8');
    if (!html.includes('viewport')) {
        throw new Error('Viewport meta tag missing');
    }
});

// Test 17: No Console Errors in Logic
test('No obvious console errors in code', () => {
    const js = fs.readFileSync('script.js', 'utf8');
    const dangerousParts = ['eval(', 'Function('];
    dangerousParts.forEach(part => {
        if (js.includes(part)) {
            throw new Error(`Dangerous code pattern found: ${part}`);
        }
    });
});

// Test 18: Snippet Code Quality
test('All snippets have valid code content', () => {
    const data = JSON.parse(fs.readFileSync('snippets.json', 'utf8'));
    let snippetCount = 0;
    Object.keys(data).forEach(lang => {
        ['easy', 'medium', 'hard'].forEach(level => {
            data[lang][level].forEach(snippet => {
                if (snippet.code.trim().length === 0) {
                    throw new Error(`Empty code in ${lang}/${level}`);
                }
                snippetCount++;
            });
        });
    });
    if (snippetCount !== 45) {
        throw new Error(`Expected 45 snippets, found ${snippetCount}`);
    }
});

// Print Summary
console.log('\n' + '='.repeat(60));
console.log(`Total Tests: ${passed + failed}`);
console.log(`Passed: ${passed}`);
console.log(`Failed: ${failed}`);
console.log('='.repeat(60));

if (failed === 0) {
    console.log('\n✓ All tests passed! CodeTyper is ready to deploy.');
    process.exit(0);
} else {
    console.log(`\n✗ ${failed} test(s) failed. Please review the errors above.`);
    process.exit(1);
}
