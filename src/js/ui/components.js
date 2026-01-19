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

import { 
  getCategories,
  searchMeals,
  getMealById,
  MealAreas,
  searcharea,
  getProductByName,
  getProductByBarcode,
  analyzeNutrition
} from "../api/mealdb.js";

import{ section1a, section1b , section1c} from "../main.js"



const categoryStyles = {
  Beef: {
    icon: "fa-drumstick-bite",
    bg: "bg-red-50",
    iconBg: " bg-red-500",
    border: "border-red-200"
  },
  Pork: {
    icon: "fa-bacon",
    bg: "bg-red-50",
    iconBg: "bg-red-500",
    border: "border-red-200"
  },
  Chicken: {
    icon: "fa-drumstick-bite",
    bg: "bg-orange-50",
    iconBg: "bg-orange-500",
    border: "border-yellow-200"
  },
  Lamb: {
    icon: "fa-drumstick-bite",
    bg: "bg-orange-50",
    iconBg: "bg-orange-500",
    border: "border-orange-200"
  },
  Pasta: {
    icon: "fa-bowl-food",
    bg: "bg-orange-50",
    iconBg: "bg-orange-500",
    border: "border-orange-200"
  },
  Dessert: {
    icon: "fa-cake-candles",
    bg: "bg-amber-50",
    iconBg: "bg-pink-500",
    border: "border-pink-200"
  },
  Seafood: {
    icon: "fa-fish",
    bg: "bg-blue-50",
    iconBg: "bg-blue-500",
    border: "border-blue-200"
  },
  Starter: {
    icon: "fa-utensils",
    bg: "bg-blue-50",
    iconBg: "bg-blue-500",
    border: "border-blue-200"
  },
  
  Miscellaneous: {
    icon: "fa-burger",
    bg: "bg-gray-50",
    iconBg: "bg-gray-400",
    border: "border-gray-200"
  },
  
  Side: {
    icon: "fa-bread-slice",
    bg: "bg-emerald-50",
    iconBg: "bg-emerald-500",
    border: "border-emerald-200"
  },
  
  Vegan: {
    icon: "fa-leaf",
    bg: "bg-emerald-50",
    iconBg: "bg-emerald-500",
    border: "border-emerald-200"
  },
  Vegetarian: {
    icon: "fa-seedling",
    bg: "bg-emerald-50",
    iconBg: "bg-lime-500",
    border: "border-lime-200"
  }
};


const categoriesGrid = document.getElementById("categories-grid");

export async function loadCategories() {
    
  const categories = await getCategories();
  categoriesGrid.innerHTML = "";

  categories.slice(0, 12).forEach(category => {
    categoriesGrid.innerHTML += `
      <div
        class="category-card ${categoryStyles[category.strCategory].bg} 
               ${categoryStyles[category.strCategory].border}
               rounded-xl p-3 border hover:shadow-md
               cursor-pointer transition-all group"
        data-category="${category.strCategory}"
      >
        <div class="flex items-center gap-2.5">
          <div
            class="text-white w-9 h-9 ${categoryStyles[category.strCategory].iconBg}
                   rounded-lg flex items-center justify-center
                   group-hover:scale-110 transition-transform shadow-sm"
          >
            <i class="fa-solid ${categoryStyles[category.strCategory].icon}"></i>
          </div>

          <h3 class="text-sm font-bold text-gray-900">
            ${category.strCategory}
          </h3>
        </div>
      </div>
    `;
  });

}

const arascard = document.getElementById("areas-cards");

export async function displayMealAreas() {
    const areas = await MealAreas();
  arascard.innerHTML = "";

  
  arascard.innerHTML += `
    <button
      class="px-4 py-2 bg-emerald-600 text-white rounded-full font-medium text-sm whitespace-nowrap hover:bg-emerald-700 transition-all"
      data-area="all"
    >
      All Recipes
    </button>
  `;

  
  areas.forEach(area => {
    arascard.innerHTML += `
      <button
        class="px-4 py-2 bg-gray-100 text-gray-700 rounded-full font-medium text-sm whitespace-nowrap hover:bg-gray-200 transition-all"
        data-area="${area.name}"
      >
       ${area.name}
      </button>
    `;
  });


}
const recipesGrid = document.getElementById("recipes-grid");


