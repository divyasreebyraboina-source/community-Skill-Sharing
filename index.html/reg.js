document.addEventListener("DOMContentLoaded", () => {
  const form = document.querySelector(".reg-form");

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();
    const phone = document.getElementById("phn").value.trim();
    const address = document.getElementById("add").value.trim();

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      alert("❌ Please enter a valid email address.");
      return;
    }

    // Password validation
    const passwordRegex =
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/;
    if (!passwordRegex.test(password)) {
      alert(
        "❌ Password must be at least 8 characters and include uppercase, lowercase, number, and special character."
      );
      return;
    }

    if (phone.length < 10) {
      alert("❌ Phone number must be at least 10 digits.");
      return;
    }

    // Save user
    localStorage.setItem(
      "user",
      JSON.stringify({ email, password, phone, address })
    );

    alert("✅ Registration successful! Redirecting to home page...");
    window.location.href = "home.html";
  });
});
