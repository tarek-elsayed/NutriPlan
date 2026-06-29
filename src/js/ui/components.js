// =========== Loading Spinner Design ============
/*
<div class="flex items-center justify-center py-12">
    <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-600"></div>
</div>
*/

// =========== Empty State Design ============
/*
<div class="flex flex-col items-center justify-center py-12 text-center">
    <div class="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
        <i class="fa-solid fa-search text-gray-400 text-2xl"></i>
    </div>
    <p class="text-gray-500 text-lg">No recipes found</p>
    <p class="text-gray-400 text-sm mt-2">Try searching for something else</p>
</div>
*/

export default class UIComponents {
  constructor() {}

  createMealCard(s) {
    return `
        <div class="recipe-card bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all cursor-pointer group" data-meal-id="${s.idMeal}">
            <div class="relative h-48 overflow-hidden">
                <img 
                    class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" 
                    src="${s.strMealThumb}" 
                    alt="${s.strMeal}"
                    loading="lazy"
                />
                <div class="absolute bottom-3 left-3 flex gap-2">
                    ${
                      s.strCategory
                        ? `
                        <span class="px-2 py-1 bg-white/90 backdrop-blur-sm text-xs font-semibold rounded-lg">
                            <i class="fa-solid fa-tag text-emerald-600 mr-1"></i>${s.strCategory}
                        </span>
                    `
                        : ""
                    }
                    ${
                      s.strArea
                        ? `
                        <span class="px-2 py-1 bg-white/90 backdrop-blur-sm text-xs font-semibold rounded-lg">
                            <i class="fa-solid fa-globe text-blue-600 mr-1"></i>${s.strArea}
                        </span>
                    `
                        : ""
                    }
                </div>
            </div>
            <div class="p-4">
                <h3 class="text-base font-bold text-gray-900 mb-1 group-hover:text-emerald-600 transition-colors line-clamp-1">
                    ${s.strMeal}
                </h3>
                <p class="text-xs text-gray-600 mb-3 line-clamp-2">
                    ${s.strInstructions ? s.strInstructions.substring(0, 100) + "..." : "Delicious recipe to try!"}
                </p>
                <div class="flex items-center justify-between text-xs">
                    <span class="font-semibold text-gray-900">
                        <i class="fa-solid fa-utensils text-emerald-600 mr-1"></i>
                        ${s.strCategory || "Various"}
                    </span>
                    <span class="font-semibold text-gray-500">
                        <i class="fa-solid fa-globe text-blue-500 mr-1"></i>
                        ${s.strArea || "International"}
                    </span>
                </div>
            </div>
        </div>
    `;
  }

