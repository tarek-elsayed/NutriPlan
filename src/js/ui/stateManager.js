const appState = {
  currentPage: "meals",
  searchQuery: "",
  selectedCategory: null,
  selectedArea: null,
  selectedMeal: null,
  categories: [],
  areas: [],
  meals: [],
  featuredMeals: [],
  isLoading: !1,
  error: null,
};
const LOCAL_STORAGE_KEYS = {
  SAVED_RECIPES: "nutriplan_saved_recipes",
  DAILY_LOG: "nutriplan_daily_log",
  USER_SETTINGS: "nutriplan_user_settings",
  SHOPPING_LIST: "nutriplan_shopping_list",
};
const DEFAULT_USER_SETTINGS = {
  calorieGoal: 2e3,
  proteinGoal: 50,
  carbsGoal: 250,
  fatGoal: 65,
  fiberGoal: 25,
  waterGoal: 2e3,
  waterGlassSize: 250,
  weight: 70,
  height: 170,
  age: 30,
  gender: "male",
  activityLevel: "moderate",
  dietaryRestrictions: [],
  allergies: [],
  notifications: !0,
  darkMode: !1,
  weekStart: "monday",
  measurementUnit: "metric",
};

export default class StateManager {
  constructor() {}

  initializeState() {
    const s = localStorage.getItem(LOCAL_STORAGE_KEYS.USER_SETTINGS);
    appState.userSettings = s
      ? JSON.parse(s)
      : {
          ...DEFAULT_USER_SETTINGS,
        };
    const e = localStorage.getItem(LOCAL_STORAGE_KEYS.SAVED_RECIPES);
    appState.savedRecipes = e ? JSON.parse(e) : [];
    const t = localStorage.getItem(LOCAL_STORAGE_KEYS.DAILY_LOG);
    appState.dailyLog = t ? JSON.parse(t) : {};
    const a = localStorage.getItem(LOCAL_STORAGE_KEYS.SHOPPING_LIST);
    return (
      (appState.shoppingList = a ? JSON.parse(a) : []),
      (appState.streaks = calculateNutritionStreaks(appState.dailyLog)),
      appState
    );
  }

  getState() {
    return appState;
  }

  updateState(s, e = !1) {
    (Object.assign(appState, s),
      e &&
        (s.savedRecipes !== void 0 &&
          localStorage.setItem(
            LOCAL_STORAGE_KEYS.SAVED_RECIPES,
            JSON.stringify(appState.savedRecipes),
          ),
        s.dailyLog !== void 0 &&
          localStorage.setItem(
            LOCAL_STORAGE_KEYS.DAILY_LOG,
            JSON.stringify(appState.dailyLog),
          ),
        s.userSettings !== void 0 &&
          localStorage.setItem(
            LOCAL_STORAGE_KEYS.USER_SETTINGS,
            JSON.stringify(appState.userSettings),
          ),
        s.shoppingList !== void 0 &&
          localStorage.setItem(
            LOCAL_STORAGE_KEYS.SHOPPING_LIST,
            JSON.stringify(appState.shoppingList),
          )),
      window.dispatchEvent(
        new CustomEvent("stateChange", {
          detail: s,
        }),
      ));
  }

  saveRecipe(s) {
    appState.savedRecipes.some((t) => t.idMeal === s.idMeal) ||
      (appState.savedRecipes.push({
        ...s,
        savedAt: new Date().toISOString(),
      }),
      updateAppState(
        {
          savedRecipes: appState.savedRecipes,
        },
        !0,
      ));
  }
  unsaveRecipe(s) {
    ((appState.savedRecipes = appState.savedRecipes.filter(
      (e) => e.idMeal !== s,
    )),
      updateAppState(
        {
          savedRecipes: appState.savedRecipes,
        },
        !0,
      ));
  }

  isRecipeSaved(s) {
    return appState.savedRecipes.some((e) => e.idMeal === s);
  }
  logDailyNutrition(s, e) {
    (appState.dailyLog[s] ||
      (appState.dailyLog[s] = {
        meals: [],
        totalCalories: 0,
        totalProtein: 0,
        totalCarbs: 0,
        totalFat: 0,
        water: 0,
      }),
      appState.dailyLog[s].meals.push(e),
      (appState.dailyLog[s].totalCalories += e.calories || 0),
      (appState.dailyLog[s].totalProtein += e.protein || 0),
      (appState.dailyLog[s].totalCarbs += e.carbs || 0),
      (appState.dailyLog[s].totalFat += e.fat || 0),
      updateAppState(
        {
          dailyLog: appState.dailyLog,
        },
        !0,
      ));
  }
  logWaterIntake(s, e) {
    (appState.dailyLog[s] ||
      (appState.dailyLog[s] = {
        meals: [],
        totalCalories: 0,
        totalProtein: 0,
        totalCarbs: 0,
        totalFat: 0,
        water: 0,
        waterLog: [],
      }),
      (appState.dailyLog[s].water += e),
      (appState.dailyLog[s].waterLog = appState.dailyLog[s].waterLog || []),
      appState.dailyLog[s].waterLog.push({
        amount: e,
        time: new Date().toISOString(),
      }),
      updateAppState(
        {
          dailyLog: appState.dailyLog,
        },
        !0,
      ));
  }
  getTodayWaterIntake() {
    const s = getTodayString(),
      e = appState.dailyLog[s] || {
        water: 0,
        waterLog: [],
      },
      t = appState.userSettings.waterGoal,
      a = appState.userSettings.waterGlassSize;
    return {
      current: e.water || 0,
      goal: t,
      glassSize: a,
      glasses: Math.floor((e.water || 0) / a),
      targetGlasses: Math.ceil(t / a),
      percentage: Math.min(100, Math.round(((e.water || 0) / t) * 100)),
      log: e.waterLog || [],
    };
  }