export async function loadRecipes(query= "") {
    showLoading();  
try{
    const meals = await searchMeals(query);
  recipesGrid.innerHTML = "";

meals.forEach(meal => {
  recipesGrid.innerHTML +=`


  <div
              class="recipe-card bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all cursor-pointer group"
              data-meal-id="${meal.idMeal}"
            >
              <div class="relative h-48 overflow-hidden">
                <img
                  class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  src="${meal.strMealThumb}"
            alt="${meal.strMeal}"
                  loading="lazy"
                />
                <div class="absolute bottom-3 left-3 flex gap-2">
                  <span
                    class="px-2 py-1 bg-white/90 backdrop-blur-sm text-xs font-semibold rounded-full text-gray-700"
                  >
                    ${meal.strCategory}
                  </span>
                  <span
                    class="px-2 py-1 bg-emerald-500 text-xs font-semibold rounded-full text-white"
                  >
                    ${meal.strArea}
                  </span>
                </div>
              </div>
              <div class="p-4">
                <h3
                  class="text-base font-bold text-gray-900 mb-1 group-hover:text-emerald-600 transition-colors line-clamp-1"
                >
                   ${meal.strMeal}
                </h3>
                <p class="text-xs text-gray-600 mb-3 line-clamp-2">
                  ${meal.strInstructions}
                </p>
                <div class="flex items-center justify-between text-xs">
                  <span class="font-semibold text-gray-900">
                    <i class="fa-solid fa-utensils text-emerald-600 mr-1"></i>
                    ${meal.strCategory}
                  </span>
                  <span class="font-semibold text-gray-500">
                    <i class="fa-solid fa-globe text-blue-500 mr-1"></i>
                    ${meal.strArea}
                  </span>
                </div>
              </div>
            </div>
  `

});
}
catch{
    recipesGrid.innerHTML +=
    `<div class="flex flex-col items-center justify-center py-12 text-center">
    <div class="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
        <i class="fa-solid fa-search text-gray-400 text-2xl"></i>
    </div>
    <p class="text-gray-500 text-lg">No recipes found</p>
    <p class="text-gray-400 text-sm mt-2">Try searching for something else</p>
</div>`

}
finally {
    hideLoading();
  
}


}









export async function loadArea(area= "") {
      
try{
    const meals = await searcharea(area);
  recipesGrid.innerHTML = "";

meals.forEach(meal => {
  recipesGrid.innerHTML +=`


  <div
              class="recipe-card bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all cursor-pointer group"
              data-meal-id="${meal.idMeal}"
            >
              <div class="relative h-48 overflow-hidden">
                <img
                  class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  src="${meal.strMealThumb}"
            alt="${meal.strMeal}"
                  loading="lazy"
                />
                <div class="absolute bottom-3 left-3 flex gap-2">
                  <span
                    class="px-2 py-1 bg-white/90 backdrop-blur-sm text-xs font-semibold rounded-full text-gray-700"
                  >
                    ${meal.strCategory}
                  </span>
                  <span
                    class="px-2 py-1 bg-emerald-500 text-xs font-semibold rounded-full text-white"
                  >
                    ${area}
                  </span>
                </div>
              </div>
              <div class="p-4">
                <h3
                  class="text-base font-bold text-gray-900 mb-1 group-hover:text-emerald-600 transition-colors line-clamp-1"
                >
                   ${meal.strMeal}
                </h3>
                <p class="text-xs text-gray-600 mb-3 line-clamp-2">
                  ${meal.strInstructions}
                </p>
                <div class="flex items-center justify-between text-xs">
                  <span class="font-semibold text-gray-900">
                    <i class="fa-solid fa-utensils text-emerald-600 mr-1"></i>
                    ${meal.strCategory}
                  </span>
                  <span class="font-semibold text-gray-500">
                    <i class="fa-solid fa-globe text-blue-500 mr-1"></i>
                    ${area}
                  </span>
                </div>
              </div>
            </div>
  `

});
}
catch{
    recipesGrid.innerHTML +=
    `<div class="flex flex-col items-center justify-center py-12 text-center">
    <div class="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
        <i class="fa-solid fa-search text-gray-400 text-2xl"></i>
    </div>
    <p class="text-gray-500 text-lg">No recipes found</p>
    <p class="text-gray-400 text-sm mt-2">Try searching for something else</p>
</div>`

}



}





const categorysnack = {
  breakfast: {
    name: "Breakfast Cereals",
    icon: "fa-wheat-awn",
    bg: "amber-500",
    border: "orange-500"
  },
  beverages: {
    name: "Beverages",
    icon: "fa-bottle-water",
    bg: "blue-500",
    border: "cyan-500"
  },
  snacks: {
    name: "Snacks",
    icon: "fa-cookie",
    bg: "purple-500",
    border: "pink-500"
  },
  dairy: {
    name: "Dairy products",
    icon: "fa-cheese",
    bg: "sky-400",
    border: "blue-500"
  },
  fruits: {
    name: "Fruits",
    icon: "fa-apple-whole",
    bg: "red-500",
    border: "rose-500"
  },
  vegetables: {
    name: "Vegetables",
    icon: "fa-carrot",
    bg: "green-500",
    border: "emerald-500"
  },
  breads: {
    name: "Breads",
    icon: "fa-bread-slice",
    bg: "amber-600",
    border: "yellow-500"
  },
  meats: {
    name: "Meats",
    icon: "fa-drumstick-bite",
    bg: "red-600",
    border: "rose-600"
  },
  frozen: {
    name: "Frozen Foods",
    icon: "fa-snowflake",
    bg: "cyan-500",
    border: "blue-600"
  },
  sauces: {
    name: "Sauces & condiments",
    icon: "fa-jar",
    bg: "orange-500",
    border: "red-500"
  }
};

