const MEAL_DB_API_BASE_URL = "https://www.themealdb.com/api/json/v1/1";
export default class MealApiService {
  constructor() {}

  async searchMealsByName(mealName) {
    try {
      return (
        (
          await (
            await fetch(
              `${MEAL_DB_API_BASE_URL}/search.php?s=${encodeURIComponent(mealName)}`,
            )
          ).json()
        ).meals || []
      );
    } catch (e) {
      return (console.error("Error searching meals by name:", e), []);
    }
  }
  async searchMealsByFirstLetter(letter) {
    try {
      return (
        (
          await (
            await fetch(`${MEAL_DB_API_BASE_URL}/search.php?f=${letter}`)
          ).json()
        ).meals || []
      );
    } catch (e) {
      return (console.error("Error searching meals by letter:", e), []);
    }
  }
  async filterMealsByIngredient(ingredient) {
    try {
      return (
        (
          await (
            await fetch(
              `${MEAL_DB_API_BASE_URL}/filter.php?i=${encodeURIComponent(ingredient)}`,
            )
          ).json()
        ).meals || []
      );
    } catch (e) {
      return (console.error("Error filtering meals by ingredient:", e), []);
    }
  }
  async filterMealsByCategory(category) {
    try {
      return (
        (
          await (
            await fetch(
              `${MEAL_DB_API_BASE_URL}/filter.php?c=${encodeURIComponent(category)}`,
            )
          ).json()
        ).meals || []
      );
    } catch (e) {
      return (console.error("Error filtering meals by category:", e), []);
    }
  }
  async filterMealsByArea(area) {
    try {
      return (
        (
          await (
            await fetch(
              `${MEAL_DB_API_BASE_URL}/filter.php?a=${encodeURIComponent(area)}`,
            )
          ).json()
        ).meals || []
      );
    } catch (e) {
      return (console.error("Error filtering meals by area:", e), []);
    }
  }
  async getAllCategories() {
    try {
      return (
        (await (await fetch(`${MEAL_DB_API_BASE_URL}/categories.php`)).json())
          .categories || []
      );
    } catch (s) {
      return (console.error("Error fetching categories:", s), []);
    }
  }
  async getCategoryList() {
    try {
      return (
        (await (await fetch(`${MEAL_DB_API_BASE_URL}/list.php?c=list`)).json())
          .meals || []
      );
    } catch (s) {
      return (console.error("Error fetching category list:", s), []);
    }
  }
  async getAreaList() {
    try {
      return (
        (await (await fetch(`${MEAL_DB_API_BASE_URL}/list.php?a=list`)).json())
          .meals || []
      );
    } catch (s) {
      return (console.error("Error fetching area list:", s), []);
    }
  }
  async getIngredientList() {
    try {
      return (
        (await (await fetch(`${MEAL_DB_API_BASE_URL}/list.php?i=list`)).json())
          .meals || []
      );
    } catch (s) {
      return (console.error("Error fetching ingredient list:", s), []);
    }
  }
  async getMealById(mealId) {
    try {
      const t = await (
        await fetch(`${MEAL_DB_API_BASE_URL}/lookup.php?i=${mealId}`)
      ).json();
      return t.meals ? t.meals[0] : null;
    } catch (e) {
      return (console.error("Error fetching meal by ID:", e), null);
    }
  }
  async getRandomMeal() {
    try {
      const e = await (
        await fetch(`${MEAL_DB_API_BASE_URL}/random.php`)
      ).json();
      return e.meals ? e.meals[0] : null;
    } catch (s) {
      return (console.error("Error fetching random meal:", s), null);
    }
  }
  async getMultipleRandomMeals(count = 5) {
    try {
      const e = Array(count)
        .fill()
        .map(() => j());
      return (await Promise.all(e)).filter((a) => a !== null);
    } catch (e) {
      return (console.error("Error fetching multiple random meals:", e), []);
    }
  }
  extractIngredients(meal) {
    const e = [];
    for (let t = 1; t <= 20; t++) {
      const a = meal[`strIngredient${t}`],
        r = meal[`strMeasure${t}`];
      a &&
        a.trim() &&
        e.push({
          ingredient: a.trim(),
          measure: r ? r.trim() : "",
        });
    }
    return e;
  }
  getIngredientThumbnail(ingredientName, size = "small") {
    const t = size === "medium" ? "-medium" : "-small";
    return `https://www.themealdb.com/images/ingredients/${encodeURIComponent(ingredientName)}${t}.png`;
  }
  parseInstructions(s) {
    return s
      ? s
          .split(/(?:\r\n|\r|\n)+/)
          .map((t) => t.trim())
          .filter((t) => t.length > 0)
          .map((t) => t.replace(/^\d+[\.\)]\s*/, ""))
          .filter(
            (t) => (
              t.toLowerCase(),
              /^step\s*\d+\.?$/i.test(t) || /^\d+\.?$/.test(t)
                ? !1
                : t.length > 5
            ),
          )
      : [];
  }
}
