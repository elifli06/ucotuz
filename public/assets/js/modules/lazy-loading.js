function lazyLoadImages() {
  document.addEventListener("DOMContentLoaded", function () {
    const lazyImages = [].slice.call(document.querySelectorAll("img.lazy"));

    function lazyLoadImage(image) {
      if ("IntersectionObserver" in window) {
        const lazyImageObserver = new IntersectionObserver(function (
          entries,
          observer
        ) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              const lazyImage = entry.target;
              lazyImage.src = lazyImage.dataset.src;
              lazyImage.classList.remove("lazy");
              lazyImageObserver.unobserve(lazyImage);
            }
          });
        });

        lazyImageObserver.observe(image);
      } else {
        if (
          image.getBoundingClientRect().top <= window.innerHeight &&
          image.getBoundingClientRect().bottom >= 0
        ) {
          image.src = image.dataset.src;
          image.classList.remove("lazy");
        }
      }
    }

    lazyImages.forEach(function (image) {
      lazyLoadImage(image);
    });
  });
}

lazyLoadImages();