const categoriesContainer = document.getElementById("product-categories");

export function renderCategories() {
  categoriesContainer.innerHTML = "";
 
for (const key in categorysnack) {
  const cat = categorysnack[key];

    categoriesContainer.innerHTML += `
      <button
        class="product-category-btn px-4 py-2 bg-gradient-to-r from-${cat.bg} to-${cat.border} text-white rounded-lg text-sm font-medium whitespace-nowrap hover:brightness-90 transition-all border"
      data-category="${cat.name}" >
        <i class="fa-solid ${cat.icon} mr-1.5"></i>${cat.name}
      </button>
    `;
  };
}









 const mealDetailsSection = document.getElementById("meal-details");

  export async function loadDetails(mealId) {
  const meal = await getMealById(mealId);

  if (!meal) return;

  section1a.classList.add("loading");
  section1b.classList.add("loading");
  section1c.classList.add("loading");
  mealDetailsSection.classList.remove("loading")
  mealDetailsSection.innerHTML = ""

  let ingredientsCount = 0;
for (let i = 1; i <= 20; i++) {
  const ing = meal[`strIngredient${i}`];
  if (ing && ing.trim()) {
    ingredientsCount++;
  }}

  const ingredients = [];
for (let i = 1; i <= 20; i++) {
  const mes = meal[`strMeasure${i}`];
  const ing = meal[`strIngredient${i}`];

  if (ing && ing.trim()) {
    ingredients.push({
      measure: mes ? mes.trim() : "",
      ingredient: ing.trim()
    });
  }
  
}
 const videoId = meal.strYoutube.split("v=")[1];


  mealDetailsSection.innerHTML +=`
  <section id="meal-details" class="px-8 py-8 bg-gray-50 sectionmain">
        <div class="max-w-7xl mx-auto">
          <!-- Back Button -->
          <button
            id="back-to-meals-btn"
            class="flex items-center gap-2 text-gray-600 hover:text-emerald-600 font-medium mb-6 transition-colors"
          >
            <i class="fa-solid fa-arrow-left"></i>
            <span>Back to Recipes</span>
          </button>

          <!-- Hero Section -->
          <div class="bg-white rounded-2xl shadow-lg overflow-hidden mb-8">
            <div class="relative h-80 md:h-96">
              <img
                src="${meal.strMealThumb}" alt="${meal.strMeal}"
                class="w-full h-full object-cover"
              />
              <div
                class="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"
              ></div>
              <div class="absolute bottom-0 left-0 right-0 p-8">
                <div class="flex items-center gap-3 mb-3">
                  <span
                    class="px-3 py-1 bg-emerald-500 text-white text-sm font-semibold rounded-full"
                    >${meal.strCategory}</span
                  >
                  <span
                    class="px-3 py-1 bg-blue-500 text-white text-sm font-semibold rounded-full"
                    >${meal.strArea}</span
                  >
                   ${meal.strTags ? `
  <span class="px-3 py-1 bg-purple-500 text-white text-sm font-semibold rounded-full">
    ${meal.strTags}
  </span>
` : ""}
                </div>
                <h1 class="text-3xl md:text-4xl font-bold text-white mb-2">
                  ${meal.strMeal}
                </h1>
                <div class="flex items-center gap-6 text-white/90">
                  <span class="flex items-center gap-2">
                    <i class="fa-solid fa-clock"></i>
                    <span>30 min</span>
                  </span>
                  <span class="flex items-center gap-2">
                    <i class="fa-solid fa-utensils"></i>
                    <span id="hero-servings">4 servings</span>
                  </span>
                  <span class="flex items-center gap-2">
                    <i class="fa-solid fa-fire"></i>
                    <span id="hero-calories">485 cal/serving</span>
                  </span>
                </div>
              </div>
            </div>
          </div>

          <!-- Action Buttons -->
          <div class="flex flex-wrap gap-3 mb-8">
            <button
              id="log-meal-btn"
              class="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 transition-all"
              data-meal-id="52772"
            >
              <i class="fa-solid fa-clipboard-list"></i>
              <span>Log This Meal</span>
            </button>
          </div>

          <!-- Main Content Grid -->
          <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <!-- Left Column - Ingredients & Instructions -->
            <div class="lg:col-span-2 space-y-8">
              <!-- Ingredients -->
              <div class="bg-white rounded-2xl shadow-lg p-6">
                <h2
                  class="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2"
                >
                  <i class="fa-solid fa-list-check text-emerald-600"></i>
                  Ingredients
                  <span class="text-sm font-normal text-gray-500 ml-auto"
                    >${ingredientsCount} items</span
                  >
                </h2>
                <div class="grid grid-cols-1 md:grid-cols-2 gap-3" id="ingre">
                 
                  
                </div>
              </div>

              <!-- Instructions -->
              <div class="bg-white rounded-2xl shadow-lg p-6">
                <h2
                  class="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2"
                >
                  <i class="fa-solid fa-shoe-prints text-emerald-600"></i>
                  Instructions
                </h2>
                <div class="space-y-4" id="instruction">
                  
                  
                </div>
              </div>

              <!-- Video Section -->
              <div class="bg-white rounded-2xl shadow-lg p-6">
                <h2
                  class="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2"
                >
                  <i class="fa-solid fa-video text-red-500"></i>
                  Video Tutorial
                </h2>
                <div
                  class="relative aspect-video rounded-xl overflow-hidden bg-gray-100"
                >
                  <iframe
                    src="https://www.youtube.com/embed/${videoId}"
                    class="absolute inset-0 w-full h-full"
                    frameborder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowfullscreen
                  >
                  </iframe>
                </div>
              </div>
            </div>


            <!-- Right Column - Nutrition -->
            <div class="space-y-6">
              <!-- Nutrition Facts -->
              <div class="bg-white rounded-2xl shadow-lg p-6 sticky top-24" id="facts">
              </div>
            </div>
          </div>
        </div>
      </section>
      
  `;

document.getElementById("log-meal-btn").addEventListener("click",async() => {
    const myRecipe = {
    "recipeName": `${meal.strMeal}`, 
    "ingredients": ingredients.map(item => `${item.measure} ${item.ingredient}`)
};

const result = await analyzeNutrition(myRecipe);

    loggedItems.push({
    id: meal.idMeal,
    name: meal.strMeal,
    image: meal.strMealThumb,
  servings: 1,
  type:" Recipe",
  time: new Date().toLocaleTimeString(),
  calories: result.data.perServing.calories,
  protein: result.data.perServing.protein,
  carbs: result.data.perServing.carbs,
  fat: result.data.perServing.fat
  });


     

  saveLoggedItems();
  updateTotalItems();
  updateNutritionProgress()
LoggedItem();

Swal.fire({
  title: "Meal Logged!",
  text: `${meal.strMeal} (1 serving) has been added to daily log.`,
  icon: "success",
   footer:`+ ${result.data.perServing.calories} Calories`,
  showConfirmButton: false,
  timer: 1500
});

});




   const ingredientssection = document.getElementById("ingre");
ingredientssection.innerHTML = ingredients.map(item => `
<div
                    class="flex items-center gap-3 p-3 bg-gray-50 rounded-xl hover:bg-emerald-50 transition-colors"
                  >
    <input
                      type="checkbox"
                      class="ingredient-checkbox w-5 h-5 text-emerald-600 rounded border-gray-300"
                    />
                    <span class="text-gray-700">
                      <span class="font-medium text-gray-900">${item.measure}</span> 
                       ${item.ingredient}
                    </span>
                  </div>
                  
  
      
`).join("");
const myRecipe = {
    "recipeName": `${meal.strMeal}`, 
    "ingredients": ingredients.map(item => `${item.measure} ${item.ingredient}`)
};
showSpinner1();
analyzeNutrition(myRecipe).then(result => {
    hideSpinner1();
    if(result) {
        console.log(result);
    }
    const details =document.getElementById("facts");
    details.innerHTML=`
      <h2
                  class="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2"
                >
                  <i class="fa-solid fa-chart-pie text-emerald-600"></i>
                  Nutrition Facts
                </h2>
                <div id="nutrition-facts-container">
                  <p class="text-sm text-gray-500 mb-4">Per serving</p>

                  <div
                    class="text-center py-4 mb-4 bg-linear-to-br from-emerald-50 to-teal-50 rounded-xl"
                  >
                    <p class="text-sm text-gray-600">Calories per serving</p>
                    <p class="text-4xl font-bold text-emerald-600">${result.data.perServing.calories}</p>
                    <p class="text-xs text-gray-500 mt-1">Total: ${result.data.totals.calories} cal</p>
                  </div>

                  <div class="space-y-4">
                    <div class="flex items-center justify-between">
                      <div class="flex items-center gap-2">
                        <div class="w-3 h-3 rounded-full bg-emerald-500"></div>
                        <span class="text-gray-700">Protein</span>
                      </div>
                      <span class="font-bold text-gray-900">${result.data.perServing.protein}g</span>
                    </div>
                    <div class="w-full bg-gray-100 rounded-full h-2">
                      <div
                        class="bg-emerald-500 h-2 rounded-full"
                        style="width:  ${Math.round((result.data.perServing.protein / result.data.totals.protein) * 100)}%"
                      ></div>
                    </div>

                    <div class="flex items-center justify-between">
                      <div class="flex items-center gap-2">
                        <div class="w-3 h-3 rounded-full bg-blue-500"></div>
                        <span class="text-gray-700">Carbs</span>
                      </div>
                      <span class="font-bold text-gray-900">${result.data.perServing.carbs}g</span>
                    </div>
                    <div class="w-full bg-gray-100 rounded-full h-2">
                      <div
                        class="bg-blue-500 h-2 rounded-full"
                        style="width:  ${Math.round((result.data.perServing.carbs / result.data.totals.carbs) * 100)}%"
                      ></div>
                    </div>

                    <div class="flex items-center justify-between">
                      <div class="flex items-center gap-2">
                        <div class="w-3 h-3 rounded-full bg-purple-500"></div>
                        <span class="text-gray-700">Fat</span>
                      </div>
                      <span class="font-bold text-gray-900">${result.data.perServing.fat}g</span>
                    </div>
                    <div class="w-full bg-gray-100 rounded-full h-2">
                      <div
                        class="bg-purple-500 h-2 rounded-full"
                        style="width: ${Math.round((result.data.perServing.fat / result.data.totals.fat) * 100)}%"
                      ></div>
                    </div>

                    <div class="flex items-center justify-between">
                      <div class="flex items-center gap-2">
                        <div class="w-3 h-3 rounded-full bg-orange-500"></div>
                        <span class="text-gray-700">Fiber</span>
                      </div>
                      <span class="font-bold text-gray-900">${result.data.perServing.fiber}g</span>
                    </div>
                    <div class="w-full bg-gray-100 rounded-full h-2">
                      <div
                        class="bg-orange-500 h-2 rounded-full"
                        style="width:${Math.round((result.data.perServing.fiber / result.data.totals.fiber) * 100)}%"
                      ></div>
                    </div>

                    <div class="flex items-center justify-between">
                      <div class="flex items-center gap-2">
                        <div class="w-3 h-3 rounded-full bg-pink-500"></div>
                        <span class="text-gray-700">Sugar</span>
                      </div>
                      <span class="font-bold text-gray-900">${result.data.perServing.sugar}g</span>
                    </div>
                    <div class="w-full bg-gray-100 rounded-full h-2">
                      <div
                        class="bg-pink-500 h-2 rounded-full"
                        style="width:  ${Math.round((result.data.perServing.sugar / result.data.totals.sugar) * 100)}%"
                      ></div>
                    </div>
                  </div>

                  <div class="mt-6 pt-6 border-t border-gray-100">
                    <h3 class="text-sm font-semibold text-gray-900 mb-3">
                      Vitamins & Minerals (% Daily Value)
                    </h3>
                    <div class="grid grid-cols-2 gap-3 text-sm">
                      <div class="flex justify-between">
                        <span class="text-gray-600">Vitamin A</span>
                        <span class="font-medium">15%</span>
                      </div>
                      <div class="flex justify-between">
                        <span class="text-gray-600">Vitamin C</span>
                        <span class="font-medium">25%</span>
                      </div>
                      <div class="flex justify-between">
                        <span class="text-gray-600">Calcium</span>
                        <span class="font-medium">4%</span>
                      </div>
                      <div class="flex justify-between">
                        <span class="text-gray-600">Iron</span>
                        <span class="font-medium">12%</span>
                      </div>
                    </div>
                  </div>
                </div>
    `
});
console.log(myRecipe);



const instructionsection = document.getElementById("instruction");
const steps = meal.strInstructions.split("\r\n");

const stepsHTML = steps.map((step, index) => `
    <div class="flex gap-4 p-4 rounded-xl hover:bg-gray-50 transition-colors">
      <div class="w-10 h-10 rounded-full bg-emerald-600 text-white flex items-center justify-center font-bold shrink-0">
        ${index + 1}
      </div>
      <p class="text-gray-700 leading-relaxed pt-2">
        ${step}
      </p>
    </div>
  `)
  .join(''); 

instructionsection.innerHTML = stepsHTML;

  
const backBtn = document.getElementById("back-to-meals-btn");
backBtn.addEventListener("click", () => {
  section1a.classList.remove("loading");
  section1b.classList.remove("loading");
  section1c.classList.remove("loading");
  mealDetailsSection.classList.add("loading")
  
});

  }

  

