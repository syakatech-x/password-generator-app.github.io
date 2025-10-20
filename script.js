const passwordBox = document.querySelector("#generator-password input");
const copyPasswordBtn = document.querySelector("#generator-password img");
const generateBtn = document.getElementById("generate-button");
const len = 12;

const upperCase = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const lowerCase = "abcdefghijklmnopqrstuvwxyz";
const numbers = "0123456789";
const symbols = "@#$_&()/!?{}[]";

const allChars = upperCase + lowerCase + numbers + symbols;

generateBtn.addEventListener("click",() => {
  let password = '';
  password += upperCase[Math.floor(Math.random() * upperCase.length)];
  password += lowerCase[Math.floor(Math.random() * lowerCase.length)];
  password += numbers[Math.floor(Math.random() * numbers.length)];
  password += symbols[Math.floor(Math.random() * symbols.length)];
  
  while (len > password.length) {
    password += allChars[Math.floor(Math.random() * allChars.length)];
  }
  passwordBox.value = password;
});

copyPasswordBtn.addEventListener("click", () => {
  passwordBox.select();
  document.execCommand("copy");
});
console.log(document);