const hmBrandsSlider = new Swiper(".hm-brands-slider .swiper", {
  direction: "horizontal",
  loop: false,
  slidesPerView: 1,
  spaceBetween: 16,
  navigation: {
    nextEl: ".swiper-button-next",
    prevEl: ".swiper-button-prev",
  },
  breakpoints: {
    225: {
      slidesPerView: 2,
    },
    325: {
      slidesPerView: 3,
      spaceBetween: 10,
    },
    425: {
      slidesPerView: 4,
      spaceBetween: 10,
    },
    525: {
      slidesPerView: 5,
      spaceBetween: 10,
    },
    625: {
      slidesPerView: 6,
      spaceBetween: 10,
    },
    725: {
      slidesPerView: 7,
      spaceBetween: 10,
    },
    825: {
      slidesPerView: 8,
      spaceBetween: 10,
    },
    925: {
      slidesPerView: 9,
      spaceBetween: 10,
    },
    1025: {
      slidesPerView: 10,
      spaceBetween: 16,
    },
    1125: {
      slidesPerView: 11,
      spaceBetween: 16,
    },
    1325: {
      slidesPerView: 12,
      spaceBetween: 16,
    },
    1425: {
      slidesPerView: 13,
      spaceBetween: 16,
    },
    1525: {
      slidesPerView: 14,
      spaceBetween: 16,
    },
  },
});
