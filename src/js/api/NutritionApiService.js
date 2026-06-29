const NUTRITION_API_BASE_URL = "https://nutriplan-api.vercel.app/api";
const NUTRITION_API_KEY = "xRGnhxcXrKuX8hJpeeQE5Rac9b7dyQDpaMs5fWFL";
const nutritionCache = new Map();

export default class NutritionApiService {
  constructor() {}
  async analyzeRecipe(s, e) {
    var a, r;
    const t = `recipe_${s}_${e.join("|")}`;
    if (nutritionCache.has(t)) return nutritionCache.get(t);
    try {
      const o = await fetch(`${NUTRITION_API_BASE_URL}/nutrition/analyze`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-api-key": NUTRITION_API_KEY,
        },
        body: JSON.stringify({
          recipeName: s,
          ingredients: e,
        }),
      });
      if (!o.ok) {
        const d = await o.json().catch(() => ({}));
        throw (
          console.error("❌ Nutrition API error:", d),
          new Error(
            ((a = d.error) == null ? void 0 : a.message) ||
              `API error: ${o.status}`,
          )
        );
      }
      const i = await o.json();
      if (!i.success)
        throw (
          console.error("❌ API returned failure:", i),
          new Error(
            ((r = i.error) == null ? void 0 : r.message) ||
              i.error ||
              "Analysis failed",
          )
        );
      const l = i.data,
        n = {
          uri: `nutriplan://nutrition/${Date.now()}`,
          yield: l.servings,
          calories: l.totals.calories,
          totalWeight: l.totalWeight,
          dietLabels: [],
          healthLabels: [],
          cautions: [],
          totals: l.totals,
          perServing: l.perServing,
          totalNutrients: {
            ENERC_KCAL: {
              label: "Energy",
              quantity: l.totals.calories,
              unit: "kcal",
            },
            FAT: {
              label: "Fat",
              quantity: l.totals.fat,
              unit: "g",
            },
            FASAT: {
              label: "Saturated Fat",
              quantity: l.totals.saturatedFat,
              unit: "g",
            },
            CHOCDF: {
              label: "Carbohydrates",
              quantity: l.totals.carbs,
              unit: "g",
            },
            FIBTG: {
              label: "Fiber",
              quantity: l.totals.fiber,
              unit: "g",
            },
            SUGAR: {
              label: "Sugars",
              quantity: l.totals.sugar,
              unit: "g",
            },
            PROCNT: {
              label: "Protein",
              quantity: l.totals.protein,
              unit: "g",
            },
            CHOLE: {
              label: "Cholesterol",
              quantity: l.totals.cholesterol,
              unit: "mg",
            },
            NA: {
              label: "Sodium",
              quantity: l.totals.sodium,
              unit: "mg",
            },
          },
          totalDaily: calculateDailyValuePercentages(l.totals),
          ingredients: l.ingredients.map((d) => {
            var u, m, p, f, b, v;
            return {
              text: d.original,
              food:
                ((u = d.matched) == null ? void 0 : u.description) ||
                ((m = d.parsed) == null ? void 0 : m.foodName),
              grams: d.grams,
              calories: ((p = d.nutrition) == null ? void 0 : p.calories) || 0,
              protein: ((f = d.nutrition) == null ? void 0 : f.protein) || 0,
              fat: ((b = d.nutrition) == null ? void 0 : b.fat) || 0,
              carbs: ((v = d.nutrition) == null ? void 0 : v.carbs) || 0,
            };
          }),
        };
      return (nutritionCache.set(t, n), n);
    } catch (o) {
      return (
        console.error("❌ Error analyzing recipe:", o),
        createFallbackNutritionData(s, e)
      );
    }
  }
  formatNutritionForDisplay(s) {
    var i, l, n, d, u, m, p, f, b, v, y, $, w;
    if (!s) return null;
    const e = s.yield || 4,
      t = s.perServing,
      a = s.totals;
    if (t && a)
      return {
        servings: e,
        caloriesPerServing: t.calories,
        totalCalories: a.calories,
        macros: {
          protein: {
            amount: t.protein,
            dailyValue: Math.round((t.protein / 50) * 100),
          },
          carbs: {
            amount: t.carbs,
            dailyValue: Math.round((t.carbs / 300) * 100),
          },
          fat: {
            amount: t.fat,
            dailyValue: Math.round((t.fat / 65) * 100),
          },
          fiber: {
            amount: t.fiber,
            dailyValue: Math.round((t.fiber / 25) * 100),
          },
          sugar: {
            amount: t.sugar,
            dailyValue: 0,
          },
          saturatedFat: {
            amount: t.saturatedFat,
            dailyValue: Math.round((t.saturatedFat / 20) * 100),
          },
        },
        other: {
          cholesterol: t.cholesterol,
          sodium: t.sodium,
        },
        dietLabels: s.dietLabels || [],
        healthLabels: s.healthLabels || [],
      };
    const r = s.totalNutrients || {},
      o = s.totalDaily || {};
    return {
      servings: e,
      caloriesPerServing: Math.round((s.calories || 0) / e),
      totalCalories: Math.round(s.calories || 0),
      macros: {
        protein: {
          amount: Math.round(
            (((i = r.PROCNT) == null ? void 0 : i.quantity) || 0) / e,
          ),
          dailyValue: Math.round(
            (((l = o.PROCNT) == null ? void 0 : l.quantity) || 0) / e,
          ),
        },
        carbs: {
          amount: Math.round(
            (((n = r.CHOCDF) == null ? void 0 : n.quantity) || 0) / e,
          ),
          dailyValue: Math.round(
            (((d = o.CHOCDF) == null ? void 0 : d.quantity) || 0) / e,
          ),
        },
        fat: {
          amount: Math.round(
            (((u = r.FAT) == null ? void 0 : u.quantity) || 0) / e,
          ),
          dailyValue: Math.round(
            (((m = o.FAT) == null ? void 0 : m.quantity) || 0) / e,
          ),
        },
        fiber: {
          amount: Math.round(
            (((p = r.FIBTG) == null ? void 0 : p.quantity) || 0) / e,
          ),
          dailyValue: Math.round(
            (((f = o.FIBTG) == null ? void 0 : f.quantity) || 0) / e,
          ),
        },
        sugar: {
          amount: Math.round(
            (((b = r.SUGAR) == null ? void 0 : b.quantity) || 0) / e,
          ),
          dailyValue: 0,
        },
        saturatedFat: {
          amount: Math.round(
            (((v = r.FASAT) == null ? void 0 : v.quantity) || 0) / e,
          ),
          dailyValue: Math.round(
            (((y = o.FASAT) == null ? void 0 : y.quantity) || 0) / e,
          ),
        },
      },
      other: {
        cholesterol: Math.round(
          ((($ = r.CHOLE) == null ? void 0 : $.quantity) || 0) / e,
        ),
        sodium: Math.round(
          (((w = r.NA) == null ? void 0 : w.quantity) || 0) / e,
        ),
      },
      dietLabels: s.dietLabels || [],
      healthLabels: s.healthLabels || [],
    };
  }
  calculateDayTotal(s = []) {
    const e = {
      calories: 0,
      protein: 0,
      carbs: 0,
      fat: 0,
      fiber: 0,
    };
    for (const t of s)
      t.nutrition &&
        ((e.calories += t.nutrition.calories || 0),
        (e.protein += t.nutrition.protein || 0),
        (e.carbs += t.nutrition.carbs || 0),
        (e.fat += t.nutrition.fat || 0),
        (e.fiber += t.nutrition.fiber || 0));
    return e;
  }
  async getNutritionForItem(s) {
    const e = await analyzeRecipeNutrition("Single Item", [s]);
    if (e.ingredients && e.ingredients.length > 0) {
      const t = e.ingredients[0];
      return {
        uri: `nutriplan://item/${Date.now()}`,
        description: t.food,
        calories: t.calories,
        totalWeight: t.grams,
        dietLabels: [],
        healthLabels: [],
        totalNutrients: {
          ENERC_KCAL: {
            label: "Energy",
            quantity: t.calories,
            unit: "kcal",
          },
          FAT: {
            label: "Fat",
            quantity: t.fat,
            unit: "g",
          },
          CHOCDF: {
            label: "Carbohydrates",
            quantity: t.carbs,
            unit: "g",
          },
          PROCNT: {
            label: "Protein",
            quantity: t.protein,
            unit: "g",
          },
        },
        totalDaily: {},
        ingredients: [
          {
            text: s,
            parsed: [
              {
                quantity: 1,
                food: t.food,
                weight: t.grams,
              },
            ],
          },
        ],
      };
    }
    return null;
  }
  async searchFoods(s, e = 5) {
    try {
      const t = await fetch(
        `${NUTRITION_API_BASE_URL}/nutrition/search?q=${encodeURIComponent(s)}&page=1`,
        {
          headers: {
            "x-api-key": NUTRITION_API_KEY,
          },
        },
      );
      if (!t.ok) throw new Error(`Search API error: ${t.status}`);
      return (await t.json()).results || [];
    } catch (t) {
      return (console.error("Error searching foods:", t), []);
    }
  }
  clearNutritionCache() {
    nutritionCache.clear();
  }
}

