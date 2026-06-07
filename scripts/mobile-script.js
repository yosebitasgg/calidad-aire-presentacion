(function () {
  "use strict";

  document.querySelectorAll(".phone-card").forEach((card, index) => {
    card.dataset.card = String(index + 1).padStart(2, "0");
  });
})();
