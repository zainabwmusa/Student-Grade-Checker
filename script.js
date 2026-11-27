function checkGrade() {
  let score = Number(document.querySelector("#score").value);

  let result = document.querySelector("#result");

  if (score < 0 || score > 100 || score == " ") {
    result.textContent = "Enter a valid score 😒";
    result.style.color = "red";
  } else if (score >= 70) {
    result.textContent = "Grade A - Excellent 💫✨";
    result.style.color = "green";
  } else if (score >= 60) {
    result.textContent = "Grade B - Very Good! 👍";
    result.style.color = "orange";
  } else if (score >= 50) {
    result.textContent = "Grade C - Good! 🙂";
    result.style.color = "orange";
  } else if (score >= 45) {
    result.textContent = "Grade D - Pass! 💫✨";
    result.style.color = "orange";
  } else {
    result.textContent = "Fail!";
    result.style.color = "red";
  }
}
