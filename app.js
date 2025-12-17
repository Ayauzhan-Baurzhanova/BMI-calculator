const express = require('express');
const path = require('path');
const app = express();
const PORT = 3000;

// Importing modules. require() is node.js way to import modules. path is a build in node.js path module that does all 
// the file and directory paths

// Middleware converts form data to js objects
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Serve static files (CSS)
app.use(express.static(path.join(__dirname, 'public')));

// GET route - Render the form
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'views', 'index.html'));
});

// POST route - Calculate BMI
app.post('/calculate-bmi', (req, res) => {
    try {
        const weight = parseFloat(req.body.weight);
        const height = parseFloat(req.body.height);
        
        // Validate inputs
        if (isNaN(weight) || isNaN(height) || weight <= 0 || height <= 0) {
            return res.send(`
                <!DOCTYPE html>
                <html>
                <head>
                    <link rel="stylesheet" href="/style.css">
                </head>
                <body>
                    <div class="container">
                        <h1>BMI Calculator</h1>
                        <div class="error">Error: Please enter valid positive numbers for weight and height!</div>
                        <a href="/" class="back-btn">Go Back</a>
                    </div>
                </body>
                </html>
            `);
        }
        
        // Calculate BMI
        const bmi = weight / (height * height);
        
        // Determine category
        let category = '';
        let color = '';
        
        if (bmi < 18.5) {
            category = 'Underweight';
            color = 'blue';
        } else if (bmi >= 18.5 && bmi < 24.9) {
            category = 'Normal weight';
            color = 'green';
        } else if (bmi >= 25 && bmi < 29.9) {
            category = 'Overweight';
            color = 'yellow';
        } else {
            category = 'Obese';
            color = 'red';
        }
        
        // Send response with result
        res.send(`
            <!DOCTYPE html>
            <html>
            <head>
                <link rel="stylesheet" href="/style.css">
            </head>
            <body>
                <div class="container">
                    <h1>BMI Calculator - Result</h1>
                    <div class="result">
                        <h2>Your BMI Result:</h2>
                        <div class="bmi-value ${color}">
                            ${bmi.toFixed(2)}
                        </div>
                        <div class="category ${color}">
                            Category: ${category}
                        </div>
                        <p class="interpretation">
                            <strong>Interpretation:</strong><br>
                            • Underweight: BMI < 18.5<br>
                            • Normal weight: 18.5 - 24.9<br>
                            • Overweight: 25 - 29.9<br>
                            • Obese: BMI ≥ 30
                        </p>
                    </div>
                    <a href="/" class="back-btn">Calculate Another BMI</a>
                </div>
            </body>
            </html>
        `);
        
    } catch (error) {
        res.status(500).send('Server error');
    }
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
    console.log('Press Ctrl+C to stop the server');
});