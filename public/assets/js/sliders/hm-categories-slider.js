const hmCategoriesSlider = new Swiper(".hm-categories-slider .swiper", {
  direction: "horizontal",
  loop: false,
  slidesPerView: 1,
  spaceBetween: 30,
  breakpoints: {
    525: {
      slidesPerView: 2,
    },
    725: {
      slidesPerView: 3,
    },
    925: {
      slidesPerView: 4,
    },
    1125: {
      slidesPerView: 5,
    },
  },
});
