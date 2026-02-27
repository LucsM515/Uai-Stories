document.addEventListener("DOMContentLoaded", () => {

  const allCarousels = document.querySelectorAll(".cards");

  function createCarousel(container) {

    const cards = container.querySelectorAll(".card");

    let index = 0;
    let interval = null;

    function startCarousel() {
      if (interval) return;

      interval = setInterval(() => {
        index++;
        if (index >= cards.length) index = 0;

        container.scrollTo({
          left: cards[index].offsetLeft,
          behavior: "smooth"
        });

      }, 4000);
    }

    function stopCarousel() {
      clearInterval(interval);
      interval = null;
    }

    function checkScreen() {
      if (window.innerWidth <= 768) {
        startCarousel();
      } else {
        stopCarousel();
      }
    }

    checkScreen();
    window.addEventListener("resize", checkScreen);
  }


  allCarousels.forEach(carousel => {
    createCarousel(carousel);
  });

});