  createCategoryCard(s) {
    const e = {
        Beef: {
          bg: "from-red-50 to-rose-50",
          border: "border-red-200 hover:border-red-400",
          iconFrom: "from-red-400",
          iconTo: "to-rose-500",
          text: "text-red-600",
        },
        Chicken: {
          bg: "from-amber-50 to-orange-50",
          border: "border-amber-200 hover:border-amber-400",
          iconFrom: "from-amber-400",
          iconTo: "to-orange-500",
          text: "text-amber-600",
        },
        Dessert: {
          bg: "from-pink-50 to-rose-50",
          border: "border-pink-200 hover:border-pink-400",
          iconFrom: "from-pink-400",
          iconTo: "to-rose-500",
          text: "text-pink-600",
        },
        Lamb: {
          bg: "from-orange-50 to-amber-50",
          border: "border-orange-200 hover:border-orange-400",
          iconFrom: "from-orange-400",
          iconTo: "to-amber-500",
          text: "text-orange-600",
        },
        Miscellaneous: {
          bg: "from-slate-50 to-gray-50",
          border: "border-slate-200 hover:border-slate-400",
          iconFrom: "from-slate-400",
          iconTo: "to-gray-500",
          text: "text-slate-600",
        },
        Pasta: {
          bg: "from-yellow-50 to-amber-50",
          border: "border-yellow-200 hover:border-yellow-400",
          iconFrom: "from-yellow-400",
          iconTo: "to-amber-500",
          text: "text-yellow-600",
        },
        Pork: {
          bg: "from-rose-50 to-red-50",
          border: "border-rose-200 hover:border-rose-400",
          iconFrom: "from-rose-400",
          iconTo: "to-red-500",
          text: "text-rose-600",
        },
        Seafood: {
          bg: "from-cyan-50 to-blue-50",
          border: "border-cyan-200 hover:border-cyan-400",
          iconFrom: "from-cyan-400",
          iconTo: "to-blue-500",
          text: "text-cyan-600",
        },
        Side: {
          bg: "from-green-50 to-emerald-50",
          border: "border-green-200 hover:border-green-400",
          iconFrom: "from-green-400",
          iconTo: "to-emerald-500",
          text: "text-green-600",
        },
        Starter: {
          bg: "from-teal-50 to-cyan-50",
          border: "border-teal-200 hover:border-teal-400",
          iconFrom: "from-teal-400",
          iconTo: "to-cyan-500",
          text: "text-teal-600",
        },
        Vegan: {
          bg: "from-emerald-50 to-green-50",
          border: "border-emerald-200 hover:border-emerald-400",
          iconFrom: "from-emerald-400",
          iconTo: "to-green-500",
          text: "text-emerald-600",
        },
        Vegetarian: {
          bg: "from-lime-50 to-green-50",
          border: "border-lime-200 hover:border-lime-400",
          iconFrom: "from-lime-400",
          iconTo: "to-green-500",
          text: "text-lime-600",
        },
        Breakfast: {
          bg: "from-amber-50 to-orange-50",
          border: "border-amber-200 hover:border-amber-400",
          iconFrom: "from-amber-400",
          iconTo: "to-orange-500",
          text: "text-amber-600",
        },
        Goat: {
          bg: "from-stone-50 to-amber-50",
          border: "border-stone-200 hover:border-stone-400",
          iconFrom: "from-stone-400",
          iconTo: "to-amber-500",
          text: "text-stone-600",
        },
      },
      t = e[s.strCategory] || e.Miscellaneous,
      r =
        {
          Beef: "fa-drumstick-bite",
          Chicken: "fa-drumstick-bite",
          Dessert: "fa-cake-candles",
          Lamb: "fa-drumstick-bite",
          Pasta: "fa-bowl-food",
          Pork: "fa-bacon",
          Seafood: "fa-fish",
          Side: "fa-plate-wheat",
          Starter: "fa-utensils",
          Vegan: "fa-leaf",
          Vegetarian: "fa-seedling",
          Breakfast: "fa-mug-hot",
          Miscellaneous: "fa-bowl-rice",
          Goat: "fa-drumstick-bite",
        }[s.strCategory] || "fa-utensils";
    return `
        <div class="category-card bg-gradient-to-br ${t.bg} rounded-xl p-3 border ${t.border} hover:shadow-md cursor-pointer transition-all group" data-category="${s.strCategory}">
            <div class="flex items-center gap-2.5">
                <div class="w-9 h-9 bg-gradient-to-br ${t.iconFrom} ${t.iconTo} rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform shadow-sm">
                    <i class="fa-solid ${r} text-white text-sm"></i>
                </div>
                <div>
                    <h3 class="text-sm font-bold text-gray-900">${s.strCategory}</h3>
                </div>
            </div>
        </div>
    `;
  }