function createFallbackNutritionData(s, e) {
  console.warn("⚠️ Using fallback nutrition data");
  const t = e.length * 100;
  return {
    uri: `fallback://nutrition/${Date.now()}`,
    yield: 4,
    calories: t,
    totalWeight: e.length * 100,
    dietLabels: [],
    healthLabels: [],
    cautions: [],
    totalNutrients: {
      ENERC_KCAL: {
        label: "Energy",
        quantity: t,
        unit: "kcal",
      },
      FAT: {
        label: "Fat",
        quantity: 0,
        unit: "g",
      },
      FASAT: {
        label: "Saturated Fat",
        quantity: 0,
        unit: "g",
      },
      CHOCDF: {
        label: "Carbohydrates",
        quantity: 0,
        unit: "g",
      },
      FIBTG: {
        label: "Fiber",
        quantity: 0,
        unit: "g",
      },
      SUGAR: {
        label: "Sugars",
        quantity: 0,
        unit: "g",
      },
      PROCNT: {
        label: "Protein",
        quantity: 0,
        unit: "g",
      },
      CHOLE: {
        label: "Cholesterol",
        quantity: 0,
        unit: "mg",
      },
      NA: {
        label: "Sodium",
        quantity: 0,
        unit: "mg",
      },
    },
    totalDaily: {},
    ingredients: e.map((a) => ({
      text: a,
      food: "Unknown",
      grams: 100,
      calories: 100,
      protein: 0,
      fat: 0,
      carbs: 0,
      notFound: !0,
    })),
  };
}