const overlay = document.getElementById("app-loading-overlay");

 function showLoading() {
  overlay.classList.remove("loading");  
}


 function hideLoading() {
  overlay.classList.add("loading");
}


export function showEmptyState() {
  const grid = document.getElementById("products-grid");
  grid.innerHTML = `
    <div class="flex flex-col items-center justify-center py-12 text-center col-span-full">
      <div class="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
        <i class="fa-solid fa-search text-gray-400 text-2xl"></i>
      </div>
      <p class="text-gray-500 text-lg">No products found</p>
      <p class="text-gray-400 text-sm mt-2">Try searching for something else</p>
    </div>
  `;
}




function showSpinner() {
  const grid = document.getElementById("products-grid");
  grid.innerHTML = `
    <div class="flex items-center justify-center py-12 ">
      <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-600"></div>
    </div>
  `;
}

function hideSpinner() {
  const grid = document.getElementById("products-grid");
  grid.innerHTML = "";
}



 function showSpinner1() {
   const details =document.getElementById("facts");
  details.innerHTML = `
    <div class="flex items-center justify-center py-12 ">
      <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-600"></div>
    </div>
  `;
}

 function hideSpinner1() {
  const details =document.getElementById("facts");
  details.innerHTML = "";
}




export async function searchproduct(name) {
  try {
    showSpinner();
    const products = await getProductByName(name); 
    hideSpinner();

    if (!products || products.length === 0) {
      showEmptyState();
      return;
    }

    const grid = document.getElementById("products-grid");
    grid.innerHTML = "";

    products.forEach(product => {
      
      const card = document.createElement("div");
      card.className = "product-card bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all cursor-pointer group";
      card.innerHTML = `
        <div class="relative h-40 bg-gray-100 flex items-center justify-center overflow-hidden">
          <img class="w-full h-full object-contain group-hover:scale-110 transition-transform duration-300" 
               src="${product.image}" alt="${product.name}" loading="lazy" />
          <div class="absolute top-2 left-2 bg-green-500 text-white text-xs font-bold px-2 py-1 rounded uppercase">
            Nutri-Score ${product.nutritionGrade?.toUpperCase() || ""}
          </div>
          <div class="absolute top-2 right-2 bg-lime-500 text-white text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center">
            ${product.novaGroup || ""}
          </div>
        </div>
        <div class="p-4">
          <p class="text-xs text-emerald-600 font-semibold mb-1 truncate">${product.brand || ""}</p>
          <h3 class="font-bold text-gray-900 mb-2 line-clamp-2 group-hover:text-emerald-600 transition-colors">${product.name || ""}</h3>
          <div class="flex items-center gap-3 text-xs text-gray-500 mb-3">
            <span><i class="fa-solid fa-fire mr-1"></i>${product.nutrients.calories || "0"}kcal/100g</span>
          </div>
          <div class="grid grid-cols-4 gap-1 text-center">
            <div class="bg-emerald-50 rounded p-1.5"><p class="text-xs font-bold text-emerald-700">${product.nutrients.protein || "0"}g</p></div>
            <div class="bg-blue-50 rounded p-1.5"><p class="text-xs font-bold text-blue-700">${product.nutrients.carbs || "0"}g</p></div>
            <div class="bg-purple-50 rounded p-1.5"><p class="text-xs font-bold text-purple-700">${product.nutrients.fat || "0"}g</p></div>
            <div class="bg-orange-50 rounded p-1.5"><p class="text-xs font-bold text-orange-700">${product.nutrients.sugar || "0"}g</p></div>
          </div>
        </div>
      `;

    
      card.addEventListener("click", () => {
        loggedItems.push({
          name: product.name,
          image: product.image,
          servings: product.brand,
          type: "Product",
          time: new Date().toLocaleTimeString(),
          calories: product.nutrients.calories,
          protein: product.nutrients.protein,
          carbs: product.nutrients.carbs,
          fat: product.nutrients.fat
        });

        saveLoggedItems();
        updateTotalItems();
        updateNutritionProgress();
         LoggedItem();

        Swal.fire({
          toast: true,
          position: "bottom-end",
          showConfirmButton: false,
          timer: 2000,
          title: `${product.name} logged successfully`,
          background: '#00BC7D',
          color: '#ffffff',
        });
      });

      grid.append(card);
    });

  } catch (error) {
    console.error(error);
    showEmptyState();
  }
}