  createMealDetailContent(s, e, t, a) {
    var i, l, n, d, u, m, p, f, b, v, y, $, w, E, I, P, _;
    const r = (e == null ? void 0 : e.dietLabels) || [],
      o =
        ((i = e == null ? void 0 : e.healthLabels) == null
          ? void 0
          : i.slice(0, 5)) || [];
    return `
        <div class="grid grid-cols-2 gap-8 p-8">
            <!-- Left Column -->
            <div>
                <div class="mb-6">
                    <div class="flex items-center gap-2 mb-3 flex-wrap">
                        ${r
                          .map(
                            (C) => `
                            <span class="px-3 py-1 bg-emerald-100 text-emerald-700 text-xs font-bold rounded-full">${C.toUpperCase()}</span>
                        `,
                          )
                          .join("")}
                        ${o
                          .map(
                            (C) => `
                            <span class="px-3 py-1 bg-blue-100 text-blue-700 text-xs font-bold rounded-full">${C.toUpperCase()}</span>
                        `,
                          )
                          .join("")}
                    </div>
                    <h2 class="text-3xl font-bold text-gray-900 mb-2">${s.strMeal}</h2>
                    <p class="text-gray-600 mb-4">
                        ${s.strInstructions ? s.strInstructions.substring(0, 200) + "..." : "A delicious recipe to try!"}
                    </p>
                    <div class="flex items-center gap-6 mb-6">
                        <div class="flex items-center gap-2">
                            <div class="w-8 h-8 rounded-full bg-emerald-100 flex items-center justify-center">
                                <i class="fa-solid fa-globe text-emerald-600"></i>
                            </div>
                            <div>
                                <p class="text-sm font-semibold text-gray-900">${s.strArea || "International"}</p>
                                <p class="text-xs text-gray-500">Cuisine</p>
                            </div>
                        </div>
                        <span class="text-sm font-medium text-gray-500">
                            <i class="fa-solid fa-globe text-blue-500 mr-1"></i>
                            ${s.strArea || "International"} Cuisine
                        </span>
                    </div>
                </div>
                
                <div class="h-80 rounded-xl overflow-hidden mb-6">
                    <img class="w-full h-full object-cover" src="${s.strMealThumb}" alt="${s.strMeal}"/>
                </div>
                
                <div class="grid grid-cols-3 gap-4 mb-6">
                    <div class="bg-emerald-50 rounded-xl p-4 text-center">
                        <i class="fa-solid fa-tag text-emerald-600 text-2xl mb-2"></i>
                        <p class="text-xs text-gray-500 mb-1">Category</p>
                        <p class="text-lg font-bold text-gray-900">${s.strCategory || "-"}</p>
                    </div>
                    <div class="bg-blue-50 rounded-xl p-4 text-center">
                        <i class="fa-solid fa-globe text-blue-600 text-2xl mb-2"></i>
                        <p class="text-xs text-gray-500 mb-1">Cuisine</p>
                        <p class="text-lg font-bold text-gray-900">${s.strArea || "-"}</p>
                    </div>
                    <div class="bg-purple-50 rounded-xl p-4 text-center">
                        <i class="fa-solid fa-list text-purple-600 text-2xl mb-2"></i>
                        <p class="text-xs text-gray-500 mb-1">Ingredients</p>
                        <p class="text-lg font-bold text-gray-900">${t.length}</p>
                    </div>
                </div>
                
                <div class="bg-gray-50 rounded-xl p-6">
                    <h3 class="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                        <i class="fa-solid fa-list-check text-emerald-600"></i>
                        Ingredients
                    </h3>
                    <div class="space-y-3 max-h-64 overflow-y-auto">
                        ${t
                          .map(
                            (C) => `
                            <div class="flex items-center gap-3">
                                <input type="checkbox" class="ingredient-checkbox w-5 h-5 text-emerald-600 rounded"/>
                                <span class="text-gray-700">${C.measure} ${C.ingredient}</span>
                            </div>
                        `,
                          )
                          .join("")}
                    </div>
                    <button class="add-to-shopping-btn mt-4 w-full py-2.5 bg-emerald-100 text-emerald-700 rounded-lg font-semibold hover:bg-emerald-200 transition-all flex items-center justify-center gap-2" data-meal-id="${s.idMeal}" style="display: none;">
                        <i class="fa-solid fa-cart-plus"></i>
                        Add All to Shopping List
                    </button>
                </div>
            </div>
            
            <!-- Right Column -->
            <div>
                <div class="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-xl p-6 mb-6 border-2 border-emerald-200">
                    <h3 class="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                        <i class="fa-solid fa-chart-pie text-emerald-600"></i>
                        Nutrition Facts
                    </h3>
                    <div class="text-center mb-4 pb-4 border-b-2 border-emerald-200">
                        <p class="text-sm text-gray-600 mb-1">Calories per serving</p>
                        <p class="text-5xl font-bold text-gray-900">${(e == null ? void 0 : e.caloriesPerServing) || "~350"}</p>
                    </div>
                    <div class="grid grid-cols-2 gap-4 mb-4">
                        <div class="bg-white rounded-lg p-4 text-center">
                            <p class="text-xs text-gray-500 mb-1">Protein</p>
                            <p class="text-2xl font-bold text-emerald-600">${((n = (l = e == null ? void 0 : e.macros) == null ? void 0 : l.protein) == null ? void 0 : n.amount) || "~25"}g</p>
                            <p class="text-xs text-gray-500 mt-1">${((u = (d = e == null ? void 0 : e.macros) == null ? void 0 : d.protein) == null ? void 0 : u.dailyValue) || "~50"}% DV</p>
                        </div>
                        <div class="bg-white rounded-lg p-4 text-center">
                            <p class="text-xs text-gray-500 mb-1">Carbs</p>
                            <p class="text-2xl font-bold text-blue-600">${((p = (m = e == null ? void 0 : e.macros) == null ? void 0 : m.carbs) == null ? void 0 : p.amount) || "~30"}g</p>
                            <p class="text-xs text-gray-500 mt-1">${((b = (f = e == null ? void 0 : e.macros) == null ? void 0 : f.carbs) == null ? void 0 : b.dailyValue) || "~10"}% DV</p>
                        </div>
                        <div class="bg-white rounded-lg p-4 text-center">
                            <p class="text-xs text-gray-500 mb-1">Fat</p>
                            <p class="text-2xl font-bold text-purple-600">${((y = (v = e == null ? void 0 : e.macros) == null ? void 0 : v.fat) == null ? void 0 : y.amount) || "~15"}g</p>
                            <p class="text-xs text-gray-500 mt-1">${((w = ($ = e == null ? void 0 : e.macros) == null ? void 0 : $.fat) == null ? void 0 : w.dailyValue) || "~23"}% DV</p>
                        </div>
                        <div class="bg-white rounded-lg p-4 text-center">
                            <p class="text-xs text-gray-500 mb-1">Fiber</p>
                            <p class="text-2xl font-bold text-orange-600">${((I = (E = e == null ? void 0 : e.macros) == null ? void 0 : E.fiber) == null ? void 0 : I.amount) || "~5"}g</p>
                            <p class="text-xs text-gray-500 mt-1">${((_ = (P = e == null ? void 0 : e.macros) == null ? void 0 : P.fiber) == null ? void 0 : _.dailyValue) || "~20"}% DV</p>
                        </div>
                    </div>
                </div>
                
                <div class="bg-gray-50 rounded-xl p-6 mb-6">
                    <h3 class="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                        <i class="fa-solid fa-shoe-prints text-emerald-600"></i>
                        Instructions
                    </h3>
                    <div class="space-y-4 max-h-80 overflow-y-auto">
                        ${a
                          .map(
                            (C, H) => `
                            <div class="flex gap-4">
                                <div class="w-10 h-10 rounded-full bg-emerald-600 text-white flex items-center justify-center font-bold flex-shrink-0">
                                    ${H + 1}
                                </div>
                                <div class="flex-1">
                                    <p class="text-sm text-gray-600">${C}</p>
                                </div>
                            </div>
                        `,
                          )
                          .join("")}
                    </div>
                </div>
                
                ${
                  s.strYoutube
                    ? `
                    <div class="bg-gradient-to-br from-red-50 to-rose-50 rounded-xl p-6 border-2 border-red-200">
                        <h3 class="text-lg font-bold text-gray-900 mb-3 flex items-center gap-2">
                            <i class="fa-brands fa-youtube text-red-500"></i>
                            Video Tutorial
                        </h3>
                        <a href="${s.strYoutube}" target="_blank" rel="noopener noreferrer" 
                           class="w-full py-2.5 bg-red-600 text-white rounded-lg font-semibold hover:bg-red-700 transition-all flex items-center justify-center gap-2">
                            <i class="fa-solid fa-play"></i>
                            Watch on YouTube
                        </a>
                    </div>
                `
                    : ""
                }
            </div>
        </div>
        
        <div class="px-8 pb-8">
            <div class="flex items-center gap-4">
                <button class="save-detail-btn flex-1 py-3.5 bg-white border-2 border-gray-300 text-gray-700 rounded-xl font-bold hover:bg-gray-50 transition-all flex items-center justify-center gap-2" data-meal-id="${s.idMeal}">
                    <i class="fa-solid fa-heart"></i>
                    Save Recipe
                </button>
                <button class="close-detail-btn flex-1 py-3.5 bg-white border-2 border-gray-300 text-gray-700 rounded-xl font-bold hover:bg-gray-50 transition-all flex items-center justify-center gap-2">
                    <i class="fa-solid fa-xmark"></i>
                    Close
                </button>
            </div>
        </div>
    `;
  }