  logWaterGlass() {
    const s = getTodayString(),
      e = appState.userSettings.waterGlassSize;
    return (logWaterIntake(s, e), getTodayWaterIntake());
  }

  getDailyProgress(s) {
    const e = appState.dailyLog[s] || {
        totalCalories: 0,
        totalProtein: 0,
        totalCarbs: 0,
        totalFat: 0,
        water: 0,
      },
      t = appState.userSettings;
    return {
      calories: Math.min(
        100,
        Math.round((e.totalCalories / t.calorieGoal) * 100),
      ),
      protein: Math.min(
        100,
        Math.round((e.totalProtein / t.proteinGoal) * 100),
      ),
      carbs: Math.min(100, Math.round((e.totalCarbs / t.carbsGoal) * 100)),
      fat: Math.min(100, Math.round((e.totalFat / t.fatGoal) * 100)),
      water: Math.min(100, Math.round((e.water / t.waterGoal) * 100)),
      overall: 0,
    };
  }
  addToShoppingList(s) {
    (s.forEach((e) => {
      appState.shoppingList.some(
        (a) => a.ingredient.toLowerCase() === e.ingredient.toLowerCase(),
      ) ||
        appState.shoppingList.push({
          ...e,
          id: Date.now() + Math.random(),
          checked: !1,
          addedAt: new Date().toISOString(),
        });
    }),
      updateAppState(
        {
          shoppingList: appState.shoppingList,
        },
        !0,
      ));
  }

  toggleShoppingItem(s) {
    const e = appState.shoppingList.find((t) => t.id === s);
    e &&
      ((e.checked = !e.checked),
      updateAppState(
        {
          shoppingList: appState.shoppingList,
        },
        !0,
      ));
  }

  removeFromShoppingList(s) {
    ((appState.shoppingList = appState.shoppingList.filter((e) => e.id !== s)),
      updateAppState(
        {
          shoppingList: appState.shoppingList,
        },
        !0,
      ));
  }
  clearCompletedShoppingItems() {
    ((appState.shoppingList = appState.shoppingList.filter((s) => !s.checked)),
      updateAppState(
        {
          shoppingList: appState.shoppingList,
        },
        !0,
      ));
  }
  updateUserSettings(s) {
    ((appState.userSettings = {
      ...appState.userSettings,
      ...s,
    }),
      updateAppState(
        {
          userSettings: appState.userSettings,
        },
        !0,
      ));
  }

  getTodayString() {
    return new Date().toISOString().split("T")[0];
  }
  getWeeklySummary() {
    const s = new Date(),
      e = [];
    for (let t = 6; t >= 0; t--) {
      const a = new Date(s);
      (a.setDate(a.getDate() - t), e.push(a.toISOString().split("T")[0]));
    }
    return e.map((t) => ({
      date: t,
      dayName: new Date(t).toLocaleDateString("en-US", {
        weekday: "short",
      }),
      nutrition: appState.dailyLog[t] || {
        totalCalories: 0,
      },
    }));
  }
  getBMI() {
    const { weight: s, height: e } = appState.userSettings;
    if (!s || !e) return null;
    const t = e / 100,
      a = s / (t * t);
    let r = "Normal";
    return (
      a < 18.5
        ? (r = "Underweight")
        : a >= 25 && a < 30
          ? (r = "Overweight")
          : a >= 30 && (r = "Obese"),
      {
        value: a.toFixed(1),
        category: r,
      }
    );
  }

  getTotalStats() {
    var r, o;
    const s = ((r = appState.savedRecipes) == null ? void 0 : r.length) || 0,
      e = Object.values(appState.mealPlan || {}).reduce(
        (i, l) => i + Object.keys(l).length,
        0,
      ),
      t = ((o = appState.shoppingList) == null ? void 0 : o.length) || 0,
      a = Object.keys(appState.workoutLog || {}).length;
    return {
      savedRecipes: s,
      plannedMeals: e,
      shoppingItems: t,
      workoutsLogged: a,
    };
  }
}

function calculateNutritionStreaks(s) {
  const e = new Date();
  let t = 0,
    a = 0;
  for (let r = 0; r < 365; r++) {
    const o = new Date(e);
    o.setDate(o.getDate() - r);
    const i = o.toISOString().split("T")[0],
      l = s[i];
    if (l && l.totalCalories > 0) (r === t && t++, (a = Math.max(a, t)));
    else if (r > 0) break;
  }
  return {
    nutrition: t,
    maxNutrition: a,
  };
}
