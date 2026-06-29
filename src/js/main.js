/**
 * NutriPlan - Main Entry Point
 *
 * This is the main entry point for the application.
 * Import your modules and initialize the app here.
 */

import MealApiService from "./api/MealApiService.js";
import NutritionApiService from "./api/NutritionApiService.js";
import ProductApiService from "./api/ProductApiService.js";
import UIComponents from "./ui/components.js";
import StateManager from "./ui/stateManager.js";

(function () {
  const e = document.createElement("link").relList;
  if (e && e.supports && e.supports("modulepreload")) return;
  for (const r of document.querySelectorAll('link[rel="modulepreload"]'))
    preloadResource(r);
  new MutationObserver((r) => {
    for (const o of r)
      if (o.type === "childList")
        for (const i of o.addedNodes)
          i.tagName === "LINK" &&
            i.rel === "modulepreload" &&
            preloadResource(i);
  }).observe(document, {
    childList: !0,
    subtree: !0,
  });
  function buildFetchOptions(r) {
    const o = {};
    return (
      r.integrity && (o.integrity = r.integrity),
      r.referrerPolicy && (o.referrerPolicy = r.referrerPolicy),
      r.crossOrigin === "use-credentials"
        ? (o.credentials = "include")
        : r.crossOrigin === "anonymous"
          ? (o.credentials = "omit")
          : (o.credentials = "same-origin"),
      o
    );
  }
  function preloadResource(r) {
    if (r.ep) return;
    r.ep = !0;
    const o = buildFetchOptions(r);
    fetch(r.href, o);
  }
})();

async function fetchAllCategories() {
  try {
    return (
      (await (await fetch(`${MEAL_DB_API_BASE_URL}/categories.php`)).json())
        .categories || []
    );
  } catch (s) {
    return (console.error("Error fetching categories:", s), []);
  }
}

const mealApiService = new MealApiService();
const nutritionService = new NutritionApiService();

const productService = new ProductApiService();

const stateManager = new StateManager();





// const uiComponents = {
//   createMealCard: createMealCard,
//   createCategoryCard: createCategoryCard,
//   createMealDetailContent: createMealDetailsModal,
//   createLoadingSpinner: createLoadingSpinner,
//   createEmptyState: createEmptyState,
//   createAreaFilters: createAreaFilterButtons,
//   createDashboardWidget: createDashboardWidget,
//   createWaterTracker: createWaterTrackerWidget,
//   createQuickActionCard: createQuickActionCard,
//   createSettingsSection: createSettingsCard,
//   createStreakCard: createStreakCard,
//   createSkeletonCard: createSkeletonCard,
//   createProductCard: createProductCard,
//   createProductDetailContent: createProductDetailsModal,
//   createProductCategoryButton: createProductCategoryButton,
// };

const uiComponents = new UIComponents();


function createSettingsCards(s, e, t) {
  return `
        <div class="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <h3 class="text-lg font-bold text-gray-900 mb-1">${s}</h3>
            <p class="text-sm text-gray-500 mb-4">${e}</p>
            ${t}
        </div>
    `;
}