  createLoadingSpinner() {
    return `
        <div class="flex items-center justify-center py-12">
            <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-600"></div>
        </div>
    `;
  }
  createEmptyState(s, e = "fa-search") {
    return `
        <div class="flex flex-col items-center justify-center py-12 text-center">
            <div class="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
                <i class="fa-solid ${e} text-gray-400 text-2xl"></i>
            </div>
            <p class="text-gray-500 text-lg">${s}</p>
        </div>
    `;
  }

  createAreaFilters(s, e = null) {
    return `
        <button class="area-filter-btn px-4 py-2 ${e ? "bg-gray-100 text-gray-700" : "bg-emerald-600 text-white"} rounded-full font-medium text-sm whitespace-nowrap hover:bg-emerald-700 hover:text-white transition-all" data-area="">
            All Cuisines
        </button>
        ${s
          .map(
            (t) => `
            <button class="area-filter-btn px-4 py-2 ${e === t.strArea ? "bg-emerald-600 text-white" : "bg-gray-100 text-gray-700"} rounded-full font-medium text-sm whitespace-nowrap hover:bg-gray-200 transition-all" data-area="${t.strArea}">
                ${t.strArea}
            </button>
        `,
          )
          .join("")}
    `;
  }

  createDashboardWidget(s, e, t, a, r = "emerald", o = null) {
    const i = o
      ? `
        <span class="text-xs ${o > 0 ? "text-green-500" : "text-red-500"} flex items-center gap-1">
            <i class="fa-solid ${o > 0 ? "fa-arrow-up" : "fa-arrow-down"}"></i>
            ${Math.abs(o)}%
        </span>
    `
      : "";
    return `
        <div class="bg-white rounded-2xl p-6 shadow-sm hover:shadow-lg transition-all border border-gray-100">
            <div class="flex items-start justify-between mb-4">
                <div class="w-12 h-12 bg-${r}-100 rounded-xl flex items-center justify-center">
                    <i class="fa-solid ${a} text-${r}-600 text-xl"></i>
                </div>
                ${i}
            </div>
            <h3 class="text-3xl font-bold text-gray-900 mb-1">${e}</h3>
            <p class="text-sm text-gray-500">${s}</p>
            ${t ? `<p class="text-xs text-${r}-600 font-medium mt-2">${t}</p>` : ""}
        </div>
    `;
  }

