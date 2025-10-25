document.addEventListener("DOMContentLoaded", () => {
  const form = document.querySelector(".login-form");

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    const email = document.getElementById("loginEmail").value.trim();
    const password = document.getElementById("loginPassword").value.trim();
    const role = document.querySelector("input[name='role']:checked");

    if (!role) {
      alert("❌ Please select Work or Hire before logging in.");
      return;
    }

    const storedUser = JSON.parse(localStorage.getItem("user"));

    if (!storedUser) {
      alert("❌ No user found. Please register first!");
      return;
    }

    if (email === storedUser.email && password === storedUser.password) {
      alert(`✅ Login successful as ${role.value}! Redirecting...`);
      window.location.href = "home.html";
    } else {
      alert("❌ Invalid email or password. Try again.");
    }
  });
});