class NutriPlanApp {
  constructor() {
    ((this.state = stateManager.initializeState()),
      (this.currentPage = "meals"),
      (this.debounceTimer = null),
      (this.routes = {
        "": "home",
        home: "meals",
        meals: "meals",
        settings: "settings",
        products: "products",
      }),
      this.init());
  }
  async init() {
    debugger
    (this.setupEventListeners(),
      this.setupRouting(),
      (window.location.pathname === "/" || window.location.pathname === "") &&
        window.history.replaceState(
          {
            page: "meals",
          },
          "",
          "/home",
        ),
      await this.loadInitialData());
    const e = this.getPageFromURL();
    (e.type === "meal-detail" && e.slug
      ? await this.loadMealFromSlug(e.slug)
      : (this.renderPage(e.type), this.updateActiveNavLink(e.type)),
      this.hideLoadingOverlay());
  }
  setupRouting() {
    window.addEventListener("popstate", () => {
      const e = this.getPageFromURL();
      e.type === "meal-detail"
        ? this.loadMealFromSlug(e.slug)
        : (this.renderPage(e.type), this.updateActiveNavLink(e.type));
    });
  }
  getPageFromURL() {
    const e = window.location.pathname.replace(/^\//, "").replace(/\/$/, "");
    return e.startsWith("meal/")
      ? {
          type: "meal-detail",
          slug: e.replace("meal/", ""),
        }
      : {
          type: this.routes[e] || "meals",
          slug: null,
        };
  }
  async loadMealFromSlug(e) {
    try {
      const t = e.replace(/-/g, " "),
        a = await mealApiService.searchMeals(t);
      if (a && a.length > 0) {
        const r = a.find((o) => this.slugify(o.strMeal) === e) || a[0];
        (stateManager.updateState({
          selectedMealId: r.idMeal,
        }),
          this.renderPage("meal-detail"),
          this.updateActiveNavLink("meals"));
      } else this.navigateTo("meals");
    } catch (t) {
      (console.error("Error loading meal from URL:", t),
        this.navigateTo("meals"));
    }
  }
  slugify(e) {
    return e
      .toLowerCase()
      .trim()
      .replace(/[^\w\s-]/g, "")
      .replace(/[\s_-]+/g, "-")
      .replace(/^-+|-+$/g, "");
  }
  navigateTo(e) {
    let t;
    (e === "meals"
      ? (t = "/home")
      : (t = `/${Object.keys(this.routes).find((r) => this.routes[r] === e && r !== "" && r !== "home") || e}`),
      window.location.pathname !== t &&
        window.history.pushState(
          {
            page: e,
          },
          "",
          t,
        ),
      this.renderPage(e),
      this.updateActiveNavLink(e));
  }
  navigateToMeal(e) {
    const a = `/meal/${this.slugify(e.strMeal)}`;
    (stateManager.updateState({
      selectedMealId: e.idMeal,
    }),
      window.history.pushState(
        {
          page: "meal-detail",
          mealId: e.idMeal,
        },
        "",
        a,
      ),
      this.renderPage("meal-detail"),
      this.updateActiveNavLink("meals"));
  }
  updateActiveNavLink(e) {
    document.querySelectorAll("#sidebar nav a").forEach((t) => {
      var o, i, l, n, d, u;
      const a =
        ((i = (o = t.querySelector("span")) == null ? void 0 : o.textContent) ==
        null
          ? void 0
          : i.toLowerCase()) || "";
      let r = "meals";
      (a.includes("meals") || a.includes("recipes")
        ? (r = "meals")
        : a.includes("settings")
          ? (r = "settings")
          : a.includes("products") ||
              a.includes("barcode") ||
              a.includes("scan")
            ? (r = "products")
            : (a.includes("food log") || a.includes("log")) && (r = "foodlog"),
        r === e
          ? (t.classList.add("bg-emerald-50", "text-emerald-700"),
            t.classList.remove("text-gray-600", "hover:bg-gray-50"),
            (l = t.querySelector("span")) == null ||
              l.classList.add("font-semibold"),
            (n = t.querySelector("span")) == null ||
              n.classList.remove("font-medium"))
          : (t.classList.remove("bg-emerald-50", "text-emerald-700"),
            t.classList.add("text-gray-600", "hover:bg-gray-50"),
            (d = t.querySelector("span")) == null ||
              d.classList.remove("font-semibold"),
            (u = t.querySelector("span")) == null ||
              u.classList.add("font-medium")));
    });
  }
  hideLoadingOverlay() {
    const e = document.getElementById("app-loading-overlay");
    e &&
      ((e.style.opacity = "0"),
      (e.style.transition = "opacity 0.5s ease-out"),
      setTimeout(() => {
        e.remove();
      }, 500));
  }

  
  setupEventListeners() {
    document.querySelectorAll("#sidebar nav a").forEach((t) => {
      t.addEventListener("click", (a) => this.handleNavigation(a));
    });
    const e = document.querySelector(
      '#search-filters-section input[type="text"]',
    );
    (e &&
      (e.addEventListener("input", (t) => this.handleSearch(t)),
      e.addEventListener("keypress", (t) => {
        t.key === "Enter" && this.performSearch(t.target.value);
      })),
      this.setupViewToggle(),
      document.addEventListener("click", (t) => this.handleGlobalClick(t)),
      window.addEventListener("stateChange", (t) => this.handleStateChange(t)));
  }
  setupViewToggle() {
    const e = document.getElementById("grid-view-btn"),
      t = document.getElementById("list-view-btn");
    e &&
      t &&
      (e.addEventListener("click", () => this.setViewMode("grid")),
      t.addEventListener("click", () => this.setViewMode("list")));
  }
  setViewMode(e) {
    var o, i, l, n;
    const t = document.getElementById("grid-view-btn"),
      a = document.getElementById("list-view-btn"),
      r = document.querySelector("#all-recipes-section .grid");
    r &&
      (e === "grid"
        ? (t == null || t.classList.add("bg-white", "shadow-sm"),
          (o = t == null ? void 0 : t.querySelector("i")) == null ||
            o.classList.replace("text-gray-500", "text-gray-700"),
          a == null || a.classList.remove("bg-white", "shadow-sm"),
          (i = a == null ? void 0 : a.querySelector("i")) == null ||
            i.classList.replace("text-gray-700", "text-gray-500"),
          (r.className = "grid grid-cols-4 gap-5"),
          r.querySelectorAll(".recipe-card").forEach((d) => {
            var m, p, f, b;
            (d.classList.remove("flex", "flex-row", "h-40"),
              (m = d.querySelector(".relative")) == null ||
                m.classList.remove("w-48", "h-full"),
              (p = d.querySelector(".relative")) == null ||
                p.classList.add("h-48"),
              (f = d.querySelector("img")) == null ||
                f.classList.remove("h-full"),
              (b = d.querySelector("img")) == null ||
                b.classList.add("h-full"));
            const u = d.querySelector(".relative > .absolute.bottom-3");
            u && u.classList.remove("hidden");
          }))
        : (a == null || a.classList.add("bg-white", "shadow-sm"),
          (l = a == null ? void 0 : a.querySelector("i")) == null ||
            l.classList.replace("text-gray-500", "text-gray-700"),
          t == null || t.classList.remove("bg-white", "shadow-sm"),
          (n = t == null ? void 0 : t.querySelector("i")) == null ||
            n.classList.replace("text-gray-700", "text-gray-500"),
          (r.className = "grid grid-cols-2 gap-4"),
          r.querySelectorAll(".recipe-card").forEach((d) => {
            var m, p;
            (d.classList.add("flex", "flex-row", "h-40"),
              (m = d.querySelector(".relative")) == null ||
                m.classList.add("w-48", "h-full"),
              (p = d.querySelector(".relative")) == null ||
                p.classList.remove("h-48"));
            const u = d.querySelector(".relative > .absolute.bottom-3");
            u && u.classList.add("hidden");
          })),
      stateManager.updateState({
        viewMode: e,
      }));
  }
  handleNavigation(e) {
    var o, i;
    e.preventDefault();
    const a =
      ((i =
        (o = e.currentTarget.querySelector("span")) == null
          ? void 0
          : o.textContent) == null
        ? void 0
        : i.toLowerCase()) || "";
    let r = "meals";
    (a.includes("meals") || a.includes("recipes")
      ? (r = "meals")
      : a.includes("settings")
        ? (r = "settings")
        : a.includes("products") || a.includes("barcode") || a.includes("scan")
          ? (r = "products")
          : (a.includes("food log") || a.includes("log")) && (r = "foodlog"),
      this.navigateTo(r));
  }
  handleGlobalClick(e) {
    if (e.target.closest(".recipe-card")) {
      const a = e.target.closest(".recipe-card").dataset.mealId;
      this.showMealDetail(a);
    }
    if (e.target.closest(".category-card")) {
      const a = e.target.closest(".category-card").dataset.category;
      this.filterByCategory(a);
    }
    if (e.target.closest(".area-filter-btn")) {
      const a = e.target.closest(".area-filter-btn").dataset.area;
      this.filterByArea(a);
    }
    if (
      e.target.closest(".exercise-card") &&
      !e.target.closest(".add-exercise-btn")
    ) {
      const a = e.target.closest(".exercise-card").dataset.exerciseId;
      this.showExerciseDetail(a);
    }
    if (e.target.closest(".add-exercise-btn")) {
      e.stopPropagation();
      const a = e.target.closest(".exercise-card").dataset.exerciseId;
      this.addExerciseToWorkout(a);
    }
    if (
      (e.target.closest(".close-detail-btn") && this.closeMealDetail(),
      e.target.closest(".add-to-plan-btn"))
    ) {
      const a = e.target.closest(".add-to-plan-btn").dataset.mealId;
      this.showMealPlanModal(a);
    }
  }
  handleSearch(e) {
    const t = e.target.value.trim();
    (clearTimeout(this.debounceTimer),
      (this.debounceTimer = setTimeout(() => {
        t.length >= 2
          ? this.performSearch(t)
          : t.length === 0 && this.loadAllRecipes();
      }, 300)));
  }
  async performSearch(e) {
    stateManager.updateState({
      isLoading: !0,
      searchQuery: e,
    });
    const t = document.querySelector("#all-recipes-section .grid");
    t && (t.innerHTML = uiComponents.createLoadingSpinner());
    try {
      const a = await mealApiService.searchMealsByName(e);
      (stateManager.updateState({
        meals: a,
        isLoading: !1,
      }),
        this.renderRecipeGrid(a));
      const r = document.querySelector("#all-recipes-section p.text-gray-600");
      r && (r.textContent = `Showing ${a.length} recipes for "${e}"`);
    } catch (a) {
      (console.error("Search error:", a),
        stateManager.updateState({
          isLoading: !1,
          error: a.message,
        }));
    }
  }
  async loadInitialData() {
    try {
      const e = await mealApiService.getAllCategories();
      stateManager.updateState({
        categories: e,
      });
      const t = await mealApiService.getAreaList();
      stateManager.updateState({
        areas: t,
      });
      const a = await mealApiService.searchMealsByName("chicken");
      stateManager.updateState({
        meals: a,
      });
    } catch (e) {
      console.error("Error loading initial data:", e);
    }
  }
  async loadAllRecipes() {
    const e = await mealApiService.searchMealsByName("");
    if (e.length === 0) {
      const t = await mealApiService.searchMealsByName("chicken");
      (stateManager.updateState({
        meals: t,
      }),
        this.renderRecipeGrid(t));
    } else
      (stateManager.updateState({
        meals: e,
      }),
        this.renderRecipeGrid(e));
  }
  renderPage(e) {
    this.currentPage = e;
    const t = document.getElementById("main-content");
    switch (
      (this.updateHeader(e),
      [
        "shopping-section",
        "settings-section",
        "products-section",
        "meal-detail-section",
        "foodlog-section",
      ].forEach((a) => {
        const r = document.getElementById(a);
        r && (r.style.display = "none");
      }),
      t.querySelectorAll("section"),
      e)
    ) {
      case "meals":
        this.showMealsPage();
        break;
      case "settings":
        this.showSettingsPage();
        break;
      case "products":
        this.showProductsPage();
        break;
      case "foodlog":
        this.showFoodLogPage();
        break;
      case "meal-detail":
        this.showMealDetailPage();
        break;
    }
  }
  updateHeader(e) {
    const t = document.querySelector("#header h1"),
      a = document.querySelector("#header p"),
      r = {
        meals: {
          title: "Meals & Recipes",
          subtitle:
            "Discover delicious and nutritious recipes tailored for you",
        },
        settings: {
          title: "Settings",
          subtitle: "Customize your goals and preferences",
        },
        products: {
          title: "Product Scanner",
          subtitle: "Search packaged foods by name or barcode",
        },
        foodlog: {
          title: "Food Log",
          subtitle: "Track your daily nutrition and food intake",
        },
        "meal-detail": {
          title: "Recipe Details",
          subtitle: "View full recipe information and nutrition facts",
        },
      };
    (t && r[e] && (t.textContent = r[e].title),
      a && r[e] && (a.textContent = r[e].subtitle));
  }
  showMealsPage() {
    (this.toggleSections(
      [
        "search-filters-section",
        "meal-categories-section",
        "all-recipes-section",
      ],
      !0,
    ),
      this.toggleSections(
        [
          "recipe-detail-modal",
          "nutritional-insights-section",
          "meal-planning-section",
          "community-section",
        ],
        !1,
      ),
      this.renderCategories(),
      this.renderRecipeGrid(stateManager.getState().meals),
      this.renderAreaFilters());
  }
  toggleSections(e, t) {
    e.forEach((a) => {
      const r = document.getElementById(a);
      r && (r.style.display = t ? "" : "none");
    });
  }
  renderCategories() {
    const e = document.getElementById("meal-categories-section");
    if (!e) return;
    const t = e.querySelector(".grid");
    if (!t) return;
    t.className = "grid grid-cols-6 gap-3";
    const a = stateManager.getState().categories || [];
    t.innerHTML = a
      .slice(0, 12)
      .map((r) => uiComponents.createCategoryCard(r))
      .join("");
  }
  renderRecipeGrid(e) {
    const t = document.querySelector("#all-recipes-section .grid");
    if (!t) return;
    if (!e || e.length === 0) {
      t.innerHTML = uiComponents.createEmptyState(
        "No recipes found. Try a different search term.",
      );
      return;
    }
    t.innerHTML = e.map((r) => uiComponents.createMealCard(r)).join("");
    const a = document.querySelector("#all-recipes-section p.text-gray-600");
    a && (a.textContent = `Showing ${e.length} recipes`);
  }
  renderAreaFilters() {
    const e = document.querySelector(
      "#search-filters-section .flex.items-center.gap-3",
    );
    if (!e) return;
    const t = stateManager.getState().areas || [],
      a = stateManager.getState().selectedArea;
    e.innerHTML = uiComponents.createAreaFilters(t.slice(0, 10), a);
  }
  async filterByCategory(e) {
    stateManager.updateState({
      selectedCategory: e,
      isLoading: !0,
    });
    const t = document.querySelector("#all-recipes-section .grid");
    t && (t.innerHTML = uiComponents.createLoadingSpinner());
    try {
      const a = await mealApiService.filterMealsByCategory(e),
        r = await Promise.all(
          a.slice(0, 20).map((i) => mealApiService.getMealById(i.idMeal)),
        );
      (stateManager.updateState({
        meals: r.filter((i) => i),
        isLoading: !1,
      }),
        this.renderRecipeGrid(r.filter((i) => i)));
      const o = document.querySelector("#all-recipes-section p.text-gray-600");
      o && (o.textContent = `Showing ${r.length} ${e} recipes`);
    } catch (a) {
      (console.error("Filter error:", a),
        stateManager.updateState({
          isLoading: !1,
        }));
    }
  }
  async filterByArea(e) {
    (stateManager.updateState({
      selectedArea: e,
      isLoading: !0,
    }),
      document.querySelectorAll(".area-filter-btn").forEach((a) => {
        a.dataset.area === e
          ? (a.classList.add("bg-emerald-600", "text-white"),
            a.classList.remove("bg-gray-100", "text-gray-700"))
          : (a.classList.remove("bg-emerald-600", "text-white"),
            a.classList.add("bg-gray-100", "text-gray-700"));
      }));
    const t = document.querySelector("#all-recipes-section .grid");
    t && (t.innerHTML = uiComponents.createLoadingSpinner());
    try {
      let a;
      (e
        ? ((a = await mealApiService.filterMealsByArea(e)),
          (a = (
            await Promise.all(
              a.slice(0, 20).map((i) => mealApiService.getMealById(i.idMeal)),
            )
          ).filter((i) => i)))
        : (a = await mealApiService.searchMealsByName("chicken")),
        stateManager.updateState({
          meals: a,
          isLoading: !1,
        }),
        this.renderRecipeGrid(a));
      const r = document.querySelector("#all-recipes-section p.text-gray-600");
      r &&
        (r.textContent = e
          ? `Showing ${a.length} ${e} recipes`
          : `Showing ${a.length} recipes`);
    } catch (a) {
      (console.error("Filter error:", a),
        stateManager.updateState({
          isLoading: !1,
        }));
    }
  }
  async showMealDetail(e) {
    stateManager.updateState({
      selectedMealId: e,
      isLoading: !0,
    });
    try {
      const t = await mealApiService.getMealById(e);
      if (t) {
        const r = `/meal/${this.slugify(t.strMeal)}`;
        window.location.pathname !== r &&
          window.history.pushState(
            {
              page: "meal-detail",
              mealId: e,
            },
            "",
            r,
          );
      }
    } catch (t) {
      console.error("Error fetching meal for URL:", t);
    }
    (this.renderPage("meal-detail"),
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      }));
  }
  async showMealDetailPage() {
    var a, r;
    this.toggleSections(
      [
        "search-filters-section",
        "featured-recipes-section",
        "meal-categories-section",
        "all-recipes-section",
        "recipe-detail-modal",
        "nutritional-insights-section",
        "meal-planning-section",
        "community-section",
      ],
      !1,
    );
    let e = document.getElementById("meal-detail-section");
    if (!e) {
      ((e = document.createElement("section")),
        (e.id = "meal-detail-section"),
        (e.className = "px-8 py-6 bg-gray-50 min-h-screen"));
      const o = document.getElementById("main-content"),
        i = document.getElementById("footer");
      o.insertBefore(e, i);
    }
    e.style.display = "";
    const t = stateManager.getState().selectedMealId;
    if (!t) {
      ((e.innerHTML = `
                <div class="max-w-6xl mx-auto">
                    <button id="back-to-meals-btn" class="flex items-center gap-2 text-gray-600 hover:text-emerald-600 font-medium mb-6 transition-colors">
                        <i class="fa-solid fa-arrow-left"></i>
                        <span>Back to Recipes</span>
                    </button>
                    ${uiComponents.createEmptyState("No recipe selected. Please select a recipe to view details.", "fa-utensils")}
                </div>
            `),
        (a = document.getElementById("back-to-meals-btn")) == null ||
          a.addEventListener("click", () => {
            this.navigateTo("meals");
          }));
      return;
    }
    try {
      const o = await mealApiService.getMealById(t);
      if (!o) throw new Error("Meal not found");
      const i = mealApiService.extractIngredients(o),
        l = mealApiService.parseInstructions(o.strInstructions);
      (stateManager.updateState({
        selectedMeal: o,
        isLoading: !1,
      }),
        (e.innerHTML = this.createMealDetailPageContent(o, null, i, l)),
        this.setupMealDetailPageListeners(o, i),
        this.loadNutritionData(o, i));
    } catch (o) {
      (console.error("Error loading meal detail:", o),
        stateManager.updateState({
          isLoading: !1,
        }),
        (e.innerHTML = `
                <div class="max-w-6xl mx-auto">
                    <button id="back-to-meals-btn" class="flex items-center gap-2 text-gray-600 hover:text-emerald-600 font-medium mb-6 transition-colors">
                        <i class="fa-solid fa-arrow-left"></i>
                        <span>Back to Recipes</span>
                    </button>
                    ${uiComponents.createEmptyState("Failed to load recipe details. Please try again.", "fa-exclamation-circle")}
                </div>
            `),
        (r = document.getElementById("back-to-meals-btn")) == null ||
          r.addEventListener("click", () => {
            this.navigateTo("meals");
          }));
    }
  }
  async loadNutritionData(e, t) {
    var r;
    const a = document.getElementById("nutrition-facts-container");
    if (a)
      try {
        const o = t.map((p) => `${p.measure} ${p.ingredient}`),
          i = await nutritionService.analyzeRecipe(e.strMeal, o),
          l = nutritionService.formatNutritionForDisplay(i),
          n = stateManager.getState().mealNutritionCache || {};
        ((n[e.idMeal] = l),
          stateManager.updateState({
            mealNutritionCache: n,
          }),
          (a.innerHTML = this.createNutritionContent(l)));
        const d = document.getElementById("hero-calories"),
          u = document.getElementById("hero-servings");
        (d && (d.textContent = `${l.caloriesPerServing} cal/serving`),
          u && (u.textContent = `${l.servings} servings`));
        const m = document.getElementById("log-meal-btn");
        m &&
          ((m.disabled = !1),
          (m.className =
            "flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 transition-all cursor-pointer"),
          (m.title = ""),
          (m.innerHTML = `
                    <i class="fa-solid fa-clipboard-list"></i>
                    <span>Log This Meal</span>
                `));
      } catch (o) {
        (console.error("Error loading nutrition data:", o),
          (a.innerHTML = `
                <div class="text-center py-8">
                    <i class="fa-solid fa-exclamation-circle text-3xl text-red-400 mb-3"></i>
                    <p class="text-gray-600">Unable to load nutrition data</p>
                    <button id="retry-nutrition-btn" class="mt-3 text-emerald-600 hover:text-emerald-700 font-medium text-sm">
                        <i class="fa-solid fa-refresh mr-1"></i> Try Again
                    </button>
                </div>
            `));
        const i = document.getElementById("hero-calories");
        i && (i.textContent = "N/A");
        const l = document.getElementById("log-meal-btn");
        (l &&
          ((l.className =
            "flex items-center gap-2 px-6 py-3 bg-red-100 text-red-500 rounded-xl font-semibold cursor-not-allowed transition-all"),
          (l.title =
            'Nutrition data failed to load. Click "Try Again" in the nutrition section.'),
          (l.innerHTML = `
                    <i class="fa-solid fa-exclamation-triangle"></i>
                    <span>Unavailable</span>
                `)),
          (r = document.getElementById("retry-nutrition-btn")) == null ||
            r.addEventListener("click", () => {
              a.innerHTML = this.createNutritionLoadingState();
              const n = document.getElementById("hero-calories");
              n && (n.textContent = "Calculating...");
              const d = document.getElementById("log-meal-btn");
              (d &&
                ((d.disabled = !0),
                (d.className =
                  "flex items-center gap-2 px-6 py-3 bg-gray-300 text-gray-500 rounded-xl font-semibold cursor-not-allowed transition-all"),
                (d.title = "Waiting for nutrition data..."),
                (d.innerHTML = `
                        <i class="fa-solid fa-spinner fa-spin"></i>
                        <span>Calculating...</span>
                    `)),
                this.loadNutritionData(e, t));
            }));
      }
  }
  createNutritionLoadingState() {
    return `
            <div class="text-center py-8">
                <div class="inline-flex items-center justify-center w-12 h-12 rounded-full bg-emerald-100 mb-4">
                    <i class="fa-solid fa-calculator text-emerald-600 text-xl animate-pulse"></i>
                </div>
                <p class="text-gray-700 font-medium mb-1">Calculating Nutrition</p>
                <p class="text-sm text-gray-500">Analyzing ingredients...</p>
                <div class="mt-4 flex justify-center">
                    <div class="flex space-x-1">
                        <div class="w-2 h-2 bg-emerald-500 rounded-full animate-bounce" style="animation-delay: 0ms"></div>
                        <div class="w-2 h-2 bg-emerald-500 rounded-full animate-bounce" style="animation-delay: 150ms"></div>
                        <div class="w-2 h-2 bg-emerald-500 rounded-full animate-bounce" style="animation-delay: 300ms"></div>
                    </div>
                </div>
            </div>
        `;
  }
  createNutritionContent(e) {
    return `
            <p class="text-sm text-gray-500 mb-4">Per serving</p>
            
            <div class="text-center py-4 mb-4 bg-linear-to-br from-emerald-50 to-teal-50 rounded-xl">
                <p class="text-sm text-gray-600">Calories per serving</p>
                <p class="text-4xl font-bold text-emerald-600">${e.caloriesPerServing}</p>
                <p class="text-xs text-gray-500 mt-1">Total: ${e.totalCalories} cal</p>
            </div>
            
            <div class="space-y-4">
                <div class="flex items-center justify-between">
                    <div class="flex items-center gap-2">
                        <div class="w-3 h-3 rounded-full bg-emerald-500"></div>
                        <span class="text-gray-700">Protein</span>
                    </div>
                    <span class="font-bold text-gray-900">${e.macros.protein.amount}g</span>
                </div>
                <div class="w-full bg-gray-100 rounded-full h-2">
                    <div class="bg-emerald-500 h-2 rounded-full" style="width: ${Math.min(e.macros.protein.dailyValue, 100)}%"></div>
                </div>
                
                <div class="flex items-center justify-between">
                    <div class="flex items-center gap-2">
                        <div class="w-3 h-3 rounded-full bg-blue-500"></div>
                        <span class="text-gray-700">Carbs</span>
                    </div>
                    <span class="font-bold text-gray-900">${e.macros.carbs.amount}g</span>
                </div>
                <div class="w-full bg-gray-100 rounded-full h-2">
                    <div class="bg-blue-500 h-2 rounded-full" style="width: ${Math.min(e.macros.carbs.dailyValue, 100)}%"></div>
                </div>
                
                <div class="flex items-center justify-between">
                    <div class="flex items-center gap-2">
                        <div class="w-3 h-3 rounded-full bg-purple-500"></div>
                        <span class="text-gray-700">Fat</span>
                    </div>
                    <span class="font-bold text-gray-900">${e.macros.fat.amount}g</span>
                </div>
                <div class="w-full bg-gray-100 rounded-full h-2">
                    <div class="bg-purple-500 h-2 rounded-full" style="width: ${Math.min(e.macros.fat.dailyValue, 100)}%"></div>
                </div>
                
                <div class="flex items-center justify-between">
                    <div class="flex items-center gap-2">
                        <div class="w-3 h-3 rounded-full bg-orange-500"></div>
                        <span class="text-gray-700">Fiber</span>
                    </div>
                    <span class="font-bold text-gray-900">${e.macros.fiber.amount}g</span>
                </div>
                <div class="w-full bg-gray-100 rounded-full h-2">
                    <div class="bg-orange-500 h-2 rounded-full" style="width: ${Math.min(e.macros.fiber.dailyValue, 100)}%"></div>
                </div>
                
                <div class="flex items-center justify-between">
                    <div class="flex items-center gap-2">
                        <div class="w-3 h-3 rounded-full bg-pink-500"></div>
                        <span class="text-gray-700">Sugar</span>
                    </div>
                    <span class="font-bold text-gray-900">${e.macros.sugar.amount}g</span>
                </div>
                <div class="w-full bg-gray-100 rounded-full h-2">
                    <div class="bg-pink-500 h-2 rounded-full" style="width: ${Math.min(Math.round((e.macros.sugar.amount / 50) * 100), 100)}%"></div>
                </div>
                
                <div class="flex items-center justify-between">
                    <div class="flex items-center gap-2">
                        <div class="w-3 h-3 rounded-full bg-red-500"></div>
                        <span class="text-gray-700">Saturated Fat</span>
                    </div>
                    <span class="font-bold text-gray-900">${e.macros.saturatedFat.amount}g</span>
                </div>
                <div class="w-full bg-gray-100 rounded-full h-2">
                    <div class="bg-red-500 h-2 rounded-full" style="width: ${Math.min(e.macros.saturatedFat.dailyValue, 100)}%"></div>
                </div>
            </div>
            

            
            <div class="mt-6 pt-6 border-t border-gray-100">
                <h3 class="text-sm font-semibold text-gray-900 mb-3">Other</h3>
                <div class="grid grid-cols-2 gap-3 text-sm">
                    <div class="flex justify-between">
                        <span class="text-gray-600">Cholesterol</span>
                        <span class="font-medium">${e.other.cholesterol}mg</span>
                    </div>
                    <div class="flex justify-between">
                        <span class="text-gray-600">Sodium</span>
                        <span class="font-medium">${e.other.sodium}mg</span>
                    </div>
                </div>
            </div>
        `;
  }
  createMealDetailPageContent(e, t, a, r) {
    return `
            <div class="max-w-6xl mx-auto">
                <!-- Back Button -->
                <button id="back-to-meals-btn" class="flex items-center gap-2 text-gray-600 hover:text-emerald-600 font-medium mb-6 transition-colors">
                    <i class="fa-solid fa-arrow-left"></i>
                    <span>Back to Recipes</span>
                </button>
                
                <!-- Hero Section -->
                <div class="bg-white rounded-2xl shadow-lg overflow-hidden mb-8">
                    <div class="relative h-80 md:h-96">
                        <img src="${e.strMealThumb}" alt="${e.strMeal}" class="w-full h-full object-cover"/>
                        <div class="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>
                        <div class="absolute bottom-0 left-0 right-0 p-8">
                            <div class="flex items-center gap-3 mb-3">
                                ${e.strCategory ? `<span class="px-3 py-1 bg-emerald-500 text-white text-sm font-semibold rounded-full">${e.strCategory}</span>` : ""}
                                ${e.strArea ? `<span class="px-3 py-1 bg-blue-500 text-white text-sm font-semibold rounded-full">${e.strArea}</span>` : ""}
                                ${
                                  e.strTags
                                    ? e.strTags
                                        .split(",")
                                        .slice(0, 2)
                                        .map(
                                          (o) =>
                                            `<span class="px-3 py-1 bg-purple-500 text-white text-sm font-semibold rounded-full">${o.trim()}</span>`,
                                        )
                                        .join("")
                                    : ""
                                }
                            </div>
                            <h1 class="text-3xl md:text-4xl font-bold text-white mb-2">${e.strMeal}</h1>
                            <div class="flex items-center gap-6 text-white/90">
                                <span class="flex items-center gap-2">
                                    <i class="fa-solid fa-clock"></i>
                                    <span>30 min</span>
                                </span>
                                <span class="flex items-center gap-2">
                                    <i class="fa-solid fa-utensils"></i>
                                    <span id="hero-servings">${(t == null ? void 0 : t.servings) || 4} servings</span>
                                </span>
                                <span class="flex items-center gap-2">
                                    <i class="fa-solid fa-fire"></i>
                                    <span id="hero-calories">${t ? t.caloriesPerServing + " cal/serving" : "Calculating..."}</span>
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
                
                <!-- Action Buttons -->
                <div class="flex flex-wrap gap-3 mb-8">
                    <button id="log-meal-btn" class="flex items-center gap-2 px-6 py-3 bg-gray-300 text-gray-500 rounded-xl font-semibold cursor-not-allowed transition-all" data-meal-id="${e.idMeal}" disabled title="Waiting for nutrition data...">
                        <i class="fa-solid fa-spinner fa-spin"></i>
                        <span>Calculating...</span>
                    </button>

                </div>
                
                <!-- Main Content Grid -->
                <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    <!-- Left Column - Ingredients & Instructions -->
                    <div class="lg:col-span-2 space-y-8">
                        <!-- Ingredients -->
                        <div class="bg-white rounded-2xl shadow-lg p-6">
                            <h2 class="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                                <i class="fa-solid fa-list-check text-emerald-600"></i>
                                Ingredients
                                <span class="text-sm font-normal text-gray-500 ml-auto">${a.length} items</span>
                            </h2>
                            <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
                                ${a
                                  .map(
                                    (o) => `
                                    <div class="flex items-center gap-3 p-3 bg-gray-50 rounded-xl hover:bg-emerald-50 transition-colors">
                                        <input type="checkbox" class="ingredient-checkbox w-5 h-5 text-emerald-600 rounded border-gray-300"/>
                                        <span class="text-gray-700">
                                            <span class="font-medium text-gray-900">${o.measure}</span> ${o.ingredient}
                                        </span>
                                    </div>
                                `,
                                  )
                                  .join("")}
                            </div>
                        </div>
                        
                        <!-- Instructions -->
                        <div class="bg-white rounded-2xl shadow-lg p-6">
                            <h2 class="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                                <i class="fa-solid fa-shoe-prints text-emerald-600"></i>
                                Instructions
                            </h2>
                            <div class="space-y-4">
                                ${r
                                  .map(
                                    (o, i) => `
                                    <div class="flex gap-4 p-4 rounded-xl hover:bg-gray-50 transition-colors">
                                        <div class="w-10 h-10 rounded-full bg-emerald-600 text-white flex items-center justify-center font-bold shrink-0">
                                            ${i + 1}
                                        </div>
                                        <p class="text-gray-700 leading-relaxed pt-2">${o}</p>
                                    </div>
                                `,
                                  )
                                  .join("")}
                            </div>
                        </div>
                        
                        ${
                          e.strYoutube
                            ? `
                        <!-- Video Section -->
                        <div class="bg-white rounded-2xl shadow-lg p-6">
                            <h2 class="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                                <i class="fa-solid fa-video text-red-500"></i>
                                Video Tutorial
                            </h2>
                            <div class="relative aspect-video rounded-xl overflow-hidden bg-gray-100">
                                <iframe 
                                    src="https://www.youtube.com/embed/${e.strYoutube.split("v=")[1]}" 
                                    class="absolute inset-0 w-full h-full"
                                    frameborder="0" 
                                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                                    allowfullscreen>
                                </iframe>
                            </div>
                        </div>
                        `
                            : ""
                        }
                    </div>
                    
                    <!-- Right Column - Nutrition -->
                    <div class="space-y-6">
                        <!-- Nutrition Facts -->
                        <div class="bg-white rounded-2xl shadow-lg p-6 sticky top-24">
                            <h2 class="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                                <i class="fa-solid fa-chart-pie text-emerald-600"></i>
                                Nutrition Facts
                            </h2>
                            <div id="nutrition-facts-container">
                                ${t ? this.createNutritionContent(t) : this.createNutritionLoadingState()}
                            </div>
                        </div>
                        
                        <!-- Source/Credit -->
                        ${
                          e.strSource
                            ? `
                        <div class="bg-white rounded-2xl shadow-lg p-6">
                            <h3 class="text-sm font-semibold text-gray-900 mb-2">Recipe Source</h3>
                            <a href="${e.strSource}" target="_blank" class="text-emerald-600 hover:text-emerald-700 text-sm flex items-center gap-2">
                                <i class="fa-solid fa-external-link"></i>
                                View Original Recipe
                            </a>
                        </div>
                        `
                            : ""
                        }
                    </div>
                </div>
            </div>
        `;
  }
  setupMealDetailPageListeners(e, t) {
    var a, r, o;
    ((a = document.getElementById("back-to-meals-btn")) == null ||
      a.addEventListener("click", () => {
        this.navigateTo("meals");
      }),
      (r = document.getElementById("add-to-plan-detail-btn")) == null ||
        r.addEventListener("click", () => {
          (stateManager.updateState({
            selectedMeal: e,
          }),
            this.showMealPlanModal(e.idMeal));
        }),
      (o = document.getElementById("log-meal-btn")) == null ||
        o.addEventListener("click", () => {
          this.showLogMealModal(e);
        }));
  }
  closeMealDetail() {
    (this.navigateTo("meals"),
      stateManager.updateState({
        selectedMeal: null,
        selectedMealId: null,
      }));
  }
  showNotification(e, t = "info") {
    const a = {
        success: "bg-emerald-500",
        error: "bg-red-500",
        info: "bg-blue-500",
        warning: "bg-amber-500",
      },
      r = document.createElement("div");
    ((r.className = `fixed bottom-4 right-4 ${a[t]} text-white px-6 py-3 rounded-lg shadow-lg z-50 toast-notification`),
      (r.textContent = e),
      document.body.appendChild(r),
      setTimeout(() => r.remove(), 3e3));
  }
  handleStateChange(e) {}
  showSettingsPage() {
    (this.toggleSections(
      [
        "search-filters-section",
        "featured-recipes-section",
        "meal-categories-section",
        "all-recipes-section",
        "nutritional-insights-section",
      ],
      !1,
    ),
      this.renderSettingsSection());
  }
  renderSettingsSection() {
    let e = document.getElementById("settings-section");
    if (!e) {
      ((e = document.createElement("section")),
        (e.id = "settings-section"),
        (e.className = "px-8 py-8 bg-gray-50 min-h-screen"));
      const a = document.getElementById("main-content"),
        r = document.getElementById("footer");
      a.insertBefore(e, r);
    }
    e.style.display = "";
    const t = stateManager.getState().userSettings;
    ((e.innerHTML = `
            <div class="max-w-3xl mx-auto">
                <div class="space-y-6">
                    <!-- Profile Settings -->
                    <div class="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                        <h3 class="text-lg font-bold text-gray-900 mb-1">Profile</h3>
                        <p class="text-sm text-gray-500 mb-4">Your personal information</p>
                        
                        <div class="grid grid-cols-2 gap-4">
                            <div>
                                <label class="block text-sm font-medium text-gray-700 mb-1">Age</label>
                                <input type="number" id="setting-age" value="${t.age || 30}" 
                                    class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"/>
                            </div>
                            <div>
                                <label class="block text-sm font-medium text-gray-700 mb-1">Gender</label>
                                <select id="setting-gender" class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500">
                                    <option value="male" ${t.gender === "male" ? "selected" : ""}>Male</option>
                                    <option value="female" ${t.gender === "female" ? "selected" : ""}>Female</option>
                                    <option value="other" ${t.gender === "other" ? "selected" : ""}>Other</option>
                                </select>
                            </div>
                            <div>
                                <label class="block text-sm font-medium text-gray-700 mb-1">Weight (kg)</label>
                                <input type="number" id="setting-weight" value="${t.weight}" 
                                    class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"/>
                            </div>
                            <div>
                                <label class="block text-sm font-medium text-gray-700 mb-1">Height (cm)</label>
                                <input type="number" id="setting-height" value="${t.height}" 
                                    class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"/>
                            </div>
                        </div>
                    </div>

                    <!-- Nutrition Goals -->
                    <div class="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                        <h3 class="text-lg font-bold text-gray-900 mb-1">Nutrition Goals</h3>
                        <p class="text-sm text-gray-500 mb-4">Set your daily nutrition targets</p>
                        
                        <div class="grid grid-cols-2 gap-4">
                            <div>
                                <label class="block text-sm font-medium text-gray-700 mb-1">Daily Calories</label>
                                <input type="number" id="setting-calories" value="${t.calorieGoal}" 
                                    class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"/>
                            </div>
                            <div>
                                <label class="block text-sm font-medium text-gray-700 mb-1">Protein (g)</label>
                                <input type="number" id="setting-protein" value="${t.proteinGoal}" 
                                    class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"/>
                            </div>
                            <div>
                                <label class="block text-sm font-medium text-gray-700 mb-1">Carbs (g)</label>
                                <input type="number" id="setting-carbs" value="${t.carbsGoal}" 
                                    class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"/>
                            </div>
                            <div>
                                <label class="block text-sm font-medium text-gray-700 mb-1">Fat (g)</label>
                                <input type="number" id="setting-fat" value="${t.fatGoal}" 
                                    class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"/>
                            </div>
                        </div>
                    </div>

                    <!-- Water Goals -->
                    <div class="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                        <h3 class="text-lg font-bold text-gray-900 mb-1">Hydration</h3>
                        <p class="text-sm text-gray-500 mb-4">Set your water intake goals</p>
                        
                        <div class="grid grid-cols-2 gap-4">
                            <div>
                                <label class="block text-sm font-medium text-gray-700 mb-1">Daily Water Goal (ml)</label>
                                <input type="number" id="setting-water" value="${t.waterGoal}" 
                                    class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"/>
                            </div>
                            <div>
                                <label class="block text-sm font-medium text-gray-700 mb-1">Glass Size (ml)</label>
                                <input type="number" id="setting-glass" value="${t.waterGlassSize}" 
                                    class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"/>
                            </div>
                        </div>
                    </div>

                    <!-- Activity Level -->
                    <div class="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                        <h3 class="text-lg font-bold text-gray-900 mb-1">Activity Level</h3>
                        <p class="text-sm text-gray-500 mb-4">How active are you on a typical day?</p>
                        
                        <div class="grid grid-cols-5 gap-3" id="activity-level-selector">
                            ${[
                              "sedentary",
                              "light",
                              "moderate",
                              "active",
                              "very_active",
                            ]
                              .map(
                                (a) => `
                                <button class="activity-level-btn px-4 py-3 rounded-xl text-center transition-all ${t.activityLevel === a ? "bg-emerald-600 text-white" : "bg-gray-100 text-gray-700 hover:bg-gray-200"}" data-level="${a}">
                                    <i class="fa-solid ${this.getActivityIcon(a)} text-lg mb-1"></i>
                                    <p class="text-xs font-medium capitalize">${a.replace("_", " ")}</p>
                                </button>
                            `,
                              )
                              .join("")}
                        </div>
                    </div>

                    <!-- Save Button -->
                    <button id="save-settings-btn" class="w-full py-4 bg-emerald-600 text-white rounded-xl font-bold hover:bg-emerald-700 transition-all flex items-center justify-center gap-2">
                        <i class="fa-solid fa-check"></i>
                        Save Settings
                    </button>

                    <!-- Reset Data -->
                    <div class="bg-red-50 rounded-2xl p-6 border border-red-200">
                        <h3 class="text-lg font-bold text-red-700 mb-1">Danger Zone</h3>
                        <p class="text-sm text-red-600 mb-4">These actions cannot be undone</p>
                        <button id="reset-data-btn" class="px-6 py-2 bg-red-600 text-white rounded-lg font-semibold hover:bg-red-700 transition-all">
                            Reset All Data
                        </button>
                    </div>
                </div>
            </div>
        `),
      this.setupSettingsListeners());
  }
  getActivityIcon(e) {
    return (
      {
        sedentary: "fa-couch",
        light: "fa-person-walking",
        moderate: "fa-person-running",
        active: "fa-person-biking",
        very_active: "fa-person-swimming",
      }[e] || "fa-person"
    );
  }
  setupSettingsListeners() {
    var e, t;
    (document.querySelectorAll(".activity-level-btn").forEach((a) => {
      a.addEventListener("click", () => {
        (document.querySelectorAll(".activity-level-btn").forEach((r) => {
          (r.classList.remove("bg-emerald-600", "text-white"),
            r.classList.add("bg-gray-100", "text-gray-700"));
        }),
          a.classList.add("bg-emerald-600", "text-white"),
          a.classList.remove("bg-gray-100", "text-gray-700"));
      });
    }),
      (e = document.getElementById("save-settings-btn")) == null ||
        e.addEventListener("click", () => {
          var r, o, i, l, n, d, u, m, p, f, b;
          const a = {
            age:
              parseInt(
                (r = document.getElementById("setting-age")) == null
                  ? void 0
                  : r.value,
              ) || 30,
            gender:
              ((o = document.getElementById("setting-gender")) == null
                ? void 0
                : o.value) || "male",
            weight:
              parseInt(
                (i = document.getElementById("setting-weight")) == null
                  ? void 0
                  : i.value,
              ) || 70,
            height:
              parseInt(
                (l = document.getElementById("setting-height")) == null
                  ? void 0
                  : l.value,
              ) || 170,
            calorieGoal:
              parseInt(
                (n = document.getElementById("setting-calories")) == null
                  ? void 0
                  : n.value,
              ) || 2e3,
            proteinGoal:
              parseInt(
                (d = document.getElementById("setting-protein")) == null
                  ? void 0
                  : d.value,
              ) || 50,
            carbsGoal:
              parseInt(
                (u = document.getElementById("setting-carbs")) == null
                  ? void 0
                  : u.value,
              ) || 250,
            fatGoal:
              parseInt(
                (m = document.getElementById("setting-fat")) == null
                  ? void 0
                  : m.value,
              ) || 65,
            waterGoal:
              parseInt(
                (p = document.getElementById("setting-water")) == null
                  ? void 0
                  : p.value,
              ) || 2e3,
            waterGlassSize:
              parseInt(
                (f = document.getElementById("setting-glass")) == null
                  ? void 0
                  : f.value,
              ) || 250,
            activityLevel:
              ((b = document.querySelector(
                ".activity-level-btn.bg-emerald-600",
              )) == null
                ? void 0
                : b.dataset.level) || "moderate",
          };
          (stateManager.updateUserSettings(a),
            this.showNotification("Settings saved successfully!", "success"));
        }),
      (t = document.getElementById("reset-data-btn")) == null ||
        t.addEventListener("click", () => {
          confirm(
            "Are you sure you want to reset all data? This cannot be undone.",
          ) && (localStorage.clear(), window.location.reload());
        }));
  }
  showProductsPage() {
    (this.toggleSections(
      [
        "search-filters-section",
        "featured-recipes-section",
        "meal-categories-section",
        "all-recipes-section",
        "meal-planning-section",
        "nutritional-insights-section",
      ],
      !1,
    ),
      this.renderProductsSection());
  }
  async renderProductsSection() {
    let e = document.getElementById("products-section");
    if (!e) {
      ((e = document.createElement("section")),
        (e.id = "products-section"),
        (e.className = "px-8 py-8 bg-gray-50 min-h-screen"));
      const a = document.getElementById("main-content"),
        r = document.getElementById("footer");
      a.insertBefore(e, r);
    }
    e.style.display = "";
    const t = await productService.getPopularCategories();
    ((e.innerHTML = `
            <div class="max-w-7xl mx-auto">
                <!-- Search Header -->
                <div class="bg-gradient-to-r from-emerald-600 to-teal-600 rounded-2xl p-6 mb-6 text-white">
                    <h2 class="text-2xl font-bold mb-2">
                        <i class="fa-solid fa-barcode mr-2"></i>
                        Product Search & Barcode Scanner
                    </h2>
                    <p class="opacity-90 mb-4">Search for packaged food products to view nutrition information</p>
                    
                    <div class="flex gap-3">
                        <div class="flex-1 relative">
                            <input type="text" id="product-search-input" 
                                placeholder="Search by product name (e.stateManager., Cheerios, Nutella, Coca-Cola...)" 
                                class="w-full px-5 py-3.5 pr-12 bg-white/90 backdrop-blur-sm text-gray-900 rounded-xl placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-white/50"/>
                            <i class="fa-solid fa-search absolute right-4 top-1/2 -translate-y-1/2 text-gray-400"></i>
                        </div>
                        <button id="search-product-btn" class="px-6 py-3.5 bg-white text-emerald-700 rounded-xl font-semibold hover:bg-gray-100 transition-all">
                            Search
                        </button>
                    </div>
                    
                    <div class="flex items-center gap-4 mt-4">
                        <div class="flex-1 h-px bg-white/30"></div>
                        <span class="text-sm opacity-80">or</span>
                        <div class="flex-1 h-px bg-white/30"></div>
                    </div>
                    
                    <div class="mt-4 flex gap-3">
                        <div class="flex-1 relative">
                            <input type="text" id="barcode-input" 
                                placeholder="Enter barcode number (e.stateManager., 7613034626844)" 
                                class="w-full px-5 py-3.5 pr-12 bg-white/90 backdrop-blur-sm text-gray-900 rounded-xl placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-white/50"/>
                            <i class="fa-solid fa-barcode absolute right-4 top-1/2 -translate-y-1/2 text-gray-400"></i>
                        </div>
                        <button id="lookup-barcode-btn" class="px-6 py-3.5 bg-amber-500 text-white rounded-xl font-semibold hover:bg-amber-600 transition-all">
                            <i class="fa-solid fa-search mr-2"></i>Lookup
                        </button>
                    </div>
                </div>
                
                <!-- Nutrition Grade Filter -->
                <div class="flex items-center gap-4 mb-6">
                    <span class="text-sm font-medium text-gray-700">Filter by Nutri-Score:</span>
                    <div class="flex gap-2">
                        <button class="nutri-score-filter px-4 py-2 rounded-lg text-sm font-bold transition-all bg-gray-100 text-gray-700 hover:bg-gray-200" data-grade="">All</button>
                        <button class="nutri-score-filter px-4 py-2 rounded-lg text-sm font-bold transition-all bg-green-100 text-green-700 hover:bg-green-200" data-grade="a">A</button>
                        <button class="nutri-score-filter px-4 py-2 rounded-lg text-sm font-bold transition-all bg-lime-100 text-lime-700 hover:bg-lime-200" data-grade="b">B</button>
                        <button class="nutri-score-filter px-4 py-2 rounded-lg text-sm font-bold transition-all bg-yellow-100 text-yellow-700 hover:bg-yellow-200" data-grade="c">C</button>
                        <button class="nutri-score-filter px-4 py-2 rounded-lg text-sm font-bold transition-all bg-orange-100 text-orange-700 hover:bg-orange-200" data-grade="d">D</button>
                        <button class="nutri-score-filter px-4 py-2 rounded-lg text-sm font-bold transition-all bg-red-100 text-red-700 hover:bg-red-200" data-grade="e">E</button>
                    </div>
                </div>
                
                <!-- Category Buttons -->
                <div class="mb-6">
                    <h3 class="text-lg font-semibold text-gray-900 mb-3">Browse by Category</h3>
                    <div class="flex gap-3 overflow-x-auto pb-2">
                        ${t.map((a) => uiComponents.createProductCategoryButton(a)).join("")}
                    </div>
                </div>

                <!-- Results Info -->
                <div class="flex items-center justify-between mb-4">
                    <p id="products-count" class="text-sm text-gray-600">Search for products to see results</p>
                </div>

                <!-- Products Grid -->
                <div class="grid grid-cols-4 gap-5" id="products-grid">
                    <!-- Products will be loaded here -->
                </div>
                
                <!-- Loading State -->
                <div id="products-loading" class="hidden py-12">
                    ${uiComponents.createLoadingSpinner()}
                </div>
                
                <!-- Empty State -->
                <div id="products-empty" class="py-12">
                    <div class="text-center">
                        <div class="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                            <i class="fa-solid fa-box-open text-gray-400 text-3xl"></i>
                        </div>
                        <p class="text-gray-500 text-lg mb-2">No products to display</p>
                        <p class="text-gray-400 text-sm">Search for a product or browse by category</p>
                    </div>
                </div>
            </div>
        `),
      this.setupProductsListeners(),
      this.setupTodayLogListeners());
  }
  setupProductsListeners() {
    var e, t, a, r, o;
    ((e = document.getElementById("search-product-btn")) == null ||
      e.addEventListener("click", () => {
        var l;
        const i =
          (l = document.getElementById("product-search-input")) == null
            ? void 0
            : l.value.trim();
        i && this.searchProducts(i);
      }),
      (t = document.getElementById("product-search-input")) == null ||
        t.addEventListener("keypress", (i) => {
          if (i.key === "Enter") {
            const l = i.target.value.trim();
            l && this.searchProducts(l);
          }
        }),
      (a = document.getElementById("lookup-barcode-btn")) == null ||
        a.addEventListener("click", () => {
          var l;
          const i =
            (l = document.getElementById("barcode-input")) == null
              ? void 0
              : l.value.trim();
          i && this.lookupBarcode(i);
        }),
      (r = document.getElementById("barcode-input")) == null ||
        r.addEventListener("keypress", (i) => {
          if (i.key === "Enter") {
            const l = i.target.value.trim();
            l && this.lookupBarcode(l);
          }
        }),
      document.querySelectorAll(".nutri-score-filter").forEach((i) => {
        i.addEventListener("click", () => {
          var d;
          (document.querySelectorAll(".nutri-score-filter").forEach((u) => {
            u.classList.remove("ring-2", "ring-gray-900");
          }),
            i.classList.add("ring-2", "ring-gray-900"));
          const l = i.dataset.grade,
            n =
              ((d = document.getElementById("product-search-input")) == null
                ? void 0
                : d.value.trim()) || "";
          n && this.searchProducts(n, l);
        });
      }),
      document.querySelectorAll(".product-category-btn").forEach((i) => {
        i.addEventListener("click", () => {
          const l = i.dataset.category;
          this.searchProductsByCategory(l);
        });
      }),
      (o = document.getElementById("products-grid")) == null ||
        o.addEventListener("click", (i) => {
          const l = i.target.closest(".product-card");
          if (l) {
            const n = l.dataset.barcode;
            this.showProductDetail(n);
          }
        }));
  }
  async searchProducts(e, t = "") {
    const a = document.getElementById("products-grid"),
      r = document.getElementById("products-loading"),
      o = document.getElementById("products-empty"),
      i = document.getElementById("products-count");
    if (a) {
      (r.classList.remove("hidden"),
        o.classList.add("hidden"),
        (a.innerHTML = ""));
      try {
        const l = {
          searchTerms: e,
          pageSize: 24,
        };
        t && (l.nutritionGrade = t);
        const n = await productService.searchProducts(l);
        (r.classList.add("hidden"),
          n.products.length > 0
            ? ((a.innerHTML = n.products
                .map((d) => uiComponents.createProductCard(d))
                .join("")),
              (i.textContent = `Found ${n.count} products for "${e}"`))
            : (o.classList.remove("hidden"),
              (i.textContent = `No products found for "${e}"`)),
          stateManager.updateState({
            searchedProducts: n.products,
          }));
      } catch (l) {
        (console.error("Product search error:", l),
          r.classList.add("hidden"),
          o.classList.remove("hidden"),
          (i.textContent = "Error searching products"),
          this.showNotification(
            "Failed to search products. Please try again.",
            "error",
          ));
      }
    }
  }
  async searchProductsByCategory(e) {
    const t = document.getElementById("products-grid"),
      a = document.getElementById("products-loading"),
      r = document.getElementById("products-empty"),
      o = document.getElementById("products-count");
    if (t) {
      (a.classList.remove("hidden"),
        r.classList.add("hidden"),
        (t.innerHTML = ""));
      try {
        const i = await productService.getProductsByCategory(e);
        (a.classList.add("hidden"),
          i.products.length > 0
            ? ((t.innerHTML = i.products
                .map((l) => uiComponents.createProductCard(l))
                .join("")),
              (o.textContent = `Found ${i.count} products in ${e.replace(/_/g, " ")}`))
            : (r.classList.remove("hidden"),
              (o.textContent = `No products found in ${e.replace(/_/g, " ")}`)),
          stateManager.updateState({
            searchedProducts: i.products,
          }));
      } catch (i) {
        (console.error("Category search error:", i),
          a.classList.add("hidden"),
          r.classList.remove("hidden"),
          this.showNotification("Failed to load category products.", "error"));
      }
    }
  }
  async lookupBarcode(e) {
    const t = document.getElementById("products-loading"),
      a = document.getElementById("products-grid"),
      r = document.getElementById("products-empty"),
      o = document.getElementById("products-count");
    (t.classList.remove("hidden"),
      (a.innerHTML = ""),
      r.classList.add("hidden"));
    try {
      const i = await productService.getProductByBarcode(e);
      (t.classList.add("hidden"),
        i
          ? ((a.innerHTML = uiComponents.createProductCard(i)),
            (o.textContent = `Found product: ${i.name}`),
            stateManager.updateState({
              searchedProducts: [i],
            }),
            this.showProductDetail(e))
          : (r.classList.remove("hidden"),
            (o.textContent = `No product found with barcode: ${e}`),
            this.showNotification("Product not found in database", "error")));
    } catch (i) {
      (console.error("Barcode lookup error:", i),
        t.classList.add("hidden"),
        r.classList.remove("hidden"),
        this.showNotification("Failed to lookup barcode.", "error"));
    }
  }
  async showProductDetail(e) {
    var i, l;
    let t =
      (i = stateManager.getState().searchedProducts) == null
        ? void 0
        : i.find((n) => n.barcode === e);
    if ((t || (t = await productService.getProductByBarcode(e)), !t)) {
      this.showNotification("Product not found", "error");
      return;
    }
    const a = productService.getNutriScoreInfo(t.nutritionGrade),
      r = productService.getNovaGroupInfo(t.novaGroup),
      o = document.createElement("div");
    ((o.className =
      "fixed inset-0 bg-black/50 flex items-center justify-center z-50"),
      (o.id = "product-detail-modal"),
      (o.innerHTML = `
            <div class="bg-white rounded-2xl max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto">
                ${uiComponents.createProductDetailContent(t, a, r)}
            </div>
        `),
      document.body.appendChild(o),
      o.querySelectorAll(".close-product-modal").forEach((n) => {
        n.addEventListener("click", () => o.remove());
      }),
      o.addEventListener("click", (n) => {
        n.target === o && o.remove();
      }),
      (l = o.querySelector(".add-product-to-log")) == null ||
        l.addEventListener("click", () => {
          (this.logFoodToDaily(t), o.remove());
        }));
  }
  logFoodToDaily(e) {
    var r, o, i, l;
    const t = stateManager.getTodayString(),
      a = stateManager.getState().dailyLog || {};
    (a[t] ||
      (a[t] = {
        totalCalories: 0,
        totalProtein: 0,
        totalCarbs: 0,
        totalFat: 0,
        meals: [],
      }),
      (a[t].totalCalories += Math.round(
        ((r = e.nutrition) == null ? void 0 : r.calories) || 0,
      )),
      (a[t].totalProtein += Math.round(
        ((o = e.nutrition) == null ? void 0 : o.protein) || 0,
      )),
      (a[t].totalCarbs += Math.round(
        ((i = e.nutrition) == null ? void 0 : i.carbs) || 0,
      )),
      (a[t].totalFat += Math.round(
        ((l = e.nutrition) == null ? void 0 : l.fat) || 0,
      )),
      a[t].meals.push({
        type: "product",
        name: e.name,
        brand: e.brand,
        barcode: e.barcode,
        serving: "100g",
        nutrition: e.nutrition,
        loggedAt: new Date().toISOString(),
      }),
      stateManager.updateState(
        {
          dailyLog: a,
        },
        !0,
      ),
      this.showNotification(
        `${e.name} logged to your daily intake! 📝`,
        "success",
      ),
      this.updateFoodLogPage());
  }
  showLogMealModal(e) {
    var o, i, l, n, d, u, m, p, f, b, v;
    const t =
        (o = stateManager.getState().mealNutritionCache) == null
          ? void 0
          : o[e.idMeal],
      a = document.createElement("div");
    ((a.className =
      "fixed inset-0 bg-black/50 flex items-center justify-center z-50"),
      (a.id = "log-meal-modal"),
      (a.innerHTML = `
            <div class="bg-white rounded-2xl p-6 max-w-md w-full mx-4">
                <div class="flex items-center gap-4 mb-6">
                    <img src="${e.strMealThumb}" alt="${e.strMeal}" class="w-16 h-16 rounded-xl object-cover"/>
                    <div>
                        <h3 class="text-xl font-bold text-gray-900">Log This Meal</h3>
                        <p class="text-gray-500 text-sm">${e.strMeal}</p>
                    </div>
                </div>
                
                <div class="mb-6">
                    <label class="block text-sm font-semibold text-gray-700 mb-2">Number of Servings</label>
                    <div class="flex items-center gap-3">
                        <button id="decrease-servings" class="w-10 h-10 rounded-lg bg-gray-100 hover:bg-gray-200 flex items-center justify-center">
                            <i class="fa-solid fa-minus text-gray-600"></i>
                        </button>
                        <input type="number" id="meal-servings" value="1" min="0.5" max="10" step="0.5" 
                            class="w-20 text-center text-xl font-bold border-2 border-gray-200 rounded-lg py-2"/>
                        <button id="increase-servings" class="w-10 h-10 rounded-lg bg-gray-100 hover:bg-gray-200 flex items-center justify-center">
                            <i class="fa-solid fa-plus text-gray-600"></i>
                        </button>
                    </div>
                </div>
                
                ${
                  t
                    ? `
                <div class="bg-emerald-50 rounded-xl p-4 mb-6">
                    <p class="text-sm text-gray-600 mb-2">Estimated nutrition per serving:</p>
                    <div class="grid grid-cols-4 gap-2 text-center">
                        <div>
                            <p class="text-lg font-bold text-emerald-600" id="modal-calories">${t.caloriesPerServing}</p>
                            <p class="text-xs text-gray-500">Calories</p>
                        </div>
                        <div>
                            <p class="text-lg font-bold text-blue-600" id="modal-protein">${((l = (i = t.macros) == null ? void 0 : i.protein) == null ? void 0 : l.amount) || 0}g</p>
                            <p class="text-xs text-gray-500">Protein</p>
                        </div>
                        <div>
                            <p class="text-lg font-bold text-amber-600" id="modal-carbs">${((d = (n = t.macros) == null ? void 0 : n.carbs) == null ? void 0 : d.amount) || 0}g</p>
                            <p class="text-xs text-gray-500">Carbs</p>
                        </div>
                        <div>
                            <p class="text-lg font-bold text-purple-600" id="modal-fat">${((m = (u = t.macros) == null ? void 0 : u.fat) == null ? void 0 : m.amount) || 0}g</p>
                            <p class="text-xs text-gray-500">Fat</p>
                        </div>
                    </div>
                </div>
                `
                    : `
                <div class="bg-gray-50 rounded-xl p-4 mb-6">
                    <p class="text-sm text-gray-500 text-center">Nutrition information not available for this meal</p>
                </div>
                `
                }
                
                <div class="flex gap-3">
                    <button id="cancel-log-meal" class="flex-1 py-3 bg-gray-100 text-gray-700 rounded-xl font-semibold hover:bg-gray-200 transition-all">
                        Cancel
                    </button>
                    <button id="confirm-log-meal" class="flex-1 py-3 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 transition-all">
                        <i class="fa-solid fa-clipboard-list mr-2"></i>
                        Log Meal
                    </button>
                </div>
            </div>
        `),
      document.body.appendChild(a));
    const r = a.querySelector("#meal-servings");
    ((p = a.querySelector("#decrease-servings")) == null ||
      p.addEventListener("click", () => {
        const y = parseFloat(r.value);
        y > 0.5 && (r.value = (y - 0.5).toFixed(1));
      }),
      (f = a.querySelector("#increase-servings")) == null ||
        f.addEventListener("click", () => {
          const y = parseFloat(r.value);
          y < 10 && (r.value = (y + 0.5).toFixed(1));
        }),
      (b = a.querySelector("#cancel-log-meal")) == null ||
        b.addEventListener("click", () => {
          a.remove();
        }),
      (v = a.querySelector("#confirm-log-meal")) == null ||
        v.addEventListener("click", () => {
          var w;
          const y = parseFloat(r.value) || 1,
            $ =
              ((w = stateManager.getState().mealNutritionCache) == null
                ? void 0
                : w[e.idMeal]) || t;
          (this.logMealToDaily(e, y, $), a.remove());
        }),
      a.addEventListener("click", (y) => {
        y.target === a && a.remove();
      }));
  }
  logMealToDaily(e, t, a) {
    var l, n, d, u, m, p;
    const r = stateManager.getTodayString(),
      o = stateManager.getState().dailyLog || {};
    o[r] ||
      (o[r] = {
        totalCalories: 0,
        totalProtein: 0,
        totalCarbs: 0,
        totalFat: 0,
        meals: [],
      });
    const i = {
      calories: a ? Math.round(a.caloriesPerServing * t) : 0,
      protein: a
        ? Math.round(
            (((n = (l = a.macros) == null ? void 0 : l.protein) == null
              ? void 0
              : n.amount) || 0) * t,
          )
        : 0,
      carbs: a
        ? Math.round(
            (((u = (d = a.macros) == null ? void 0 : d.carbs) == null
              ? void 0
              : u.amount) || 0) * t,
          )
        : 0,
      fat: a
        ? Math.round(
            (((p = (m = a.macros) == null ? void 0 : m.fat) == null
              ? void 0
              : p.amount) || 0) * t,
          )
        : 0,
    };
    ((o[r].totalCalories += i.calories),
      (o[r].totalProtein += i.protein),
      (o[r].totalCarbs += i.carbs),
      (o[r].totalFat += i.fat),
      o[r].meals.push({
        type: "meal",
        name: e.strMeal,
        mealId: e.idMeal,
        category: e.strCategory,
        thumbnail: e.strMealThumb,
        servings: t,
        nutrition: i,
        loggedAt: new Date().toISOString(),
      }),
      stateManager.updateState(
        {
          dailyLog: o,
        },
        !0,
      ),
      Swal.fire({
        title: "Meal Logged!",
        html: `<p class="text-gray-600">${e.strMeal} (${t} serving${t !== 1 ? "s" : ""}) has been added to your daily log.</p>
                   ${i.calories > 0 ? `<p class="text-emerald-600 font-semibold mt-2">+${i.calories} calories</p>` : ""}`,
        icon: "success",
        confirmButtonColor: "#10b981",
        timer: 2e3,
        showConfirmButton: !1,
      }),
      this.updateFoodLogPage());
  }
  showFoodLogPage() {
    (this.toggleSections(
      [
        "search-filters-section",
        "featured-recipes-section",
        "meal-categories-section",
        "all-recipes-section",
        "meal-planning-section",
        "nutritional-insights-section",
      ],
      !1,
    ),
      this.renderFoodLogSection());
  }
  renderFoodLogSection() {
    var o, i;
    let e = document.getElementById("foodlog-section");
    if (!e) {
      ((e = document.createElement("section")),
        (e.id = "foodlog-section"),
        (e.className = "px-8 py-8 bg-gray-50 min-h-screen"));
      const l = document.getElementById("main-content"),
        n = document.getElementById("footer");
      l.insertBefore(e, n);
    }
    e.style.display = "";
    const t = this.getTodayLogSummary(),
      a = this.getWeeklyLogData(),
      r = stateManager.getState().userGoals || {
        dailyCalories: 2e3,
        dailyProtein: 50,
        dailyCarbs: 250,
        dailyFat: 65,
      };
    ((e.innerHTML = `
            <div class="max-w-7xl mx-auto">
                <!-- Page Header -->
                <div class="bg-linear-to-r from-indigo-600 to-purple-600 rounded-2xl p-6 mb-6 text-white">
                    <div class="flex items-center justify-between">
                        <div>
                            <h2 class="text-2xl font-bold mb-2">
                                <i class="fa-solid fa-clipboard-list mr-2"></i>
                                Daily Food Log
                            </h2>
                            <p class="opacity-90">Track and monitor your daily nutrition intake</p>
                        </div>
                        <div class="text-right">
                            <p class="text-sm opacity-80">Today</p>
                            <p class="text-xl font-bold">${new Date().toLocaleDateString(
                              "en-US",
                              {
                                weekday: "long",
                                month: "short",
                                day: "numeric",
                              },
                            )}</p>
                        </div>
                    </div>
                </div>
                
                <!-- Today's Summary with Progress -->
                <div id="foodlog-today-section" class="bg-white rounded-2xl p-6 mb-6 border-2 border-gray-200">
                    <h3 class="text-lg font-bold text-gray-900 mb-4">
                        <i class="fa-solid fa-fire text-orange-500 mr-2"></i>
                        Today's Nutrition
                    </h3>
                    
                    <!-- Progress Bars -->
                    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                        ${this.renderNutritionProgress("Calories", t.totalCalories, r.dailyCalories, "kcal", "emerald")}
                        ${this.renderNutritionProgress("Protein", t.totalProtein, r.dailyProtein, "g", "blue")}
                        ${this.renderNutritionProgress("Carbs", t.totalCarbs, r.dailyCarbs, "g", "amber")}
                        ${this.renderNutritionProgress("Fat", t.totalFat, r.dailyFat, "g", "purple")}
                    </div>
                    
                    <!-- Logged Items -->
                    <div class="border-t border-gray-200 pt-4">
                        <div class="flex items-center justify-between mb-3">
                            <h4 class="text-sm font-semibold text-gray-700">Logged Items (${((o = t.meals) == null ? void 0 : o.length) || 0})</h4>
                            ${
                              ((i = t.meals) == null ? void 0 : i.length) > 0
                                ? `
                                <button id="clear-foodlog" class="text-red-500 hover:text-red-600 text-sm font-medium">
                                    <i class="fa-solid fa-trash mr-1"></i>Clear All
                                </button>
                            `
                                : ""
                            }
                        </div>
                        
                        ${this.renderLoggedItemsList(t.meals || [])}
                    </div>
                </div>
                
                <!-- Weekly Overview -->
                <div class="bg-white rounded-2xl p-6 mb-6 border-2 border-gray-200">
                    <h3 class="text-lg font-bold text-gray-900 mb-4">
                        <i class="fa-solid fa-calendar-week text-indigo-500 mr-2"></i>
                        Weekly Overview
                    </h3>
                    
                    <div class="grid grid-cols-7 gap-2">
                        ${a
                          .map(
                            (l) => `
                            <div class="text-center ${l.isToday ? "bg-indigo-100 rounded-xl" : ""}">
                                <p class="text-xs text-gray-500 mb-1">${l.dayName}</p>
                                <p class="text-sm font-medium text-gray-900">${l.date}</p>
                                <div class="mt-2 ${l.calories > 0 ? "text-emerald-600" : "text-gray-300"}">
                                    <p class="text-lg font-bold">${l.calories}</p>
                                    <p class="text-xs">kcal</p>
                                </div>
                                ${l.itemCount > 0 ? `<p class="text-xs text-gray-400 mt-1">${l.itemCount} items</p>` : ""}
                            </div>
                        `,
                          )
                          .join("")}
                    </div>
                </div>
                
                <!-- Quick Stats -->
                <div class="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                    <div class="bg-white rounded-xl p-4 border-2 border-gray-200">
                        <div class="flex items-center gap-3">
                            <div class="w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center">
                                <i class="fa-solid fa-chart-line text-emerald-600 text-xl"></i>
                            </div>
                            <div>
                                <p class="text-sm text-gray-500">Weekly Average</p>
                                <p class="text-xl font-bold text-gray-900">${a.reduce((l, n) => l + n.calories, 0) > 0 ? Math.round(a.reduce((l, n) => l + n.calories, 0) / 7) : 0} kcal</p>
                            </div>
                        </div>
                    </div>
                    
                    <div class="bg-white rounded-xl p-4 border-2 border-gray-200">
                        <div class="flex items-center gap-3">
                            <div class="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                                <i class="fa-solid fa-utensils text-blue-600 text-xl"></i>
                            </div>
                            <div>
                                <p class="text-sm text-gray-500">Total Items This Week</p>
                                <p class="text-xl font-bold text-gray-900">${a.reduce((l, n) => l + n.itemCount, 0)} items</p>
                            </div>
                        </div>
                    </div>
                    
                    <div class="bg-white rounded-xl p-4 border-2 border-gray-200">
                        <div class="flex items-center gap-3">
                            <div class="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center">
                                <i class="fa-solid fa-bullseye text-purple-600 text-xl"></i>
                            </div>
                            <div>
                                <p class="text-sm text-gray-500">Days On Goal</p>
                                <p class="text-xl font-bold text-gray-900">${a.filter((l) => l.calories > 0 && l.calories >= r.dailyCalories * 0.8 && l.calories <= r.dailyCalories * 1.2).length} / 7</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `),
      this.setupFoodLogListeners());
  }
  renderNutritionProgress(e, t, a, r, o) {
    const i = Math.min(Math.round((t / a) * 100), 100),
      l = t > a;
    return `
            <div class="bg-gray-50 rounded-xl p-4">
                <div class="flex items-center justify-between mb-2">
                    <span class="text-sm font-medium text-gray-700">${e}</span>
                    <span class="text-xs ${l ? "text-red-500" : `text-${o}-600`}">${i}%</span>
                </div>
                <div class="w-full bg-gray-200 rounded-full h-2.5 mb-2">
                    <div class="h-2.5 rounded-full ${l ? "bg-red-500" : `bg-${o}-500`}" style="width: ${i}%"></div>
                </div>
                <div class="flex items-center justify-between text-xs">
                    <span class="font-bold ${l ? "text-red-600" : `text-${o}-600`}">${t} ${r}</span>
                    <span class="text-gray-400">/ ${a} ${r}</span>
                </div>
            </div>
        `;
  }
  renderLoggedItemsList(e) {
    return e.length === 0
      ? `
                <div class="text-center py-12">
                    <div class="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                        <i class="fa-solid fa-utensils text-gray-300 text-3xl"></i>
                    </div>
                    <p class="text-gray-500 font-medium mb-2">No food logged today</p>
                    <p class="text-gray-400 text-sm mb-4">Start tracking your nutrition by logging meals or scanning products</p>
                    <div class="flex justify-center gap-3">
                        <a href="#meals" class="inline-flex items-center gap-2 px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-all">
                            <i class="fa-solid fa-plus"></i>
                            Browse Recipes
                        </a>
                        <a id="scanProductBtn" href="/products" class="nav-link inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all">
                            <i class="fa-solid fa-barcode"></i>
                            Scan Product
                        </a>
                    </div>
                </div>
            `
      : `
            <div class="space-y-3 max-h-96 overflow-y-auto">
                ${e
                  .map((t, a) => {
                    var r, o, i, l;
                    return `
                    <div class="flex items-center justify-between bg-gray-50 rounded-xl p-4 hover:bg-gray-100 transition-all">
                        <div class="flex items-center gap-4">
                            ${
                              t.type === "meal" && t.thumbnail
                                ? `<img src="${t.thumbnail}" alt="${t.name}" class="w-14 h-14 rounded-xl object-cover"/>`
                                : `<div class="w-14 h-14 ${t.type === "product" ? "bg-blue-100" : "bg-emerald-100"} rounded-xl flex items-center justify-center">
                                    <i class="fa-solid fa-${t.type === "product" ? "box" : "utensils"} ${t.type === "product" ? "text-blue-600" : "text-emerald-600"} text-xl"></i>
                                </div>`
                            }
                            <div>
                                <p class="font-semibold text-gray-900">${t.name}</p>
                                <p class="text-sm text-gray-500">
                                    ${t.type === "meal" ? `${t.servings} serving${t.servings !== 1 ? "s" : ""}` : t.brand || t.serving || "Product"}
                                    <span class="mx-1">•</span>
                                    <span class="${t.type === "product" ? "text-blue-600" : "text-emerald-600"}">${t.type === "product" ? "Product" : "Recipe"}</span>
                                </p>
                                <p class="text-xs text-gray-400 mt-1">${new Date(
                                  t.loggedAt,
                                ).toLocaleTimeString("en-US", {
                                  hour: "numeric",
                                  minute: "2-digit",
                                })}</p>
                            </div>
                        </div>
                        <div class="flex items-center gap-4">
                            <div class="text-right">
                                <p class="text-lg font-bold text-emerald-600">${((r = t.nutrition) == null ? void 0 : r.calories) || 0}</p>
                                <p class="text-xs text-gray-500">kcal</p>
                            </div>
                            <div class="hidden md:flex gap-2 text-xs text-gray-500">
                                <span class="px-2 py-1 bg-blue-50 rounded">${((o = t.nutrition) == null ? void 0 : o.protein) || 0}g P</span>
                                <span class="px-2 py-1 bg-amber-50 rounded">${((i = t.nutrition) == null ? void 0 : i.carbs) || 0}g C</span>
                                <span class="px-2 py-1 bg-purple-50 rounded">${((l = t.nutrition) == null ? void 0 : l.fat) || 0}g F</span>
                            </div>
                            <button class="remove-foodlog-item text-gray-400 hover:text-red-500 transition-all p-2" data-index="${a}">
                                <i class="fa-solid fa-trash-can"></i>
                            </button>
                        </div>
                    </div>
                `;
                  })
                  .join("")}
            </div>
        `;
  }
  getWeeklyLogData() {
    var r;
    const e = stateManager.getState().dailyLog || {},
      t = new Date(),
      a = [];
    for (let o = 6; o >= 0; o--) {
      const i = new Date(t);
      i.setDate(t.getDate() - o);
      const l = i.toISOString().split("T")[0],
        n = e[l] || {
          totalCalories: 0,
          meals: [],
        };
      a.push({
        dayName: i.toLocaleDateString("en-US", {
          weekday: "short",
        }),
        date: i.getDate(),
        calories: n.totalCalories || 0,
        itemCount: ((r = n.meals) == null ? void 0 : r.length) || 0,
        isToday: o === 0,
      });
    }
    return a;
  }
  setupFoodLogListeners() {
    var e;
    ((e = document.getElementById("clear-foodlog")) == null ||
      e.addEventListener("click", () => {
        Swal.fire({
          title: "Clear Today's Log?",
          text: "This will remove all logged food items for today.",
          icon: "warning",
          showCancelButton: !0,
          confirmButtonColor: "#ef4444",
          cancelButtonColor: "#6b7280",
          confirmButtonText: "Yes, clear it!",
          cancelButtonText: "Cancel",
        }).then((t) => {
          t.isConfirmed &&
            (this.clearTodayLog(),
            this.renderFoodLogSection(),
            Swal.fire({
              title: "Cleared!",
              text: "Your food log has been cleared.",
              icon: "success",
              timer: 1500,
              showConfirmButton: !1,
            }));
        });
      }),
      document.querySelectorAll(".remove-foodlog-item").forEach((t) => {
        t.addEventListener("click", () => {
          const a = parseInt(t.dataset.index);
          (this.removeLoggedItem(a), this.renderFoodLogSection());
        });
      }));
  }
  updateFoodLogPage() {
    const e = document.getElementById("foodlog-section");
    e && e.style.display !== "none" && this.renderFoodLogSection();
  }
  getTodayLogSummary() {
    const e = stateManager.getTodayString();
    return (
      (stateManager.getState().dailyLog || {})[e] || {
        totalCalories: 0,
        totalProtein: 0,
        totalCarbs: 0,
        totalFat: 0,
        meals: [],
      }
    );
  }
  renderTodayLogContent(e) {
    const t = e.meals || [];
    return t.length === 0
      ? `
                <div class="text-center py-8">
                    <div class="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-3">
                        <i class="fa-solid fa-utensils text-gray-400 text-2xl"></i>
                    </div>
                    <p class="text-gray-500">No food logged today</p>
                    <p class="text-gray-400 text-sm">Search and log products to track your intake</p>
                </div>
            `
      : `
            <!-- Nutrition Summary -->
            <div class="grid grid-cols-4 gap-4 mb-4">
                <div class="bg-emerald-50 rounded-xl p-4 text-center">
                    <p class="text-xs text-gray-500 mb-1">Calories</p>
                    <p class="text-2xl font-bold text-emerald-600">${e.totalCalories}</p>
                    <p class="text-xs text-gray-400">kcal</p>
                </div>
                <div class="bg-blue-50 rounded-xl p-4 text-center">
                    <p class="text-xs text-gray-500 mb-1">Protein</p>
                    <p class="text-2xl font-bold text-blue-600">${e.totalProtein}g</p>
                </div>
                <div class="bg-amber-50 rounded-xl p-4 text-center">
                    <p class="text-xs text-gray-500 mb-1">Carbs</p>
                    <p class="text-2xl font-bold text-amber-600">${e.totalCarbs}g</p>
                </div>
                <div class="bg-purple-50 rounded-xl p-4 text-center">
                    <p class="text-xs text-gray-500 mb-1">Fat</p>
                    <p class="text-2xl font-bold text-purple-600">${e.totalFat}g</p>
                </div>
            </div>
            
            <!-- Logged Items -->
            <div class="border-t border-gray-200 pt-4">
                <h4 class="text-sm font-semibold text-gray-700 mb-3">Logged Items (${t.length})</h4>
                <div class="space-y-2 max-h-48 overflow-y-auto">
                    ${t
                      .map((a, r) => {
                        var o;
                        return `
                        <div class="flex items-center justify-between bg-gray-50 rounded-lg p-3">
                            <div class="flex items-center gap-3">
                                ${
                                  a.type === "meal" && a.thumbnail
                                    ? `<img src="${a.thumbnail}" alt="${a.name}" class="w-10 h-10 rounded-lg object-cover"/>`
                                    : `<div class="w-10 h-10 bg-emerald-100 rounded-lg flex items-center justify-center">
                                        <i class="fa-solid fa-${a.type === "product" ? "box" : "utensils"} text-emerald-600"></i>
                                    </div>`
                                }
                                <div>
                                    <p class="font-medium text-gray-900 text-sm">${a.name}</p>
                                    <p class="text-xs text-gray-500">
                                        ${a.type === "meal" ? `${a.servings} serving${a.servings !== 1 ? "s" : ""}` : a.brand || a.serving || ""}
                                        • ${((o = a.nutrition) == null ? void 0 : o.calories) || 0} kcal
                                    </p>
                                </div>
                            </div>
                            <button class="remove-logged-item text-gray-400 hover:text-red-500 transition-all p-2" data-index="${r}">
                                <i class="fa-solid fa-trash-can"></i>
                            </button>
                        </div>
                    `;
                      })
                      .join("")}
                </div>
                <button id="clear-todays-log" class="mt-3 w-full py-2 text-red-600 hover:bg-red-50 rounded-lg text-sm font-medium transition-all">
                    <i class="fa-solid fa-trash mr-2"></i>Clear Today's Log
                </button>
            </div>
        `;
  }
  removeLoggedItem(e) {
    var o, i, l, n;
    const t = stateManager.getTodayString(),
      a = stateManager.getState().dailyLog || {};
    if (!a[t] || !a[t].meals[e]) return;
    const r = a[t].meals[e];
    ((a[t].totalCalories -= Math.round(
      ((o = r.nutrition) == null ? void 0 : o.calories) || 0,
    )),
      (a[t].totalProtein -= Math.round(
        ((i = r.nutrition) == null ? void 0 : i.protein) || 0,
      )),
      (a[t].totalCarbs -= Math.round(
        ((l = r.nutrition) == null ? void 0 : l.carbs) || 0,
      )),
      (a[t].totalFat -= Math.round(
        ((n = r.nutrition) == null ? void 0 : n.fat) || 0,
      )),
      (a[t].totalCalories = Math.max(0, a[t].totalCalories)),
      (a[t].totalProtein = Math.max(0, a[t].totalProtein)),
      (a[t].totalCarbs = Math.max(0, a[t].totalCarbs)),
      (a[t].totalFat = Math.max(0, a[t].totalFat)),
      a[t].meals.splice(e, 1),
      stateManager.updateState(
        {
          dailyLog: a,
        },
        !0,
      ),
      this.showNotification("Item removed from log", "info"),
      this.updateFoodLogPage());
  }
  clearTodayLog() {
    const e = stateManager.getTodayString(),
      t = stateManager.getState().dailyLog || {};
    ((t[e] = {
      totalCalories: 0,
      totalProtein: 0,
      totalCarbs: 0,
      totalFat: 0,
      meals: [],
    }),
      stateManager.updateState(
        {
          dailyLog: t,
        },
        !0,
      ),
      this.showNotification("Today's log cleared", "info"),
      this.updateFoodLogPage());
  }
}
document.addEventListener("DOMContentLoaded", () => {
  window.nutriPlanApp = new NutriPlanApp();
});
window.addEventListener("load", function () {
  setTimeout(() => {
    try {
      if (typeof Plotly < "u") {
        const s = document.getElementById("macro-chart"),
          e = document.getElementById("calorie-chart");
        s && !s.data && createSettingsCard();
      }
    } catch (s) {
      console.error("Chart rendering error:", s);
    }
  }, 1e3);
});
function createSettingsCard() {
  try {
    var s = [
        {
          values: [42, 18, 28, 6],
          labels: ["Protein", "Carbs", "Fat", "Fiber"],
          type: "pie",
          marker: {
            colors: ["#10b981", "#3b82f6", "#8b5cf6", "#f59e0b"],
          },
          textinfo: "label+percent",
          textposition: "inside",
          hovertemplate:
            "<b>%{label}</b><br>%{value}g<br>%{percent}<extra></extra>",
        },
      ],
      e = {
        title: {
          text: "",
          font: {
            size: 0,
          },
        },
        showlegend: !0,
        legend: {
          orientation: "h",
          y: -0.1,
        },
        margin: {
          t: 20,
          r: 20,
          b: 60,
          l: 20,
        },
        plot_bgcolor: "#ffffff",
        paper_bgcolor: "#ffffff",
      },
      t = {
        responsive: !0,
        displayModeBar: !1,
        displaylogo: !1,
      };
    Plotly.newPlot("macro-chart", s, e, t);
    var a = [
        {
          x: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
          y: [1850, 1920, 1780, 2100, 1950, 2200, 2050],
          type: "scatter",
          mode: "lines+markers",
          name: "Actual",
          line: {
            color: "#10b981",
            width: 3,
          },
          marker: {
            size: 8,
            color: "#10b981",
          },
          hovertemplate: "<b>%{x}</b><br>%{y} calories<extra></extra>",
        },
        {
          x: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
          y: [2e3, 2e3, 2e3, 2e3, 2e3, 2e3, 2e3],
          type: "scatter",
          mode: "lines",
          name: "Target",
          line: {
            color: "#ef4444",
            width: 2,
            dash: "dash",
          },
          hovertemplate: "<b>Target</b><br>%{y} calories<extra></extra>",
        },
      ],
      r = {
        title: {
          text: "",
          font: {
            size: 0,
          },
        },
        xaxis: {
          title: "Day of Week",
        },
        yaxis: {
          title: "Calories",
        },
        margin: {
          t: 20,
          r: 20,
          b: 60,
          l: 60,
        },
        plot_bgcolor: "#f9fafb",
        paper_bgcolor: "#ffffff",
        showlegend: !0,
        legend: {
          orientation: "h",
          y: -0.2,
        },
      },
      o = {
        responsive: !0,
        displayModeBar: !1,
        displaylogo: !1,
      };
    Plotly.newPlot("calorie-chart", a, r, o);
  } catch (i) {
    console.error("Initial chart rendering error:", i);
  }
}