  createWaterTracker(s) {
    const {
        current: e,
        goal: t,
        glasses: a,
        targetGlasses: r,
        percentage: o,
      } = s,
      i = Array(r)
        .fill(0)
        .map(
          (l, n) => `
        <div class="water-glass w-8 h-10 rounded-lg border-2 ${n < a ? "bg-blue-500 border-blue-500" : "border-gray-300 bg-gray-50"} 
            cursor-pointer hover:scale-110 transition-all flex items-end justify-center overflow-hidden"
            data-glass="${n + 1}">
            ${n < a ? '<i class="fa-solid fa-droplet text-white text-xs mb-1"></i>' : ""}
        </div>
    `,
        )
        .join("");
    return `
        <div class="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl p-6 border border-blue-200">
            <div class="flex items-center justify-between mb-4">
                <div class="flex items-center gap-3">
                    <div class="w-10 h-10 bg-blue-500 rounded-xl flex items-center justify-center">
                        <i class="fa-solid fa-droplet text-white"></i>
                    </div>
                    <div>
                        <h3 class="font-bold text-gray-900">Water Intake</h3>
                        <p class="text-xs text-gray-500">${e}ml / ${t}ml</p>
                    </div>
                </div>
                <span class="text-2xl font-bold text-blue-600">${o}%</span>
            </div>
            
            <div class="w-full bg-gray-200 rounded-full h-3 mb-4">
                <div class="bg-gradient-to-r from-blue-400 to-cyan-500 h-3 rounded-full transition-all duration-500" style="width: ${o}%"></div>
            </div>
            
            <div class="flex items-center gap-2 flex-wrap mb-4">
                ${i}
            </div>
            
            <button id="add-water-btn" class="w-full py-3 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 transition-all flex items-center justify-center gap-2">
                <i class="fa-solid fa-plus"></i>
                Add Glass (${s.glassSize}ml)
            </button>
        </div>
    `;
  }
  createQuickActionCard(s, e, t, a, r) {
    return `
        <button class="quick-action-btn bg-white rounded-xl p-4 shadow-sm hover:shadow-md transition-all text-left border border-gray-100 hover:border-${a}-300 group" data-action="${r}">
            <div class="w-10 h-10 bg-${a}-100 rounded-lg flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                <i class="fa-solid ${t} text-${a}-600"></i>
            </div>
            <h4 class="font-semibold text-gray-900 text-sm">${s}</h4>
            <p class="text-xs text-gray-500 mt-1">${e}</p>
        </button>
    `;
  }

