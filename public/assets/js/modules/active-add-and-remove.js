function addActiveClassToButtons() {
  const buttons = document.querySelectorAll(".addActBtn");
  buttons.forEach(function (button) {
    button.addEventListener("click", function () {
      const targetId = button.getAttribute("data-target");
      const targetContent = document.getElementById(targetId);
      if (targetContent) {
        button.classList.toggle("active");
        targetContent.classList.toggle("active");
      }
    });
  });
}

addActiveClassToButtons();

function addActiveClassToDropdowns() {
  const addActButtons = document.querySelectorAll(".addActButtons");
  const addActDropdowns = document.querySelectorAll(".addActDropdowns");

  addActButtons.forEach(function (addActButton) {
    addActButton.addEventListener("click", function () {
      const targetId = addActButton.getAttribute("data-target");
      const targetContent = document.getElementById(targetId);
      if (targetContent) {
        addActDropdowns.forEach(function (addActDropdown) {
          if (addActDropdown !== targetContent) {
            addActDropdown.classList.remove("active");
          }
        });
        if (
          addActButton.classList.contains("active") &&
          targetContent.classList.contains("active")
        ) {
          addActButton.classList.remove("active");
          targetContent.classList.remove("active");
        } else {
          addActButton.classList.add("active");
          targetContent.classList.add("active");
        }
      }
    });
  });
}

addActiveClassToDropdowns();
