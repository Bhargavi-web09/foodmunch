(function () {
  "use strict";

  var params = new URLSearchParams(window.location.search);
  var categoryId = params.get("category");
  var category = categoryId && MENU_DATA[categoryId];

  var titleEl = document.getElementById("categoryTitle");
  var subtitleEl = document.getElementById("categorySubtitle");
  var breadcrumbEl = document.getElementById("breadcrumbCategory");
  var containerEl = document.getElementById("dishesContainer");
  var emptyEl = document.getElementById("emptyState");

  if (!category) {
    document.title = "Food Munch | Menu Not Found";
    titleEl.textContent = "Menu Not Found";
    subtitleEl.textContent = "The selected category could not be loaded.";
    emptyEl.classList.remove("d-none");
    return;
  }

  document.title = "Food Munch | " + category.title;
  titleEl.textContent = category.title;
  subtitleEl.textContent = category.dishes.length + " dishes available";
  breadcrumbEl.textContent = category.title;

  category.dishes.forEach(function (dish) {
    var col = document.createElement("div");
    col.className = "col-12 col-sm-6 col-lg-4 mb-4";

    col.innerHTML =
      '<article class="dish-card shadow-sm">' +
      '<div class="dish-card-image-wrap">' +
      '<img src="' +
      dish.image +
      '" alt="' +
      dish.name +
      '" class="dish-card-image" width="400" height="280" loading="lazy" />' +
      "</div>" +
      '<div class="dish-card-body">' +
      '<h2 class="dish-card-name">' +
      dish.name +
      "</h2>" +
      "</div>" +
      "</article>";

    containerEl.appendChild(col);
  });
})();
