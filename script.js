// ================= Script JavaScript cơ bản =================

document.addEventListener("DOMContentLoaded", function () {
  // 1. Tăng số lượng giỏ hàng giả
  const cartIcon = document.querySelector(".cart-icon");
  const cartCountSpan = document.querySelector(".cart-count");
  let count = 0;

  cartIcon.addEventListener("click", function (e) {
    e.preventDefault();
    count++;
    cartCountSpan.textContent = count;
  });

  // 2. Xử lý Menu Burger cho điện thoại
  const menuBurgerBtn = document.querySelector(".menu-burger");
  const mobileMenu = document.getElementById("mobileMenu");
  const closeMenuBtn = document.querySelector(".close-menu");

  menuBurgerBtn.addEventListener("click", function () {
    mobileMenu.classList.remove("hidden");
  });

  closeMenuBtn.addEventListener("click", function () {
    mobileMenu.classList.add("hidden");
  });

  // 3. Chuyển trang nội bộ
  const pageLinks = document.querySelectorAll(".nav-links a[data-page]");
  const pageButtons = document.querySelectorAll("button[data-page]");
  const pageSections = document.querySelectorAll(".page-section");
  const searchInput = document.querySelector(".search-bar input");
  const searchBtn = document.querySelector(".search-btn");
  const filterTabs = document.querySelectorAll(".filter-tabs a");
  const categoryDropdownLinks = document.querySelectorAll(
    ".categories-dropdown .dropdown-menu a[data-category]",
  );
  const categoryItems = document.querySelectorAll(
    ".category-item[data-category]",
  );
  const productCards = document.querySelectorAll(".product-card");

  function setActiveNav(pageId) {
    pageLinks.forEach((link) => {
      if (link.dataset.page === pageId) {
        link.classList.add("active");
      } else {
        link.classList.remove("active");
      }
    });
  }

  function showPage(pageId) {
    pageSections.forEach((section) => {
      if (section.id === pageId) {
        section.classList.add("active");
        section.classList.remove("hidden");
      } else {
        section.classList.remove("active");
        section.classList.add("hidden");
      }
    });
    setActiveNav(pageId);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function getActiveTab() {
    const activeTab = Array.from(filterTabs).find((tab) =>
      tab.classList.contains("active"),
    );
    return activeTab ? activeTab.textContent.trim() : "Tất cả";
  }

  function setActiveTab(category) {
    filterTabs.forEach((tab) => {
      const tabText = tab.textContent.trim();
      if (tabText === category) {
        tab.classList.add("active");
      } else {
        tab.classList.remove("active");
      }
    });
  }

  function filterProducts(category = "Tất cả", query = "") {
    const searchTerm = query.toLowerCase().trim();
    productCards.forEach((card) => {
      const cardCategory = card.dataset.category || "";
      const title = card.querySelector("h3")?.textContent.toLowerCase() || "";
      const label =
        card.querySelector(".cat-label")?.textContent.toLowerCase() || "";
      const matchesCategory =
        category === "Tất cả" ||
        cardCategory === category ||
        label === category.toLowerCase();
      const matchesSearch =
        searchTerm === "" ||
        title.includes(searchTerm) ||
        label.includes(searchTerm) ||
        cardCategory.toLowerCase().includes(searchTerm);
      if (matchesCategory && matchesSearch) {
        card.style.display = "block";
      } else {
        card.style.display = "none";
      }
    });
  }

  pageLinks.forEach((link) => {
    link.addEventListener("click", function (e) {
      e.preventDefault();
      const pageId = this.dataset.page;
      if (window.AIChat) {
        AIChat.setUserBehavior("page", pageId);
      }
      showPage(pageId);
      if (pageId === "shop") {
        filterProducts(getActiveTab(), searchInput.value);
      }
    });
  });

  pageButtons.forEach((button) => {
    button.addEventListener("click", function () {
      const pageId = this.dataset.page;
      if (pageId) {
        showPage(pageId);
        if (pageId === "shop") {
          filterProducts(getActiveTab(), searchInput.value);
        }
      }
      mobileMenu.classList.add("hidden");
    });
  });

  filterTabs.forEach((tab) => {
    tab.addEventListener("click", function (e) {
      e.preventDefault();
      const category = this.textContent.trim();
      setActiveTab(category);
      if (window.AIChat) {
        AIChat.setUserBehavior("category", category);
      }
      showPage("shop");
      filterProducts(category, searchInput.value);
    });
  });

  categoryDropdownLinks.forEach((link) => {
    link.addEventListener("click", function (e) {
      e.preventDefault();
      const category = this.dataset.category;
      setActiveTab(category);
      if (window.AIChat) {
        AIChat.setUserBehavior("category", category);
      }
      showPage("shop");
      filterProducts(category, "");
    });
  });

  categoryItems.forEach((item) => {
    item.addEventListener("click", function () {
      const category = this.dataset.category;
      setActiveTab(category);
      if (window.AIChat) {
        AIChat.setUserBehavior("category", category);
      }
      showPage("shop");
      filterProducts(category, "");
    });
  });

  function searchProducts() {
    const query = searchInput.value;
    if (window.AIChat) {
      AIChat.setUserBehavior("search", query);
    }
    showPage("shop");
    filterProducts(getActiveTab(), query);
  }

  searchBtn.addEventListener("click", function () {
    searchProducts();
  });

  searchInput.addEventListener("keydown", function (e) {
    if (e.key === "Enter") {
      e.preventDefault();
      searchProducts();
    }
  });

  const shopButtons = document.querySelectorAll(".shop-now-btn");
  shopButtons.forEach((button) => {
    button.addEventListener("click", function (e) {
      e.preventDefault();
      if (window.AIChat) {
        AIChat.setUserBehavior("shop-action", "mua sắm");
      }
      showPage("shop");
      setActiveTab("Tất cả");
      filterProducts("Tất cả", "");
    });
  });

  // AI chat handled by ai-chat.js

  showPage("home");
  filterProducts("Tất cả", "");
});
