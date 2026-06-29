const OPEN_FOOD_FACTS_API_URL = "https://world.openfoodfacts.org";
export default class ProductApiService {
  constructor() {}
  async searchProducts(s = {}) {
    try {
      const e = new URLSearchParams({
          page: s.page || 1,
          page_size: s.pageSize || 24,
          json: 1,
          ...(s.searchTerms && {
            search_terms: s.searchTerms,
          }),
          ...(s.categories && {
            categories_tags_en: s.categories,
          }),
          ...(s.nutritionGrade && {
            nutrition_grades_tags: s.nutritionGrade,
          }),
        }),
        t = await fetch(`${OPEN_FOOD_FACTS_API_URL}/cgi/search.pl?${e}`);
      if (!t.ok) throw new Error(`HTTP error! status: ${t.status}`);
      const a = await t.json();
      return {
        count: a.count || 0,
        page: a.page || 1,
        pageSize: a.page_size || 24,
        products: (a.products || []).map(mapProductResponse),
      };
    } catch (e) {
      return (
        console.error("Error searching products:", e),
        getFallbackProducts(s)
      );
    }
  }
  async getProductByBarcode(s) {
    try {
      const e = await fetch(
        `${OPEN_FOOD_FACTS_API_URL}/api/v0/product/${s}.json`,
      );
      if (!e.ok) throw new Error(`HTTP error! status: ${e.status}`);
      const t = await e.json();
      return t.status === 0 ? null : mapProductResponse(t.product);
    } catch (e) {
      return (console.error("Error fetching product by barcode:", e), null);
    }
  }
  async getProductsByCategory(s, e = 1, t = 24) {
    try {
      const a = await fetch(
        `${OPEN_FOOD_FACTS_API_URL}/category/${encodeURIComponent(s)}.json?page=${e}&page_size=${t}`,
      );
      if (!a.ok) throw new Error(`HTTP error! status: ${a.status}`);
      const r = await a.json();
      return {
        count: r.count || 0,
        page: r.page || 1,
        products: (r.products || []).map(mapProductResponse),
      };
    } catch (a) {
      return (
        console.error("Error fetching products by category:", a),
        {
          count: 0,
          page: 1,
          products: [],
        }
      );
    }
  }

  async getPopularCategories() {
    return [
      {
        id: "breakfast_cereals",
        name: "Breakfast Cereals",
        icon: "fa-wheat-awn",
      },
      {
        id: "beverages",
        name: "Beverages",
        icon: "fa-bottle-water",
      },
      {
        id: "snacks",
        name: "Snacks",
        icon: "fa-cookie",
      },
      {
        id: "dairy",
        name: "Dairy Products",
        icon: "fa-cheese",
      },
      {
        id: "fruits",
        name: "Fruits",
        icon: "fa-apple-whole",
      },
      {
        id: "vegetables",
        name: "Vegetables",
        icon: "fa-carrot",
      },
      {
        id: "breads",
        name: "Breads",
        icon: "fa-bread-slice",
      },
      {
        id: "meats",
        name: "Meats",
        icon: "fa-drumstick-bite",
      },
      {
        id: "frozen_foods",
        name: "Frozen Foods",
        icon: "fa-snowflake",
      },
      {
        id: "sauces",
        name: "Sauces & Condiments",
        icon: "fa-jar",
      },
    ];
  }
  getNutriScoreInfo(s) {
    return (
      {
        a: {
          label: "Excellent",
          color: "#038141",
          description: "Very good nutritional quality",
        },
        b: {
          label: "Good",
          color: "#85bb2f",
          description: "Good nutritional quality",
        },
        c: {
          label: "Average",
          color: "#fecb02",
          description: "Average nutritional quality",
        },
        d: {
          label: "Poor",
          color: "#ee8100",
          description: "Poor nutritional quality",
        },
        e: {
          label: "Bad",
          color: "#e63e11",
          description: "Bad nutritional quality",
        },
      }[s == null ? void 0 : s.toLowerCase()] || {
        label: "Unknown",
        color: "#999",
        description: "No score available",
      }
    );
  }
  getNovaGroupInfo(s) {
    return (
      {
        1: {
          label: "Unprocessed",
          color: "#038141",
          description: "Unprocessed or minimally processed foods",
        },
        2: {
          label: "Processed Ingredients",
          color: "#85bb2f",
          description: "Processed culinary ingredients",
        },
        3: {
          label: "Processed",
          color: "#ee8100",
          description: "Processed foods",
        },
        4: {
          label: "Ultra-processed",
          color: "#e63e11",
          description: "Ultra-processed food and drink products",
        },
      }[s] || {
        label: "Unknown",
        color: "#999",
        description: "No classification available",
      }
    );
  }

