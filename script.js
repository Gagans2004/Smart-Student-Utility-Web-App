function toggleDarkMode() {
  document.body.classList.toggle("dark-mode");
  localStorage.setItem(
    "theme",
    document.body.classList.contains("dark-mode") ? "dark" : "light"
  );
}

window.onload = () => {
  if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark-mode");
  }
};

function validateLogin() {
  const username = document.getElementById("username").value.trim();
  const password = document.getElementById("password").value.trim();
  const resultDiv = document.getElementById("loginResult");

  if (!username || !password) {
    showResult(resultDiv, "⚠ Please fill all fields", "fail");
    return;
  }

  if (username === "admin" && password === "12345") {
    showResult(resultDiv, "✅ Login Successful", "success");
  } else {
    showResult(resultDiv, "❌ Invalid Credentials", "fail");
    shakeCard(resultDiv);
  }
}

function resetLogin() {
  document.getElementById("username").value = "";
  document.getElementById("password").value = "";
  clearResult("loginResult");
}

function calculateGrade() {
  const name = document.getElementById("studentName").value.trim();
  const marks = ["sub1","sub2","sub3","sub4","sub5"].map(
    (id) => Number(document.getElementById(id).value) || 0
  );

  if (!name) {
    alert("Enter student name");
    return;
  }

  const total = marks.reduce((a, b) => a + b, 0);
  const avg = total / marks.length;

  let grade = "";
  let emoji = "";

  if (avg >= 90) { grade = "A+"; emoji = "🏆"; }
  else if (avg >= 75) { grade = "A"; emoji = "🎯"; }
  else if (avg >= 60) { grade = "B"; emoji = "👍"; }
  else if (avg >= 50) { grade = "C"; emoji = "⚠"; }
  else { grade = "Fail"; emoji = "❌"; }

  const result = `
    <strong>${emoji} ${name}</strong><br>
    Total: ${total} / 500<br>
    Average: ${avg.toFixed(2)}<br>
    Grade: <span class="badge">${grade}</span>
  `;

  showResult(document.getElementById("gradeResult"), result, "success");
}

function resetGrade() {
  ["studentName","sub1","sub2","sub3","sub4","sub5"].forEach(
    (id) => (document.getElementById(id).value = "")
  );
  clearResult("gradeResult");
}

function updateCharCount() {
  const word = document.getElementById("palindromeInput").value;
  document.getElementById("charCounter").textContent = `Characters: ${word.length}`;
}

function checkPalindrome() {
  const word = document.getElementById("palindromeInput")
    .value.toLowerCase().replace(/\s/g, "");

  if (!word) {
    alert("Enter a word");
    return;
  }

  const reversed = word.split("").reverse().join("");
  const resultDiv = document.getElementById("palindromeResult");

  if (word === reversed) {
    showResult(resultDiv, `🔁 "${word}" is a Palindrome`, "success");
  } else {
    showResult(resultDiv, `❌ "${word}" is NOT a Palindrome`, "fail");
  }
}

function resetPalindrome() {
  document.getElementById("palindromeInput").value = "";
  document.getElementById("charCounter").textContent = "Characters: 0";
  clearResult("palindromeResult");
}

function analyzeNumber() {
  const input = document.getElementById("numberInput").value;

  if (input === "") {
    alert("Enter a number");
    return;
  }

  const num = Number(input);
  const evenOdd = num % 2 === 0 ? "Even" : "Odd";
  const sign = num > 0 ? "Positive" : num < 0 ? "Negative" : "Zero";

  let output = `
    <strong>Number:</strong> ${num}<br>
    <strong>Type:</strong> ${evenOdd}<br>
    <strong>Sign:</strong> ${sign}<br>
  `;

  if (num > 0 && num <= 20) {
    let fact = 1;
    for (let i = 1; i <= num; i++) fact *= i;
    output += `<strong>Factorial:</strong> ${fact}<br>`;
  }

  if (num > 0) {
    const list = Array.from({ length: num }, (_, i) => i + 1).join(", ");
    output += `<div class="numbers-list">${list}</div>`;
  }

  showResult(document.getElementById("numberResult"), output, "success");
}

function resetNumber() {
  document.getElementById("numberInput").value = "";
  clearResult("numberResult");
}

function showResult(element, message, type) {
  element.innerHTML = message;
  element.classList.add("show");

  element.style.opacity = "0";
  setTimeout(() => {
    element.style.opacity = "1";
    element.style.transition = "0.4s";
  }, 50);

  element.style.color = type === "success" ? "#2ecc71" : "#e74c3c";
}

function clearResult(id) {
  const el = document.getElementById(id);
  el.classList.remove("show");
  el.innerHTML = "";
}

function shakeCard(el) {
  el.style.animation = "shake 0.4s";
  setTimeout(() => {
    el.style.animation = "";
  }, 400);
}