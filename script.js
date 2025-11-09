document.addEventListener("DOMContentLoaded", () => {
    const loginForm = document.getElementById("loginForm");
    const signupForm = document.getElementById("signupForm");
    const logoutBtn = document.getElementById("logoutBtn");
  
    // ----- SIGN UP -----
    if (signupForm) {
      signupForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const email = signupForm.querySelector('input[type="email"]').value;
        const password = signupForm.querySelector('input[type="password"]').value;
  
        // Save user data (demo only)
        localStorage.setItem("userEmail", email);
        localStorage.setItem("userPassword", password);
        localStorage.setItem("isLoggedIn", "true");
  
        alert("Account created successfully!");
        window.location.href = "home.html"; // Redirect to home page after sign-up
      });
    }
    
  
    // ----- LOGIN -----
    if (loginForm) {
      loginForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const email = loginForm.querySelector('input[type="email"]').value;
        const password = loginForm.querySelector('input[type="password"]').value;
  
        const storedEmail = localStorage.getItem("userEmail");
        const storedPassword = localStorage.getItem("userPassword");
  
        if (email === storedEmail && password === storedPassword) {
          localStorage.setItem("isLoggedIn", "true");
          alert("Login successful!");
          window.location.href = "home.html";
        } else {
          alert("Invalid email or password!");
        }
      });
    }
  
    // ----- LOGOUT -----
    if (logoutBtn) {
      logoutBtn.addEventListener("click", () => {
        localStorage.removeItem("isLoggedIn");
        alert("You have been logged out.");
        window.location.href = "index.html";
      });
    }
  
    // ----- PROTECT HOME PAGE -----
    if (window.location.pathname.includes("home.html")) {
      const isLoggedIn = localStorage.getItem("isLoggedIn");
      if (isLoggedIn !== "true") {
        alert("Please log in first!");
        window.location.href = "index.html";
      }
    }
  });
  