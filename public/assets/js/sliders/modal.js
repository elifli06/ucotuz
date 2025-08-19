document.addEventListener("DOMContentLoaded", () => {
  const modalWrapper = document.querySelector(".p-comments-modal");
  const submitBtn = document.querySelector(".btnModal");
  const modalBtns = document.querySelectorAll(".modal-one");
  const sections = {
    description: document.querySelector(".modal-two-description-div"),
    comment: document.querySelector(".modal-two-comment-div"),
    location: document.querySelector(".modal-two-location-div"),
    pdf: document.querySelector(".modal-two-pdf-div"),
  };

  const toggleDisplay = (element, show) => {
    element.style.display = show ? "block" : "none";
  };

  modalBtns.forEach((modal) => {
    modal.addEventListener("click", () => {
      const isVisible = modalWrapper.style.display === "block";
      toggleDisplay(modalWrapper, !isVisible);
      Object.values(sections).forEach((section) =>
        toggleDisplay(section, false)
      );
    });
  });

  submitBtn.addEventListener("click", (e) => {
    e.preventDefault();
    toggleDisplay(modalWrapper, false);
  });

  ["description", "comment", "location", "pdf"].forEach((key) => {
    const button = document.querySelector(`.modal-two-${key}`);
    button.addEventListener("click", () => {
      const section = sections[key];
      const isVisible = section.style.display === "block";
      Object.values(sections).forEach((sec) => toggleDisplay(sec, false));
      toggleDisplay(section, !isVisible);
      toggleDisplay(modalWrapper, false);
    });
  });
});

document.addEventListener("DOMContentLoaded", () => {
  const languageBox = document.querySelector(".languageDiv");
  const languageContent = document.querySelector("#languageContent");

  languageBox.addEventListener("click", () => {
    if (languageContent.style.display === "block") {
      languageContent.style.display = "none";
    } else {
      languageContent.style.display = "block";
    }
  });
});

document.addEventListener("DOMContentLoaded", () => {
  const languageBox = document.querySelector(".languageDiv-mobil");
  const languageContent = document.querySelector("#languageContent-mobil");

  languageBox.addEventListener("click", () => {
    if (languageContent.style.display === "block") {
      languageContent.style.display = "none";
    } else {
      languageContent.style.display = "block";
    }
  });
});