export async function searchbar(barcode) {
    
  try {
     showSpinner(); 


    const product = await getProductByBarcode(barcode);


    
    hideSpinner();
    

     if (!product || product.length === 0) {
      showEmptyState(); 
      return;
    }

    const grid = document.getElementById("products-grid");
    grid.innerHTML = ""; 

    
    const cardHTML = `
      <div class="product-card bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all cursor-pointer group" data-barcode="${product.barcode}">
        <div class="relative h-40 bg-gray-100 flex items-center justify-center overflow-hidden">
          <img
            class="w-full h-full object-contain group-hover:scale-110 transition-transform duration-300"
            src="${product.image}"
            alt="${product.productName}"
            loading="lazy"
          />

          <div class="absolute top-2 left-2 bg-green-500 text-white text-xs font-bold px-2 py-1 rounded uppercase">
            Nutri-Score ${product.nutritionGrade?.toUpperCase() || ""}
          </div>

          <div class="absolute top-2 right-2 bg-lime-500 text-white text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center" title="NOVA ${product.nova || "-"}">
            ${product.novaGroup || ""}
          </div>
        </div>

        <div class="p-4">
          <p class="text-xs text-emerald-600 font-semibold mb-1 truncate">
            ${product.brand || ""}
          </p>
          <h3 class="font-bold text-gray-900 mb-2 line-clamp-2 group-hover:text-emerald-600 transition-colors">
            ${product.name || ""}
          </h3>

          <div class="flex items-center gap-3 text-xs text-gray-500 mb-3">
            <span><i class="fa-solid fa-weight-scale mr-1"></i>430 g</span>
            <span><i class="fa-solid fa-fire mr-1"></i>${product.nutrients.calories || ""}kcal/100g</span>
          </div>

          <div class="grid grid-cols-4 gap-1 text-center">
            <div class="bg-emerald-50 rounded p-1.5">
              <p class="text-xs font-bold text-emerald-700">${product.nutrients.protein || ""}g</p>
              <p class="text-[10px] text-gray-500">Protein</p>
            </div>
            <div class="bg-blue-50 rounded p-1.5">
              <p class="text-xs font-bold text-blue-700">${product.nutrients.carbs || ""}g</p>
              <p class="text-[10px] text-gray-500">Carbs</p>
            </div>
            <div class="bg-purple-50 rounded p-1.5">
              <p class="text-xs font-bold text-purple-700">${product.nutrients.fat || ""}g</p>
              <p class="text-[10px] text-gray-500">Fat</p>
            </div>
            <div class="bg-orange-50 rounded p-1.5">
              <p class="text-xs font-bold text-orange-700">${product.nutrients.sugar || ""}g</p>
              <p class="text-[10px] text-gray-500">Sugar</p>
            </div>
          </div>
        </div>
      </div>
    `;

    grid.innerHTML = cardHTML;

    
      grid.addEventListener("click", () => {
        loggedItems.push({
          name: product.name,
          image: product.image,
          servings: product.brand,
          type: "Product",
          time: new Date().toLocaleTimeString(),
          calories: product.nutrients.calories,
          protein: product.nutrients.protein,
          carbs: product.nutrients.carbs,
          fat: product.nutrients.fat
        });

        saveLoggedItems();
        updateTotalItems();
        updateNutritionProgress();
         LoggedItem();

        Swal.fire({
          toast: true,
          position: "bottom-end",
          showConfirmButton: false,
          timer: 2000,
          title: `${product.name} logged successfully`,
          background: '#00BC7D',
          color: '#ffffff',
        });
      });


   

  } catch  {
    console.log("error");
     showEmptyState();
  }
};
    




