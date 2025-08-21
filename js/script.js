let coursesData = [];
let currentCategory = "all";

// ---------- RENDER COURSES ----------
function renderCourses(courses) {
  const courseContainer = document.getElementById("course");
  courseContainer.innerHTML = "";

  if (courses.length === 0) {
    courseContainer.innerHTML = "<p>No courses found.</p>";
    return;
  }

  courses.forEach(course => {
    const courseCard = document.createElement("div");
    courseCard.classList.add("course-card");

    courseCard.innerHTML = `
      <img src="${course.image}" alt="${course.title}" style="width:250px; height:auto; object-fit:cover">
      <h3>${course.title}</h3>
      <p><strong>Instructor:</strong> ${course.instructor}</p>
      <p><strong>Category:</strong> ${course.category}</p>
      <p><strong>Price:</strong> $${course.price}</p>
      <p><strong>Rating:</strong> ⭐ ${course.rating}</p>
      <button class="cart-btn">Add to Cart</button>
      <button class="wishlist-btn">Add to Wishlist</button>
    `;

    // ---- Clicking the card → open details ----
    courseCard.addEventListener("click", (e) => {
      // avoid redirect if cart/wishlist button is clicked
      if (e.target.classList.contains("cart-btn") || e.target.classList.contains("wishlist-btn")) {
        return;
      }

      localStorage.setItem("selectedCourse", JSON.stringify(course));
      window.location.href = "course-details.html";
    });

    // ---- Add to cart ----
    courseCard.querySelector(".cart-btn").addEventListener("click", () => {
      addToCart(course.id, course.title,course.image);
    });

    // ---- Add to wishlist ----
    courseCard.querySelector(".wishlist-btn").addEventListener("click", () => {
      addToWishlist(course.id, course.title,course.image);
    });

    courseContainer.appendChild(courseCard);
  });
}

// ---------- FILTER ----------
function filterCourses() {
  const searchValue = document.getElementById("search-box").value.toLowerCase();

  const filtered = coursesData.filter(course => {
    const matchesCategory = (currentCategory === "all") || (course.category === currentCategory);
    const matchesSearch = course.title.toLowerCase().includes(searchValue);
    return matchesCategory && matchesSearch;
  });

  renderCourses(filtered);
}

// ---------- FETCH JSON ----------
fetch("json/data.json")
  .then(response => response.json())
  .then(data => {
    coursesData = data.courses;
    renderCourses(coursesData);
  })
  .catch(error => console.error("Error loading courses:", error));

// ---------- CATEGORY FILTER ----------
document.addEventListener("click", function (e) {
  if (e.target.matches(".dropdown-content a")) {
    e.preventDefault();
    currentCategory = e.target.getAttribute("data-category");
    filterCourses();
  }
});

// ---------- SEARCH FILTER ----------
document.getElementById("search-box").addEventListener("input", filterCourses);

// ---------- WISHLIST ----------
function addToWishlist(id, title,image) {
  let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];

  if (!wishlist.some(item => item.id === id)) {
    wishlist.push({ id, title,image });
    localStorage.setItem("wishlist", JSON.stringify(wishlist));
    alert(`${title} added to wishlist!`);
  } else {
    alert(`${title} is already in your wishlist.`);
  }
}

document.querySelector(".bi-heart").addEventListener("click", () => {
  window.location.href = "wishlist.html";
});

// ---------- CART ----------
function addToCart(id, title,image) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  cart.push({ id, title,image });
  localStorage.setItem("cart", JSON.stringify(cart));
  alert(`${title} added to cart!`);
}

document.querySelector(".bi-cart3").addEventListener("click", () => {
  window.location.href = "addtocart.html";
});
