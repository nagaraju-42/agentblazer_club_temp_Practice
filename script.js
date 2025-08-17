document.addEventListener("DOMContentLoaded", () => {

  // --- Mobile Navigation (Hamburger Menu) Logic ---
  const hamburgerBtn = document.getElementById('hamburger-btn');
  const mainNav = document.getElementById('main-nav');

  if (hamburgerBtn && mainNav) {
    hamburgerBtn.addEventListener('click', () => {
      hamburgerBtn.classList.toggle('is-active');
      mainNav.classList.toggle('is-active');

      // Toggle aria-expanded attribute for accessibility
      const isExpanded = hamburgerBtn.getAttribute('aria-expanded') === 'true';
      hamburgerBtn.setAttribute('aria-expanded', !isExpanded);
    });
  }

  // --- Start of Automatic Slider Logic ---
  const sliderContainer = document.getElementById("events-slider");
  const playPauseBtn = document.getElementById("play-pause-btn");
  const playPauseIcon = document.getElementById("play-pause-icon");
  const nextBtn = document.getElementById("next-btn");
  const prevBtn = document.getElementById("prev-btn");

  if (sliderContainer) {
    let slideInterval;
    let isPlaying = true;

    const getSlideWidth = () => {
        const slide = sliderContainer.querySelector(".slide");
        if (!slide) return 0;
        const slideStyle = window.getComputedStyle(slide);
        const slideMargin = parseFloat(slideStyle.marginRight); 
        const slideGap = parseFloat(window.getComputedStyle(sliderContainer.querySelector('.slider-track')).gap) || 0;
        return slide.clientWidth + (slideMargin || slideGap);
    }

    const slideNext = () => {
      const slideWidth = getSlideWidth();
      if (slideWidth === 0) return;
      const scrollAmount = sliderContainer.scrollLeft + slideWidth;
      // A small tolerance for floating point inaccuracies
      if (scrollAmount >= sliderContainer.scrollWidth - slideWidth - 5) {
        sliderContainer.scrollTo({ left: 0, behavior: "smooth" });
      } else {
        sliderContainer.scrollTo({ left: scrollAmount, behavior: "smooth" });
      }
    };

    const slidePrev = () => {
      const slideWidth = getSlideWidth();
      if (slideWidth === 0) return;
      const scrollAmount = sliderContainer.scrollLeft - slideWidth;
      if (scrollAmount < 0) {
        sliderContainer.scrollTo({ left: sliderContainer.scrollWidth, behavior: "smooth" });
      } else {
        sliderContainer.scrollTo({ left: scrollAmount, behavior: "smooth" });
      }
    };

    const startSlider = () => {
      if (!isPlaying && playPauseBtn) {
        slideInterval = setInterval(slideNext, 4000);
        playPauseIcon.classList.remove("fa-play");
        playPauseIcon.classList.add("fa-pause");
        playPauseBtn.setAttribute("aria-label", "Pause Slider");
        isPlaying = true;
      }
    };

    const stopSlider = () => {
      if (isPlaying) {
        clearInterval(slideInterval);
        if (playPauseBtn) {
            playPauseIcon.classList.remove("fa-pause");
            playPauseIcon.classList.add("fa-play");
            playPauseBtn.setAttribute("aria-label", "Play Slider");
        }
        isPlaying = false;
      }
    };

    // --- Event Listeners for Slider ---
    if (playPauseBtn) {
        playPauseBtn.addEventListener("click", () => {
          if (isPlaying) {
            stopSlider();
          } else {
            startSlider();
          }
        });
    }
    if (nextBtn) {
        nextBtn.addEventListener("click", () => {
          stopSlider(); 
          slideNext();
        });
    }
    if (prevBtn) {
        prevBtn.addEventListener("click", () => {
          stopSlider(); 
          slidePrev();
        });
    }

    // Initial start of the slider
    if (isPlaying) {
        slideInterval = setInterval(slideNext, 4000);
    }
  }

  // --- End of Automatic Slider Logic ---

  // Contact form validation 
  const contactForm = document.querySelector(".contact-form");
  if(contactForm){
    contactForm.addEventListener("submit",(ev)=>{
      ev.preventDefault();
      const nameInput = contactForm.querySelector("#name");
      if (nameInput && nameInput.value.trim() !== "") {
          alert(`Thank you ${nameInput.value.trim()}! Your application has been submitted.`);
          contactForm.reset();
      } else {
          alert("Please fill in all required fields.");
      }
    });
  }
});