let loggedItems = []; 

const STORAGE_KEY = "loggedMeals";

function saveLoggedItems() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(loggedItems));
}
 export function loadLoggedItems() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved) {
    loggedItems = JSON.parse(saved);
    LoggedItem();
  }
}

export function LoggedItem() {
    const container = document.getElementById('logged-items-list');
    
    if (loggedItems.length === 0) {
        
        container.innerHTML = `
            <div class="text-center py-8 text-gray-500">
                  <i
                    class="fa-solid fa-utensils text-4xl mb-3 text-gray-300"
                  ></i>
                  <p class="font-medium">No meals logged today</p>
                  <p class="text-sm">
                    Add meals from the Meals page or scan products
                  </p>
                </div>
                 <div class="flex justify-center gap-3">
            <button id="btn-goto-meals"  class="bg-emerald-500 hover:bg-emerald-600 text-white px-6 py-2 rounded-lg font-bold text-sm flex items-center gap-2">
              <i class="fa-solid fa-plus"></i> Browse Recipes
            </button>
            <button id="btn-goto-products" class="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-bold text-sm flex items-center gap-2">
              <i class="fa-solid fa-barcode"></i> Scan Product
            </button>
          </div>`;
            

    } else {

      container.innerHTML = `
    <div class="flex justify-between items-center mb-6">
        <h3 class="font-bold text-gray-900 text-lg">Logged Items (${loggedItems.length})</h3>
        <button id="trash" class="text-red-500 text-sm font-bold flex items-center gap-1 hover:text-red-700 transition-colors">
            <i class="fa-solid fa-trash"></i> Clear All
        </button>
    </div>

    <div class="space-y-3">
      ${loggedItems.map((item, index) => `
        <div class="bg-white rounded-2xl border border-gray-100 p-4 shadow-sm hover:shadow-md transition-shadow">
          <div class="flex items-center justify-between">
            
            <div class="flex items-center gap-4">
              <img src="${item.image}" class="w-16 h-16 rounded-2xl object-cover shadow-sm" alt="${item.name}">
              <div>
                <h4 class="font-bold text-gray-900 text-lg">${item.name}</h4>
                <div class="flex items-center gap-2 text-sm text-gray-500">
                  <span>${item.servings } serving</span>
                  <span class="text-gray-300">•</span>
                  <span class="text-emerald-600 font-medium">${item.type}</span>
                </div>
                <p class="text-xs text-gray-400 mt-1 uppercase tracking-wider">${item.time}</p>
              </div>
            </div>

            <div class="flex items-center gap-6">
              <div class="text-center">
                <p class="text-2xl font-black text-emerald-600 leading-none">${item.calories}</p>
                <p class="text-[10px] text-gray-400 uppercase font-bold mt-1">kcal</p>
              </div>

              <div class="flex gap-2">
                <div class="px-3 py-1.5 bg-blue-50 rounded-lg text-center min-w-[50px]">
                  <p class="text-gray-400 font-bold text-sm">${item.protein}g P</p>
                 
                </div>
                <div class="px-3 py-1.5 bg-orange-50 rounded-lg text-center min-w-[50px]">
                  <p class="text-gray-400 font-bold text-sm">${item.carbs}g C</p>
                  
                </div>
                <div class="px-3 py-1.5 bg-purple-50 rounded-lg text-center min-w-[50px]">
                  <p class="text-gray-400 font-bold text-sm">${item.fat}g F</p>
                  
                </div>
              </div>

              <button class="remove-item-btn p-2 text-gray-500 hover:text-red-500 transition-colors" data-index="${index}">
                <i class="fa-solid fa-trash-can text-lg"></i>
              </button>
            </div>

          </div>
        </div>
      `).join("")}
    </div>
`;
      }
    }
      document
  .getElementById("logged-items-list")
  .addEventListener("click", (e) => {
    const btn = e.target.closest(".remove-item-btn");
    if (!btn) return;

    const index = Number(btn.getAttribute("data-index"));

    loggedItems.splice(index, 1);

    const Toast = Swal.mixin({
  toast: true,
  position: "bottom-end",
  showConfirmButton: false,
  timer: 2000,
 
 
});
Toast.fire({
                title: 'Item removed from log',
                background: '#3b82f6', 
                color: '#ffffff',
            });
    saveLoggedItems();
    updateTotalItems();
    updateNutritionProgress()
    LoggedItem();
  });

  