  calculateNutritionPerServing(s, e = 100) {
    const t = e / 100,
      a = s.nutrition;
    return {
      calories: Math.round(a.calories * t),
      fat: Math.round(a.fat * t * 10) / 10,
      saturatedFat: Math.round(a.saturatedFat * t * 10) / 10,
      carbs: Math.round(a.carbs * t * 10) / 10,
      sugar: Math.round(a.sugar * t * 10) / 10,
      fiber: Math.round(a.fiber * t * 10) / 10,
      protein: Math.round(a.protein * t * 10) / 10,
      salt: Math.round(a.salt * t * 100) / 100,
      sodium: Math.round(a.sodium * t),
    };
  }
}
function getFallbackProducts(s = {}) {
  let t = [
    {
      code: "7613034626844",
      product_name: "Cheerios Original",
      brands: "Nestlé",
      categories: "Breakfast cereals",
      image_front_url:
        "https://images.openfoodfacts.org/images/products/761/303/462/6844/front_en.jpg",
      nutrition_grades: "a",
      nova_group: 4,
      nutriments: {
        "energy-kcal_100g": 372,
        fat_100g: 4.2,
        "saturated-fat_100g": 0.8,
        carbohydrates_100g: 74,
        sugars_100g: 4.8,
        fiber_100g: 8.6,
        proteins_100g: 8.4,
        salt_100g: 1.1,
      },
    },
    {
      code: "5000159484695",
      product_name: "Nutella",
      brands: "Ferrero",
      categories: "Spreads, Chocolate spreads",
      image_front_url:
        "https://images.openfoodfacts.org/images/products/500/015/948/4695/front_en.jpg",
      nutrition_grades: "e",
      nova_group: 4,
      nutriments: {
        "energy-kcal_100g": 539,
        fat_100g: 30.9,
        "saturated-fat_100g": 10.6,
        carbohydrates_100g: 57.5,
        sugars_100g: 56.3,
        fiber_100g: 0,
        proteins_100g: 6.3,
        salt_100g: 0.107,
      },
    },
    {
      code: "3017620422003",
      product_name: "Nutella",
      brands: "Ferrero",
      categories: "Chocolate spreads",
      nutrition_grades: "e",
      nova_group: 4,
      nutriments: {
        "energy-kcal_100g": 539,
        fat_100g: 31,
        carbohydrates_100g: 57,
        sugars_100g: 56,
        proteins_100g: 6,
      },
    },
    {
      code: "8410076472458",
      product_name: "Greek Yogurt",
      brands: "Danone",
      categories: "Dairy, Yogurts",
      nutrition_grades: "a",
      nova_group: 1,
      nutriments: {
        "energy-kcal_100g": 97,
        fat_100g: 5,
        "saturated-fat_100g": 3.3,
        carbohydrates_100g: 3.6,
        sugars_100g: 3.6,
        proteins_100g: 9,
        salt_100g: 0.1,
      },
    },
    {
      code: "5449000000996",
      product_name: "Coca-Cola Original",
      brands: "Coca-Cola",
      categories: "Beverages, Sodas",
      nutrition_grades: "e",
      nova_group: 4,
      nutriments: {
        "energy-kcal_100g": 42,
        fat_100g: 0,
        carbohydrates_100g: 10.6,
        sugars_100g: 10.6,
        proteins_100g: 0,
        salt_100g: 0,
      },
    },
  ];
  if (s.searchTerms) {
    const a = s.searchTerms.toLowerCase();
    t = t.filter(
      (r) =>
        r.product_name.toLowerCase().includes(a) ||
        r.brands.toLowerCase().includes(a),
    );
  }
  return (
    s.nutritionGrade &&
      (t = t.filter(
        (a) => a.nutrition_grades === s.nutritionGrade.toLowerCase(),
      )),
    {
      count: t.length,
      page: s.page || 1,
      pageSize: s.pageSize || 24,
      products: t.map(mapProductResponse),
    }
  );
}

function mapProductResponse(s) {
  var e, t, a, r, o, i, l, n, d, u;
  return {
    barcode: s.code || s._id,
    name: s.product_name || s.product_name_en || "Unknown Product",
    brand: s.brands || "",
    categories: s.categories || "",
    image: s.image_front_url || s.image_url || null,
    thumbnailImage: s.image_front_small_url || s.image_small_url || null,
    nutritionGrade: s.nutrition_grades || s.nutrition_grade_fr || null,
    novaGroup: s.nova_group || null,
    ecoscore: s.ecoscore_grade || null,
    ingredients: s.ingredients_text || s.ingredients_text_en || "",
    allergens: s.allergens || "",
    quantity: s.quantity || "",
    servingSize: s.serving_size || "",
    nutrition: {
      calories:
        ((e = s.nutriments) == null ? void 0 : e["energy-kcal_100g"]) ||
        ((t = s.nutriments) == null ? void 0 : t.energy_100g) ||
        0,
      fat: ((a = s.nutriments) == null ? void 0 : a.fat_100g) || 0,
      saturatedFat:
        ((r = s.nutriments) == null ? void 0 : r["saturated-fat_100g"]) || 0,
      carbs: ((o = s.nutriments) == null ? void 0 : o.carbohydrates_100g) || 0,
      sugar: ((i = s.nutriments) == null ? void 0 : i.sugars_100g) || 0,
      fiber: ((l = s.nutriments) == null ? void 0 : l.fiber_100g) || 0,
      protein: ((n = s.nutriments) == null ? void 0 : n.proteins_100g) || 0,
      salt: ((d = s.nutriments) == null ? void 0 : d.salt_100g) || 0,
      sodium: ((u = s.nutriments) == null ? void 0 : u.sodium_100g) || 0,
    },
    labels: s.labels || "",
    origins: s.origins || "",
    stores: s.stores || "",
  };
}