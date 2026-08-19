const passwordInput = document.getElementById("password");
const lengthInput = document.getElementById("length");
const lengthValue = document.getElementById("lengthValue");

const uppercaseCheckbox = document.getElementById("uppercase");
const lowercaseCheckbox = document.getElementById("lowercase");
const numbersCheckbox = document.getElementById("numbers");
const symbolsCheckbox = document.getElementById("symbols");

const generateBtn = document.getElementById("generateBtn");
const copyBtn = document.getElementById("copyBtn");

const uppercaseChars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const lowercaseChars = "abcdefghijklmnopqrstuvwxyz";
const numberChars = "0123456789";
const symbolChars = "!@#$%^&*()_+{}[]<>?";

lengthInput.addEventListener("input", () => {
    lengthValue.textContent = lengthInput.value;
});

function getRandomCharacter(characters) {
    const randomIndex = Math.floor(Math.random() * characters.length);
    return characters[randomIndex];
}

function shufflePassword(password) {
    return password
        .split("")
        .sort(() => Math.random() - 0.5)
        .join("");
}

function generatePassword() {

    const length = Number(lengthInput.value);

    let characters = "";
    let passwordCharacters = [];

    if (uppercaseCheckbox.checked) {
        characters += uppercaseChars;
        passwordCharacters.push(getRandomCharacter(uppercaseChars));
    }

    if (lowercaseCheckbox.checked) {
        characters += lowercaseChars;
        passwordCharacters.push(getRandomCharacter(lowercaseChars));
    }

    if (numbersCheckbox.checked) {
        characters += numberChars;
        passwordCharacters.push(getRandomCharacter(numberChars));
    }

    if (symbolsCheckbox.checked) {
        characters += symbolChars;
        passwordCharacters.push(getRandomCharacter(symbolChars));
    }

    if (characters.length === 0) {
        alert("Please select at least one character type.");
        passwordInput.value = "";
        return;
    }

    if (length < passwordCharacters.length) {
        alert(
            `Password length must be at least ${passwordCharacters.length}.`
        );
        return;
    }

    while (passwordCharacters.length < length) {
        passwordCharacters.push(getRandomCharacter(characters));
    }

    const password = shufflePassword(passwordCharacters.join(""));

    passwordInput.value = password;
}

generateBtn.addEventListener("click", generatePassword);

copyBtn.addEventListener("click", async () => {

    if (passwordInput.value === "") {
        alert("Generate a password first.");
        return;
    }

    try {
        await navigator.clipboard.writeText(passwordInput.value);
        alert("Password copied!");
    } catch (error) {
        alert("Unable to copy password.");
    }
});

generatePassword();