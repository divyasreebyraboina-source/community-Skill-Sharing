document.addEventListener("DOMContentLoaded", () => {
  const questions = document.querySelectorAll(".faq-question");

  questions.forEach((question) => {
    question.addEventListener("click", () => {
      const answer = question.nextElementSibling;

      // Toggle visibility
      answer.classList.toggle("active");

      // Change button text/icon
      if (answer.classList.contains("active")) {
        answer.style.display = "block";
        question.textContent = "🔽 " + question.textContent.slice(2); // down arrow
      } else {
        answer.style.display = "none";
        question.textContent = "🔹 " + question.textContent.slice(2); // bullet
      }
    });

    // Hide answers by default
    question.nextElementSibling.style.display = "none";
  });
});
