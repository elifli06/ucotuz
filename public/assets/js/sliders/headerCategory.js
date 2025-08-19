document.addEventListener("DOMContentLoaded", () => {
  const categoryAbove = document.querySelector(".category-li");
  const categoryAbsolute = document.querySelector(".category-absolute-wrapper");

  // "category-li" üzerine gelindiğinde "category-absolute" görünür hale gelir
  categoryAbove.addEventListener("mouseenter", () => {
    categoryAbsolute.style.display = "block";
  });

  // "category-absolute" üzerine gelindiğinde görünür kalır
  categoryAbsolute.addEventListener("mouseenter", () => {
    categoryAbsolute.style.display = "block";
  });

  // Hem "category-li" hem de "category-absolute" dışına çıkıldığında gizlenir
  categoryAbove.addEventListener("mouseleave", () => {
    categoryAbsolute.style.display = "none";
  });

  categoryAbsolute.addEventListener("mouseleave", () => {
    categoryAbsolute.style.display = "none";
  });
});