function calculateDailyValuePercentages(s) {
  const e = {
    calories: 2e3,
    fat: 65,
    saturatedFat: 20,
    carbs: 300,
    fiber: 25,
    protein: 50,
    cholesterol: 300,
    sodium: 2400,
  };
  return {
    ENERC_KCAL: {
      label: "Energy",
      quantity: Math.round((s.calories / e.calories) * 100),
      unit: "%",
    },
    FAT: {
      label: "Fat",
      quantity: Math.round((s.fat / e.fat) * 100),
      unit: "%",
    },
    FASAT: {
      label: "Saturated Fat",
      quantity: Math.round((s.saturatedFat / e.saturatedFat) * 100),
      unit: "%",
    },
    CHOCDF: {
      label: "Carbohydrates",
      quantity: Math.round((s.carbs / e.carbs) * 100),
      unit: "%",
    },
    FIBTG: {
      label: "Fiber",
      quantity: Math.round((s.fiber / e.fiber) * 100),
      unit: "%",
    },
    PROCNT: {
      label: "Protein",
      quantity: Math.round((s.protein / e.protein) * 100),
      unit: "%",
    },
    CHOLE: {
      label: "Cholesterol",
      quantity: Math.round((s.cholesterol / e.cholesterol) * 100),
      unit: "%",
    },
    NA: {
      label: "Sodium",
      quantity: Math.round((s.sodium / e.sodium) * 100),
      unit: "%",
    },
  };
}

