const categoryFilter = document.querySelector('select[name="catagory_filter"]');
const sortOption = document.querySelector('select[name="sort_option"]');
const searchInput = document.getElementById("searchInput");
const container = document.getElementById("productcontainer");
const products = document.querySelectorAll(".product-card");

function updateProducts() {
  const selectedCategory = categoryFilter.value;
  const selectedSort = sortOption.value;
  const searchText = searchInput.value.toLowerCase();

  let productArray = Array.from(products);

  productArray = productArray.filter(p =>
    p.querySelector("h3").innerText.toLowerCase().includes(searchText)
  );

  if (selectedCategory !== "all") {
    productArray = productArray.filter(p =>
      p.getAttribute("data-category") === selectedCategory
    );
  }

  productArray.sort((a, b) => {
    const nameA = a.querySelector("h3").innerText.toLowerCase();
    const nameB = b.querySelector("h3").innerText.toLowerCase();
    const priceA = parseInt(a.querySelector(".price").innerText.replace("₹",""));
    const priceB = parseInt(b.querySelector(".price").innerText.replace("₹",""));
    const ratingA = parseFloat(a.querySelector(".rating").innerText.replace("⭐",""));
    const ratingB = parseFloat(b.querySelector(".rating").innerText.replace("⭐",""));

    switch (selectedSort) {
      case "price-asc": return priceA - priceB;
      case "price-desc": return priceB - priceA;
      case "name-asc": return nameA.localeCompare(nameB);
      case "name-desc": return nameB.localeCompare(nameA);
      case "rating-asc": return ratingA - ratingB;
      case "rating-desc": return ratingB - ratingA;
      default: return 0;
    }
  });

  container.innerHTML = "";
  productArray.forEach(p => container.appendChild(p));
}

categoryFilter.addEventListener("change", updateProducts);
sortOption.addEventListener("change", updateProducts);
searchInput.addEventListener("input", updateProducts);
