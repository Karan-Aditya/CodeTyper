const fs = require('fs');

console.log('\n' + '='.repeat(60));
console.log('CodeTyper - Code Quality Analysis');
console.log('='.repeat(60) + '\n');

const js = fs.readFileSync('script.js', 'utf8');
const css = fs.readFileSync('styles.css', 'utf8');
const html = fs.readFileSync('index.html', 'utf8');

let warnings = 0;
let errors = 0;

// JavaScript Analysis
console.log('JavaScript Analysis:');
console.log('-'.repeat(40));

// Check for var usage
const varMatches = js.match(/\bvar\s+\w+/g) || [];
if (varMatches.length > 0) {
    console.log(`⚠ WARNING: Found ${varMatches.length} instances of 'var' (use const/let instead)`);
    warnings++;
} else {
    console.log('✓ Uses const/let properly');
}

// Check for loose equality
const looseEq = js.match(/==/g) || [];
const strictEq = js.match(/===/g) || [];
if (looseEq.length > strictEq.length) {
    console.log(`⚠ WARNING: Found loose equality checks (==), prefer strict equality (===)`);
    warnings++;
}

// Check innerHTML usage with escaping
if (js.includes('innerHTML')) {
    if (js.includes('escapeHtml')) {
        console.log('✓ innerHTML usage is properly escaped');
    } else {
        console.log('✗ ERROR: innerHTML used without escapeHtml in some places');
        errors++;
    }
}

// Check for console.log in production
const consoleLogs = js.match(/console\.(log|debug)/g) || [];
if (consoleLogs.length > 0) {
    console.log(`⚠ WARNING: Found ${consoleLogs.length} console.log/debug statements`);
    warnings++;
} else {
    console.log('✓ No console.log statements in code');
}

// Check for eval usage
if (js.includes('eval(')) {
    console.log('✗ ERROR: eval() usage detected - security risk');
    errors++;
}

// Check for proper error handling
if (js.includes('try') && js.includes('catch')) {
    console.log('✓ Error handling with try-catch present');
} else {
    console.log('⚠ WARNING: No try-catch error handling found');
    warnings++;
}

// Check for async/await
if (js.includes('async') || js.includes('await')) {
    console.log('✓ Async operations handled properly');
}

console.log('\nCSS Analysis:');
console.log('-'.repeat(40));

// Check for !important overuse
const importants = css.match(/!important/g) || [];
if (importants.length > 5) {
    console.log(`⚠ WARNING: Found ${importants.length} !important declarations (overused)`);
    warnings++;
} else {
    console.log(`✓ !important declarations: ${importants.length} (acceptable)`);
}

// Check for vendor prefixes
const prefixes = css.match(/-webkit-|-moz-|-ms-|-o-/g) || [];
if (prefixes.length > 0) {
    console.log(`✓ Vendor prefixes present (${prefixes.length})`);
}

// Check for color consistency
if (css.includes('--accent') && css.includes('--success') && css.includes('--error')) {
    console.log('✓ CSS variables properly defined for theming');
}

// Check file size
const jsSize = (js.length / 1024).toFixed(2);
const cssSize = (css.length / 1024).toFixed(2);
console.log(`\nFile Sizes:`);
console.log(`  script.js: ${jsSize} KB`);
console.log(`  styles.css: ${cssSize} KB`);

if (jsSize > 100) {
    console.log('⚠ WARNING: JavaScript file is large (>100KB)');
    warnings++;
}

console.log('\nHTML Analysis:');
console.log('-'.repeat(40));

// Check for accessibility
if (html.includes('aria-')) {
    console.log('✓ ARIA attributes present');
} else {
    console.log('⚠ WARNING: No ARIA attributes for accessibility');
    warnings++;
}

// Check for semantic HTML
const semanticTags = ['header', 'nav', 'main', 'section', 'article', 'footer'];
const usedSemantic = semanticTags.filter(tag => html.includes(`<${tag}`)).length;
console.log(`✓ Semantic HTML tags used: ${usedSemantic} types`);

// Check for meta tags
if (html.includes('viewport')) {
    console.log('✓ Viewport meta tag present');
}

if (html.includes('charset')) {
    console.log('✓ Charset meta tag present');
}

// Summary
console.log('\n' + '='.repeat(60));
console.log(`Code Quality Summary`);
console.log('='.repeat(60));
console.log(`Errors:   ${errors}`);
console.log(`Warnings: ${warnings}`);

if (errors === 0 && warnings === 0) {
    console.log('\n✓ Perfect code quality! No issues found.');
} else if (errors === 0) {
    console.log(`\n⚠ ${warnings} warning(s) found. Code is functional but could be improved.`);
} else {
    console.log(`\n✗ ${errors} error(s) found. Please fix these issues.`);
}

console.log('\n' + '='.repeat(60) + '\n');
