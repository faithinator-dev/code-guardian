const express = require('express');
const bodyParser = require('body-parser');
const path = require('path');

const app = express();
const port = 3001;

// Middleware
app.set('view engine', 'ejs');
app.use(express.static(path.join(__dirname, 'public')));
app.use(bodyParser.urlencoded({ extended: true }));

// Simulated Code Analysis Function
function analyzeCode(code) {
    const issues = [];
    
    // Check for console.log
    if (code.includes('console.log')) {
        issues.push({ type: 'Warning', message: 'Avoid using console.log in production code.' });
    }
    
    // Check for var
    if (code.includes('var ')) {
        issues.push({ type: 'Style', message: 'Use "const" or "let" instead of "var".' });
    }
    
    // Check for long lines
    const lines = code.split('\n');
    lines.forEach((line, index) => {
        if (line.length > 80) {
            issues.push({ type: 'Style', message: `Line ${index + 1} is too long (${line.length} chars).` });
        }
    });

    // Check for empty functions
    if (code.match(/function\s*\w*\s*\(\s*\)\s*\{\s*\}/)) {
        issues.push({ type: 'Quality', message: 'Empty function detected.' });
    }

    return issues;
}

// Routes
app.get('/', (req, res) => {
    res.render('index', { results: null, code: '' });
});

app.post('/analyze', (req, res) => {
    const code = req.body.code;
    const results = analyzeCode(code);
    res.render('index', { results, code });
});

app.listen(port, () => {
    console.log(`CodeGuardian running at http://localhost:${port}`);
});