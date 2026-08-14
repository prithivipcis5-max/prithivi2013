// Grab DOM elements
const passwordDisplay = document.getElementById('password-display');
const copyBtn = document.getElementById('copy-btn');
const lengthSlider = document.getElementById('length-slider');
const lengthVal = document.getElementById('length-val');
const uppercaseCheck = document.getElementById('uppercase');
const lowercaseCheck = document.getElementById('lowercase');
const numbersCheck = document.getElementById('numbers');
const symbolsCheck = document.getElementById('symbols');
const generateBtn = document.getElementById('generate-btn');
const strengthBar = document.getElementById('strength-bar');
const strengthLabel = document.getElementById('strength-label');

// Character sets
const uppercaseChars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const lowercaseChars = 'abcdefghijklmnopqrstuvwxyz';
const numberChars = '0123456789';
const symbolChars = '!@#$%^&*()_+~`|}{[]:;?><,./-=';

// Update length display text dynamically when slider moves
lengthSlider.addEventListener('input', () => {
    lengthVal.textContent = lengthSlider.value;
});

// Generate password function
function generatePassword() {
    let allowedChars = '';
    let generatedPassword = '';

    if (uppercaseCheck.checked) allowedChars += uppercaseChars;
    if (lowercaseCheck.checked) allowedChars += lowercaseChars;
    if (numbersCheck.checked) allowedChars += numberChars;
    if (symbolsCheck.checked) allowedChars += symbolChars;

    // Handle case where user unchecks all boxes
    if (allowedChars === '') {
        passwordDisplay.value = '';
        updateStrengthMeter(0);
        return;
    }

    const passwordLength = parseInt(lengthSlider.value);
    
    for (let i = 0; i < passwordLength; i++) {
        const randomIndex = Math.floor(Math.random() * allowedChars.length);
        generatedPassword += allowedChars[randomIndex];
    }

    passwordDisplay.value = generatedPassword;
    calculateStrength(generatedPassword, passwordLength);
}

// Check strength of the password
function calculateStrength(password, length) {
    let score = 0;
    
    if (length >= 8) score++;
    if (length >= 14) score++;
    if (/[A-Z]/.test(password)) score++;
    if (/[a-z]/.test(password)) score++;
    if (/[0-9]/.test(password)) score++;
    if (/[^A-Za-z0-9]/.test(password)) score++;

    updateStrengthMeter(score);
}

// Update the strength UI bar
function updateStrengthMeter(score) {
    let width = '0%';
    let color = '#334155';
    let text = 'Empty';

    if (score > 0 && score <= 2) {
        width = '33%';
        color = '#ef4444'; // Red
        text = 'Weak 🔴';
    } else if (score > 2 && score <= 4) {
        width = '66%';
        color = '#f59e0b'; // Orange/Yellow
        text = 'Medium 🟡';
    } else if (score > 4) {
        width = '100%';
        color = '#22c55e'; // Green
        text = 'Strong ✅';
    }

    strengthBar.style.width = width;
    strengthBar.style.backgroundColor = color;
    strengthLabel.textContent = text;
    strengthLabel.style.color = color;
}

// Copy to clipboard functionality
copyBtn.addEventListener('click', () => {
    if (!passwordDisplay.value) return;
    
    navigator.clipboard.writeText(passwordDisplay.value);
    const originalText = copyBtn.textContent;
    copyBtn.textContent = 'Copied!';
    copyBtn.style.backgroundColor = '#22c55e';
    
    setTimeout(() => {
        copyBtn.textContent = originalText;
        copyBtn.style.backgroundColor = '#38bdf8';
    }, 2000);
});

// Event listeners
generateBtn.addEventListener('click', generatePassword);

// Automatically generate one on page load
window.onload = generatePassword;
