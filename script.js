document.addEventListener("DOMContentLoaded", () => {
  // --- Contact Form Modal Logic ---
  const contactModal = document.getElementById("contactModal");
  // Select all elements that should open the modal
  const contactLinks = document.querySelectorAll(
    ".contact-link a, .btn-primary[href='#contact-us']"
  );
  const closeButton = document.querySelector(
    ".contact-modal-content .close-button"
  );

  // Function to open the modal
  function openContactModal(event) {
    event.preventDefault(); // Prevent default link behavior
    contactModal.style.display = "flex"; // Use flex to center
    document.body.style.overflow = "hidden"; // Prevent scrolling behind modal
    contactModal.classList.add("active"); // Add active class for transitions
  }

  // Add click listeners to all contact links
  contactLinks.forEach((link) => {
    link.addEventListener("click", openContactModal);
  });

  // Function to close the modal
  function closeContactModal() {
    contactModal.classList.remove("active"); // Remove active class for transitions
    // Delay hiding display until transition completes
    contactModal.addEventListener("transitionend", function handler() {
      if (!contactModal.classList.contains("active")) {
        contactModal.style.display = "none";
        document.body.style.overflow = ""; // Restore scrolling
      }
      contactModal.removeEventListener("transitionend", handler);
    });
  }

  // Close button functionality
  if (closeButton) {
    closeButton.addEventListener("click", closeContactModal);
  }

  // Close if clicking outside the modal content
  if (contactModal) {
    contactModal.addEventListener("click", (event) => {
      if (event.target === contactModal) {
        closeContactModal();
      }
    });
  }

  // --- CLIENT-SIDE JAVASCRIPT FOR FORM SUBMISSION (WILL NOT SEND TO WHATSAPP/GMAIL DIRECTLY) ---
  const contactForm = document.getElementById("contactForm");
  const formMessage = document.getElementById("form-message");

  if (contactForm) {
    // contactForm.addEventListener("submit", function (event) {
    //   event.preventDefault(); // Prevent default form submission

    //   const firstName = document.getElementById("firstName").value;
    //   const lastName = document.getElementById("lastName").value;
    //   const email = document.getElementById("email").value;
    //   const mobileNumber = document.getElementById("mobileNumber").value;

    //   const message = `Name: ${firstName} ${lastName}\nEmail: ${email}\nMobile: ${mobileNumber}`;

    //   // Simulate sending to WhatsApp (opens WhatsApp chat with pre-filled message)
    //   // IMPORTANT: Replace '919943712038' with your actual WhatsApp number including country code.
    //   window.open(
    //     `https://wa.me/919943712038?text=${encodeURIComponent(message)}`,
    //     "_blank"
    //   );

    //   // Simulate sending to Gmail (opens email client with pre-filled subject/body)
    //   // IMPORTANT: Replace 'contact@jpsolutionz.com' with your actual email address.
    //   window.location.href = `jpsolutionz.com@gmail.com?subject=New Contact Form Submission&body=${encodeURIComponent(
    //     message
    //   )}`;

    //   // Provide user feedback
    //   formMessage.textContent =
    //     "Your message has been submitted. We will get back to you shortly.";
    //   formMessage.style.color = "green"; // Set color for success
    //   formMessage.style.display = "block";

    //   // Clear the form after submission
    //   this.reset();
    // });
    // Replace previous submit function with this
    contactForm.addEventListener("submit", function (event) {
      event.preventDefault();

      const firstName = document.getElementById("firstName").value;
      const lastName = document.getElementById("lastName").value;
      const email = document.getElementById("email").value;
      const mobileNumber = document.getElementById("mobileNumber").value;

      const fullName = `${firstName} ${lastName}`;

      emailjs
        .send("service_4g24iik", "template_moey015", {
          from_name: fullName,
          email: email,
          phone: mobileNumber,
        })
        .then(() => {
          formMessage.textContent =
            "Your message has been submitted successfully.";
          formMessage.style.color = "green";
          formMessage.style.display = "block";
          contactForm.reset();
        })
        .catch((error) => {
          formMessage.textContent = "Something went wrong. Please try again.";
          formMessage.style.color = "red";
          formMessage.style.display = "block";
          console.error("EmailJS error:", error);
        });
    });
  }

  // --- Gallery Fade-in Animation ---
  const galleryBoxes = document.querySelectorAll(".gallery .box");

  const fadeInObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          // Add 'fade-in' class to trigger CSS animation
          entry.target.classList.add("fade-in");
          observer.unobserve(entry.target); // Stop observing once animated
        }
      });
    },
    {
      threshold: 0.2, // Trigger when 20% of the item is visible
    }
  );

  galleryBoxes.forEach((box) => {
    fadeInObserver.observe(box);
  });

  // --- Testimonials Fade-in Animation ---
  const testimonialBoxes = document.querySelectorAll(".testimonials .box");

  const testimonialObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("fade-in"); // Using 'fade-in' for testimonials too
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.3,
    }
  );

  testimonialBoxes.forEach((box) => {
    testimonialObserver.observe(box);
  });

  // --- Services Fade-in Animation ---
  const serviceBoxes = document.querySelectorAll(".services .box");

  const serviceObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("fade-in"); // Using 'fade-in' for services too
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.3,
    }
  );

  serviceBoxes.forEach((box) => {
    serviceObserver.observe(box);
  });

  // --- Slider JavaScript ---
  const sliderList = document.querySelector(".landing .slider .list");
  const prevButton = document.getElementById("prev");
  const nextButton = document.getElementById("next");
  const items = document.querySelectorAll(".landing .slider .list .item");
  const totalItems = items.length;
  let currentIndex = 0;
  let slideInterval;

  function updateSlider() {
    if (sliderList && items[currentIndex]) {
      sliderList.style.transform = `translateX(${-currentIndex * 100}%)`;
    }
  }

  function nextSlide() {
    currentIndex = (currentIndex + 1) % totalItems;
    updateSlider();
  }

  function prevSlide() {
    currentIndex = (currentIndex - 1 + totalItems) % totalItems;
    updateSlider();
  }

  function startAutoSlide() {
    stopAutoSlide(); // Clear any existing interval before starting a new one
    slideInterval = setInterval(nextSlide, 5000); // Change slide every 5 seconds
  }

  function stopAutoSlide() {
    clearInterval(slideInterval);
  }

  if (nextButton) {
    nextButton.addEventListener("click", () => {
      stopAutoSlide();
      nextSlide();
      startAutoSlide();
    });
  }

  if (prevButton) {
    prevButton.addEventListener("click", () => {
      stopAutoSlide();
      prevSlide();
      startAutoSlide();
    });
  }

  startAutoSlide(); // Start auto-slide when the page loads

  const slider = document.querySelector(".landing .slider");
  if (slider) {
    slider.addEventListener("mouseenter", stopAutoSlide);
    slider.addEventListener("mouseleave", startAutoSlide);
  }

  // --- "Other Links" MegaMenu JavaScript ---
  const otherLinksItem = document.querySelector(".other-links-item");
  const megaMenu = document.querySelector(".mega-menu");

  if (otherLinksItem && megaMenu) {
    otherLinksItem.addEventListener("click", function (e) {
      if (e.target.closest("a") === otherLinksItem.querySelector("a")) {
        e.preventDefault();
        megaMenu.classList.toggle("active");
      }
    });

    document.addEventListener("click", function (e) {
      if (
        !otherLinksItem.contains(e.target) &&
        !megaMenu.contains(e.target) && // Ensure click outside mega-menu also closes it
        megaMenu.classList.contains("active")
      ) {
        megaMenu.classList.remove("active");
      }
    });
  }

  // --- FAQ Accordion JavaScript ---
  document.querySelectorAll(".faq .question").forEach((question) => {
    question.addEventListener("click", () => {
      const answer = question.nextElementSibling;
      const icon = question.querySelector("i");

      answer.classList.toggle("active");

      icon.classList.toggle("fa-angle-up");
      icon.classList.toggle("fa-angle-down");
    });
  });
});

document.addEventListener("DOMContentLoaded", () => {
  const scrollWrapper = document.querySelector(".clients-scroll-wrapper");

  function infiniteScrollClients() {
    if (!scrollWrapper) return;

    const items = scrollWrapper.querySelectorAll(".client-item");
    const itemCount = items.length;

    // Clone all items to the end
    items.forEach((item) => {
      const clone = item.cloneNode(true);
      scrollWrapper.appendChild(clone);
    });

    let scrollAmount = 1;

    setInterval(() => {
      scrollWrapper.scrollLeft += scrollAmount;

      // If we've reached the original content + clones
      if (scrollWrapper.scrollLeft >= scrollWrapper.scrollWidth / 2) {
        scrollWrapper.scrollLeft = 0; // Reset to start smoothly
      }
    }, 20); // Adjust speed here
  }

  infiniteScrollClients();
});