document.getElementById("logged-items-list").addEventListener("click", (e) => {
  if (e.target.closest("#trash")) {
    loggedItems = [];
    saveLoggedItems();
    updateTotalItems();
    updateNutritionProgress()
    LoggedItem( );
  }
});

    
export function updateTotalItems() {
  const totalItems = document.getElementById("totalItems");
  totalItems.textContent = `${loggedItems.length} items`;
}


 export function updateNutritionProgress() {

  const goals = {
    calories: 2000,
    protein: 50,
    carbs: 250,
    fat: 65
  };

let totals = {
  calories: 0,
  protein: 0,
  carbs: 0,
  fat: 0
};

loggedItems.forEach(item => {
  totals.calories += item.calories || 0;
  totals.protein  += item.protein  || 0;
  totals.carbs += item.carbs  || 0;
  totals.fat += item.fat || 0;
});


 
  const caloriesPercent = Math.min(Math.round((totals.calories / goals.calories) * 100), 100);
  const proteinPercent = Math.min(Math.round((totals.protein / goals.protein) * 100), 100);
  const carbsPercent = Math.min(Math.round((totals.carbs / goals.carbs) * 100), 100);
  const fatPercent = Math.min(Math.round((totals.fat / goals.fat) * 100), 100);

 
  document.getElementById("calories-bar").style.width = `${caloriesPercent}%`;
  document.getElementById("calories-percent").textContent = `${caloriesPercent}%`;
  document.getElementById("calories-value").textContent = `${totals.calories} kcal`;

  document.getElementById("protein-bar").style.width = `${proteinPercent}%`;
  document.getElementById("protein-percent").textContent = `${proteinPercent}%`;
  document.getElementById("protein-value").textContent = `${totals.protein} g`;

  document.getElementById("carbs-bar").style.width = `${carbsPercent}%`;
  document.getElementById("carbs-percent").textContent = `${carbsPercent}%`;
  document.getElementById("carbs-value").textContent = `${totals.carbs} g`;

  document.getElementById("fat-bar").style.width = `${fatPercent}%`;
  document.getElementById("fat-percent").textContent = `${fatPercent}%`;
  document.getElementById("fat-value").textContent = `${totals.fat} g`;
}
