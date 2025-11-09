    // Navbar toggle
    function toggleMenu() {
      const navLinks = document.getElementById("navLinks");
      navLinks.classList.toggle("active");
    }
  // Highlight current page link automatically
  const currentPage = window.location.pathname.split("/").pop();
  const navLinks = document.querySelectorAll(".nav-links a");

  navLinks.forEach(link => {
    if (link.getAttribute("href") === currentPage) {
      link.classList.add("active");
    }
  });

    // Open modals
    function openLogin() {
      document.getElementById("loginModal").style.display = "flex";
    }

    function openSignup() {
      document.getElementById("signupModal").style.display = "flex";
    }

    // Switch modals
    function switchToSignup() {
      document.getElementById("loginModal").style.display = "none";
      document.getElementById("signupModal").style.display = "flex";
    }

    function switchToLogin() {
      document.getElementById("signupModal").style.display = "none";
      document.getElementById("loginModal").style.display = "flex";
    }

    // Close modals
    function closeModal() {
      document.getElementById("loginModal").style.display = "none";
      document.getElementById("signupModal").style.display = "none";
    }

    // Close modal when clicking outside
    window.onclick = function(event) {
      if (event.target.classList.contains('modal')) {
        closeModal();
      }
    }

    function goToLoginPage() {
    window.location.href = "newindex.html"; // 👈 Replace with your login success page
  }

  function goToSignupPage() {
    window.location.href = "newindex.html"; // 👈 Replace with your signup success page
  }

  const slider = document.querySelector('.image-slider');
  const clone = slider.innerHTML;
  slider.innerHTML += clone; // duplicate slides for infinite effect















