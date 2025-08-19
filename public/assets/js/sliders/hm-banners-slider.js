const hmBannersSlider2 = new Swiper(".hm-banners-slider .swiper-bottom", {
  direction: "horizontal",
  loop: false,
  slidesPerView: 1,
  spaceBetween: 16,
  centerInsufficientSlides: true,
  watchSlidesProgress: true,
  pagination: {
    el: ".swiper-pagination",
  },
  breakpoints: {
    1025: {
      slidesPerView: 3,
    },
    1125: {
      slidesPerView: 4,
    },
    1225: {
      slidesPerView: 5,
    },
    1325: {
      slidesPerView: 6,
    },
    1425: {
      slidesPerView: 7,
    },
    1525: {
      slidesPerView: 8,
    },
  },
});
const hmBannersSlider = new Swiper(".hm-banners-slider .swiper-top", {
  direction: "horizontal",
  loop: false,
  slidesPerView: 1,
  thumbs: {
    swiper: hmBannersSlider2,
  },
});
