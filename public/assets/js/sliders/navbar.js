const hamburgerIcon = document.querySelector(".hamburger-navbar-left");
const sideNavbar = document.querySelector(".side-navbar");
const clsNavbar = document.querySelector(".close-navbar");

clsNavbar.addEventListener("click", () => {
  sideNavbar.classList.remove("nav-open");
});

hamburgerIcon.addEventListener("click", () => {
  sideNavbar.classList.add("nav-open");
});

// const currencyBtn = document.querySelector(".currency-li")
// const currencyNav = document.querySelector(".currency-nav")

// currencyBtn.addEventListener("click", (e) => {
//     e.preventDefault()
//     if (currencyNav.style.display === "block") {
//         currencyNav.style.display = "none"
//     } else {

//         currencyNav.style.display = "block"
//     }

// })

document.addEventListener("DOMContentLoaded", () => {
  // "Kategoriler" başlığını aç/kapat
  const categoryToggle = document.querySelector(".category-toggle");
  const sideNavbarCategory = document.querySelector(".side-navbar-category");

  categoryToggle.addEventListener("click", () => {
    const isVisible = sideNavbarCategory.style.display === "block";
    sideNavbarCategory.style.display = isVisible ? "none" : "block";
  });

  // Alt kategoriler için tıklama olayları
  const subCategoryToggles = document.querySelectorAll(".sub-category-toggle");

  subCategoryToggles.forEach((toggle) => {
    toggle.addEventListener("click", () => {
      const categoryList = toggle.nextElementSibling;

      // Diğer açık olan alt kategorileri kapat
      subCategoryToggles.forEach((otherToggle) => {
        if (otherToggle !== toggle) {
          const otherList = otherToggle.nextElementSibling;
          otherList.style.display = "none";
        }
      });

      // Tıklanan alt kategoriyi aç/kapat
      const isVisible = categoryList.style.display === "block";
      categoryList.style.display = isVisible ? "none" : "block";
    });
  });
});
