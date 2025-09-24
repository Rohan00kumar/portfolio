// Detect reduced motion preference
const prefersReducedMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)"
);

// Apply reduced motion settings if preferred
function handleReducedMotion() {
  const animatedElements = document.querySelectorAll(".card, [data-aos]");
  if (prefersReducedMotion.matches) {
    animatedElements.forEach((element) => {
      element.style.transition = "none";
      // Remove AOS animations if present
      if (element.hasAttribute("data-aos")) {
        element.removeAttribute("data-aos");
      }
    });
  }
}

// Handle form validation and toast messages
function setupFormValidation() {
  const forms = document.querySelectorAll("form");
  const toastContainer = document.createElement("div");
  toastContainer.className = "toast";
  document.body.appendChild(toastContainer);

  forms.forEach((form) => {
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      let isValid = true;
      const formErrors = [];

      // Remove existing error messages
      form.querySelectorAll(".form-error").forEach((error) => error.remove());

      // Validate required fields
      form.querySelectorAll("[required]").forEach((field) => {
        if (!field.value.trim()) {
          isValid = false;
          const errorDiv = document.createElement("div");
          errorDiv.className = "form-error";
          errorDiv.textContent = `${field.name} is required`;
          field.parentNode.appendChild(errorDiv);
          formErrors.push(`${field.name} is required`);
        }
      });

      // Validate email fields
      form.querySelectorAll('input[type="email"]').forEach((field) => {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (field.value && !emailRegex.test(field.value)) {
          isValid = false;
          const errorDiv = document.createElement("div");
          errorDiv.className = "form-error";
          errorDiv.textContent = "Please enter a valid email address";
          field.parentNode.appendChild(errorDiv);
          formErrors.push("Invalid email address");
        }
      });

      if (isValid) {
        try {
          // Add your form submission logic here

          // Show success toast
          toastContainer.textContent = "Message sent successfully!";
          toastContainer.classList.add("show");

          // Hide toast after 3 seconds
          setTimeout(() => {
            toastContainer.classList.remove("show");
          }, 3000);

          // Reset form
          form.reset();
        } catch (error) {
          console.error("Form submission error:", error);
          toastContainer.textContent = "An error occurred. Please try again.";
          toastContainer.classList.add("show", "error");

          setTimeout(() => {
            toastContainer.classList.remove("show", "error");
          }, 3000);
        }
      }
    });
  });
}

// Initialize accessibility features
document.addEventListener("DOMContentLoaded", () => {
  handleReducedMotion();
  setupFormValidation();

  // Listen for changes in motion preference
  prefersReducedMotion.addEventListener("change", handleReducedMotion);

  // Handle navigation button states
  const navButton = document.querySelector(".nav-button");
  if (navButton) {
    navButton.addEventListener("click", () => {
      const isExpanded = navButton.getAttribute("aria-expanded") === "true";
      navButton.setAttribute("aria-expanded", !isExpanded);
    });
  }
});
