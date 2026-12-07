const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const recipeCards = document.querySelectorAll(".recipe-card");
const noResults = document.getElementById("noResults");

function filterRecipes() {
  const searchText = searchInput.value.toLowerCase().trim();
  const selectedCategory = categoryFilter.value;
  let visibleRecipes = 0;

  recipeCards.forEach(card => {
    const recipeName = card.querySelector("h3").textContent.toLowerCase();
    const recipeDescription = card.querySelector(".recipe-content > p").textContent.toLowerCase();
    const recipeCategory = card.dataset.category;

    const matchesSearch = recipeName.includes(searchText) || recipeDescription.includes(searchText);
    const matchesCategory = selectedCategory === "toate" || recipeCategory === selectedCategory;

    if (matchesSearch && matchesCategory) {
      card.style.display = "block";
      visibleRecipes++;
    } else {
      card.style.display = "none";
    }
  });

  noResults.hidden = visibleRecipes !== 0;
}

searchInput.addEventListener("input", filterRecipes);
categoryFilter.addEventListener("change", filterRecipes);

document.querySelectorAll("[data-category-link]").forEach(link => {
  link.addEventListener("click", function () {
    categoryFilter.value = this.dataset.categoryLink;
    searchInput.value = "";
    filterRecipes();
  });
});