  createSettingsSection() {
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

  createStreakCard(s, e, t, a, r) {
    return `
        <div class="bg-gradient-to-br from-${r}-50 to-${r}-100 rounded-xl p-4 border border-${r}-200">
            <div class="flex items-center gap-3">
                <div class="w-12 h-12 bg-${r}-500 rounded-xl flex items-center justify-center">
                    <i class="fa-solid ${a} text-white text-xl"></i>
                </div>
                <div>
                    <p class="text-xs text-${r}-700 font-medium">${s} Streak</p>
                    <p class="text-2xl font-bold text-gray-900">${e} <span class="text-sm font-normal text-gray-500">days</span></p>
                    <p class="text-xs text-gray-500">Best: ${t} days</p>
                </div>
            </div>
        </div>
    `;
  }
  createSkeletonCard(s = "recipe") {
    return s === "recipe"
      ? `
            <div class="bg-white rounded-xl overflow-hidden shadow-sm animate-pulse">
                <div class="h-48 bg-gray-200"></div>
                <div class="p-4">
                    <div class="h-4 bg-gray-200 rounded mb-2 w-3/4"></div>
                    <div class="h-3 bg-gray-200 rounded mb-3 w-full"></div>
                    <div class="flex justify-between">
                        <div class="h-3 bg-gray-200 rounded w-16"></div>
                        <div class="h-3 bg-gray-200 rounded w-12"></div>
                    </div>
                </div>
            </div>
        `
      : s === "exercise"
        ? `
            <div class="bg-white rounded-xl p-5 shadow-sm animate-pulse">
                <div class="flex items-start gap-4">
                    <div class="w-12 h-12 bg-gray-200 rounded-xl"></div>
                    <div class="flex-1">
                        <div class="h-4 bg-gray-200 rounded mb-2 w-3/4"></div>
                        <div class="h-3 bg-gray-200 rounded w-1/2"></div>
                    </div>
                </div>
            </div>
        `
        : s === "product"
          ? `
            <div class="bg-white rounded-xl overflow-hidden shadow-sm animate-pulse">
                <div class="h-40 bg-gray-200"></div>
                <div class="p-4">
                    <div class="h-4 bg-gray-200 rounded mb-2 w-3/4"></div>
                    <div class="h-3 bg-gray-200 rounded mb-2 w-1/2"></div>
                    <div class="h-3 bg-gray-200 rounded w-full"></div>
                </div>
            </div>
        `
          : "";
  }

  createProductCard(s) {
    var o, i, l, n, d, u, m, p, f, b;
    const e = {
        a: "bg-green-500",
        b: "bg-lime-500",
        c: "bg-yellow-500",
        d: "bg-orange-500",
        e: "bg-red-500",
      },
      t = {
        1: "bg-green-500",
        2: "bg-lime-500",
        3: "bg-orange-500",
        4: "bg-red-500",
      },
      a =
        e[(o = s.nutritionGrade) == null ? void 0 : o.toLowerCase()] ||
        "bg-gray-400",
      r = t[s.novaGroup] || "bg-gray-400";
    return `
        <div class="product-card bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all cursor-pointer group" data-barcode="${s.barcode}">
            <div class="relative h-40 bg-gray-100 flex items-center justify-center overflow-hidden">
                ${
                  s.image
                    ? `
                    <img 
                        class="w-full h-full object-contain group-hover:scale-110 transition-transform duration-300" 
                        src="${s.image}" 
                        alt="${s.name}"
                        loading="lazy"
                        onerror="this.onerror=null; this.parentElement.innerHTML='<div class=\\'w-16 h-16 bg-gray-200 rounded-xl flex items-center justify-center\\'><i class=\\'fa-solid fa-box text-gray-400 text-2xl\\'></i></div>'"
                    />
                `
                    : `
                    <div class="w-16 h-16 bg-gray-200 rounded-xl flex items-center justify-center">
                        <i class="fa-solid fa-box text-gray-400 text-2xl"></i>
                    </div>
                `
                }
                
                <!-- Nutri-Score Badge -->
                ${
                  s.nutritionGrade
                    ? `
                    <div class="absolute top-2 left-2 ${a} text-white text-xs font-bold px-2 py-1 rounded uppercase">
                        Nutri-Score ${s.nutritionGrade.toUpperCase()}
                    </div>
                `
                    : ""
                }
                
                <!-- NOVA Badge -->
                ${
                  s.novaGroup
                    ? `
                    <div class="absolute top-2 right-2 ${r} text-white text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center" title="NOVA ${s.novaGroup}">
                        ${s.novaGroup}
                    </div>
                `
                    : ""
                }
            </div>
            
            <div class="p-4">
                <p class="text-xs text-emerald-600 font-semibold mb-1 truncate">${s.brand || "Unknown Brand"}</p>
                <h3 class="font-bold text-gray-900 mb-2 line-clamp-2 group-hover:text-emerald-600 transition-colors">
                    ${s.name}
                </h3>
                
                <div class="flex items-center gap-3 text-xs text-gray-500 mb-3">
                    ${s.quantity ? `<span><i class="fa-solid fa-weight-scale mr-1"></i>${s.quantity}</span>` : ""}
                    ${(i = s.nutrition) != null && i.calories ? `<span><i class="fa-solid fa-fire mr-1"></i>${Math.round(s.nutrition.calories)} kcal/100g</span>` : ""}
                </div>
                
                <!-- Mini Nutrition -->
                <div class="grid grid-cols-4 gap-1 text-center">
                    <div class="bg-emerald-50 rounded p-1.5">
                        <p class="text-xs font-bold text-emerald-700">${((n = (l = s.nutrition) == null ? void 0 : l.protein) == null ? void 0 : n.toFixed(1)) || 0}g</p>
                        <p class="text-[10px] text-gray-500">Protein</p>
                    </div>
                    <div class="bg-blue-50 rounded p-1.5">
                        <p class="text-xs font-bold text-blue-700">${((u = (d = s.nutrition) == null ? void 0 : d.carbs) == null ? void 0 : u.toFixed(1)) || 0}g</p>
                        <p class="text-[10px] text-gray-500">Carbs</p>
                    </div>
                    <div class="bg-purple-50 rounded p-1.5">
                        <p class="text-xs font-bold text-purple-700">${((p = (m = s.nutrition) == null ? void 0 : m.fat) == null ? void 0 : p.toFixed(1)) || 0}g</p>
                        <p class="text-[10px] text-gray-500">Fat</p>
                    </div>
                    <div class="bg-orange-50 rounded p-1.5">
                        <p class="text-xs font-bold text-orange-700">${((b = (f = s.nutrition) == null ? void 0 : f.sugar) == null ? void 0 : b.toFixed(1)) || 0}g</p>
                        <p class="text-[10px] text-gray-500">Sugar</p>
                    </div>
                </div>
            </div>
        </div>
    `;
  }

  createProductDetailContent(s, e, t) {
    var a, r, o, i, l, n, d, u, m, p, f, b, v, y, $, w, E, I, P;
    return `
        <div class="p-6">
            <!-- Header -->
            <div class="flex items-start gap-6 mb-6">
                <div class="w-32 h-32 bg-gray-100 rounded-xl flex items-center justify-center overflow-hidden flex-shrink-0">
                    ${
                      s.image
                        ? `
                        <img src="${s.image}" alt="${s.name}" class="w-full h-full object-contain"/>
                    `
                        : `
                        <i class="fa-solid fa-box text-gray-400 text-4xl"></i>
                    `
                    }
                </div>
                <div class="flex-1">
                    <p class="text-sm text-emerald-600 font-semibold mb-1">${s.brand || "Unknown Brand"}</p>
                    <h2 class="text-2xl font-bold text-gray-900 mb-2">${s.name}</h2>
                    <p class="text-sm text-gray-500 mb-3">${s.quantity || ""}</p>
                    
                    <div class="flex items-center gap-3">
                        ${
                          s.nutritionGrade
                            ? `
                            <div class="flex items-center gap-2 px-3 py-1.5 rounded-lg" style="background-color: ${e.color}20">
                                <span class="w-8 h-8 rounded flex items-center justify-center text-white font-bold" style="background-color: ${e.color}">
                                    ${s.nutritionGrade.toUpperCase()}
                                </span>
                                <div>
                                    <p class="text-xs font-bold" style="color: ${e.color}">Nutri-Score</p>
                                    <p class="text-[10px] text-gray-600">${e.label}</p>
                                </div>
                            </div>
                        `
                            : ""
                        }
                        
                        ${
                          s.novaGroup
                            ? `
                            <div class="flex items-center gap-2 px-3 py-1.5 rounded-lg" style="background-color: ${t.color}20">
                                <span class="w-8 h-8 rounded-full flex items-center justify-center text-white font-bold" style="background-color: ${t.color}">
                                    ${s.novaGroup}
                                </span>
                                <div>
                                    <p class="text-xs font-bold" style="color: ${t.color}">NOVA</p>
                                    <p class="text-[10px] text-gray-600">${t.label}</p>
                                </div>
                            </div>
                        `
                            : ""
                        }
                    </div>
                </div>
                <button class="close-product-modal text-gray-400 hover:text-gray-600">
                    <i class="fa-solid fa-times text-2xl"></i>
                </button>
            </div>
            
            <!-- Nutrition Facts -->
            <div class="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-xl p-5 mb-6 border border-emerald-200">
                <h3 class="font-bold text-gray-900 mb-4 flex items-center gap-2">
                    <i class="fa-solid fa-chart-pie text-emerald-600"></i>
                    Nutrition Facts <span class="text-sm font-normal text-gray-500">(per 100g)</span>
                </h3>
                
                <div class="text-center mb-4 pb-4 border-b border-emerald-200">
                    <p class="text-4xl font-bold text-gray-900">${Math.round(((a = s.nutrition) == null ? void 0 : a.calories) || 0)}</p>
                    <p class="text-sm text-gray-500">Calories</p>
                </div>
                
                <div class="grid grid-cols-4 gap-4">
                    <div class="text-center">
                        <div class="w-full bg-gray-200 rounded-full h-2 mb-2">
                            <div class="bg-emerald-500 h-2 rounded-full" style="width: ${Math.min(((((r = s.nutrition) == null ? void 0 : r.protein) || 0) / 50) * 100, 100)}%"></div>
                        </div>
                        <p class="text-lg font-bold text-emerald-600">${((i = (o = s.nutrition) == null ? void 0 : o.protein) == null ? void 0 : i.toFixed(1)) || 0}g</p>
                        <p class="text-xs text-gray-500">Protein</p>
                    </div>
                    <div class="text-center">
                        <div class="w-full bg-gray-200 rounded-full h-2 mb-2">
                            <div class="bg-blue-500 h-2 rounded-full" style="width: ${Math.min(((((l = s.nutrition) == null ? void 0 : l.carbs) || 0) / 100) * 100, 100)}%"></div>
                        </div>
                        <p class="text-lg font-bold text-blue-600">${((d = (n = s.nutrition) == null ? void 0 : n.carbs) == null ? void 0 : d.toFixed(1)) || 0}g</p>
                        <p class="text-xs text-gray-500">Carbs</p>
                    </div>
                    <div class="text-center">
                        <div class="w-full bg-gray-200 rounded-full h-2 mb-2">
                            <div class="bg-purple-500 h-2 rounded-full" style="width: ${Math.min(((((u = s.nutrition) == null ? void 0 : u.fat) || 0) / 65) * 100, 100)}%"></div>
                        </div>
                        <p class="text-lg font-bold text-purple-600">${((p = (m = s.nutrition) == null ? void 0 : m.fat) == null ? void 0 : p.toFixed(1)) || 0}g</p>
                        <p class="text-xs text-gray-500">Fat</p>
                    </div>
                    <div class="text-center">
                        <div class="w-full bg-gray-200 rounded-full h-2 mb-2">
                            <div class="bg-orange-500 h-2 rounded-full" style="width: ${Math.min(((((f = s.nutrition) == null ? void 0 : f.sugar) || 0) / 50) * 100, 100)}%"></div>
                        </div>
                        <p class="text-lg font-bold text-orange-600">${((v = (b = s.nutrition) == null ? void 0 : b.sugar) == null ? void 0 : v.toFixed(1)) || 0}g</p>
                        <p class="text-xs text-gray-500">Sugar</p>
                    </div>
                </div>
                
                <div class="grid grid-cols-3 gap-4 mt-4 pt-4 border-t border-emerald-200">
                    <div class="text-center">
                        <p class="text-sm font-semibold text-gray-900">${(($ = (y = s.nutrition) == null ? void 0 : y.saturatedFat) == null ? void 0 : $.toFixed(1)) || 0}g</p>
                        <p class="text-xs text-gray-500">Saturated Fat</p>
                    </div>
                    <div class="text-center">
                        <p class="text-sm font-semibold text-gray-900">${((E = (w = s.nutrition) == null ? void 0 : w.fiber) == null ? void 0 : E.toFixed(1)) || 0}g</p>
                        <p class="text-xs text-gray-500">Fiber</p>
                    </div>
                    <div class="text-center">
                        <p class="text-sm font-semibold text-gray-900">${((P = (I = s.nutrition) == null ? void 0 : I.salt) == null ? void 0 : P.toFixed(2)) || 0}g</p>
                        <p class="text-xs text-gray-500">Salt</p>
                    </div>
                </div>
            </div>
            
            <!-- Additional Info -->
            ${
              s.ingredients
                ? `
                <div class="bg-gray-50 rounded-xl p-5 mb-6">
                    <h3 class="font-bold text-gray-900 mb-3 flex items-center gap-2">
                        <i class="fa-solid fa-list text-gray-600"></i>
                        Ingredients
                    </h3>
                    <p class="text-sm text-gray-600 leading-relaxed">${s.ingredients}</p>
                </div>
            `
                : ""
            }
            
            ${
              s.allergens
                ? `
                <div class="bg-red-50 rounded-xl p-5 mb-6 border border-red-200">
                    <h3 class="font-bold text-red-700 mb-2 flex items-center gap-2">
                        <i class="fa-solid fa-triangle-exclamation"></i>
                        Allergens
                    </h3>
                    <p class="text-sm text-red-600">${s.allergens}</p>
                </div>
            `
                : ""
            }
            
            <!-- Actions -->
            <div class="flex gap-3">
                <button class="add-product-to-log flex-1 py-3 bg-emerald-600 text-white rounded-xl font-semibold hover:bg-emerald-700 transition-all" data-barcode="${s.barcode}">
                    <i class="fa-solid fa-plus mr-2"></i>Log This Food
                </button>
                <button class="close-product-modal flex-1 py-3 bg-gray-100 text-gray-700 rounded-xl font-semibold hover:bg-gray-200 transition-all">
                    Close
                </button>
            </div>
        </div>
    `;
  }

  createProductCategoryButton(s) {
    return `
        <button class="product-category-btn flex-shrink-0 px-5 py-3 bg-gradient-to-r ${
          {
            breakfast_cereals: "from-amber-500 to-orange-500",
            beverages: "from-blue-500 to-cyan-500",
            snacks: "from-purple-500 to-pink-500",
            dairy: "from-sky-400 to-blue-500",
            fruits: "from-red-500 to-rose-500",
            vegetables: "from-green-500 to-emerald-500",
            breads: "from-amber-600 to-yellow-500",
            meats: "from-red-600 to-rose-600",
            frozen_foods: "from-cyan-500 to-blue-600",
            sauces: "from-orange-500 to-red-500",
          }[s.id] || "from-gray-500 to-gray-600"
        } text-white rounded-xl font-semibold hover:shadow-lg transition-all" data-category="${s.id}">
            <i class="fa-solid ${s.icon} mr-2"></i>${s.name}
        </button>
    `;
  }
}
