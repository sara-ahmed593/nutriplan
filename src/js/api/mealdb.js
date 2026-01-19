
const BASE_URL = "https://www.themealdb.com/api/json/v1/1";

// Get all categories 
export async function getCategories() {
  try {
    const res = await fetch(`${BASE_URL}/categories.php`);
    const data = await res.json();
    console.log(data.categories)
    return data.categories;
  } catch {
    console.log("Error categories");
  }
}

// Search meals by name 
export async function searchMeals(query) {
  try {
    const res = await fetch(`${BASE_URL}/search.php?s=${query}`);
    const data = await res.json();
    console.log(data.meals);
    return data.meals;
  } catch  {
    console.log("Error searching meals");
  }
}



// Get meal details by ID 
export async function getMealById(id) {
  try {
    const res = await fetch(`${BASE_URL}/lookup.php?i=${id}`);
    const data = await res.json();
    console.log( data.meals[0]);
    return data.meals[0];
  } catch  {
    console.log("Error meal by ID");
  }
}




// Get meal Area 
export async function MealAreas() {
  try {
    const res = await fetch("https://nutriplan-api.vercel.app/api/meals/areas");
    const data = await res.json();
    console.log( data.results);
    return data.results ;
  } catch  {
    console.log("Error meal areas");
  }
}


// Search meals by area 
export async function searcharea(query) {
  try {
    const res = await fetch(`${BASE_URL}/filter.php?a=${query}`);
    const data = await res.json();
    console.log(data.meals);
    return data.meals;
  } catch  {
    console.log("Error searching area");
  }
}


// Search product by name 

export async function getProductByName(name) {
  try {
    const response = await fetch(`https://nutriplan-api.vercel.app/api/products/search?q=${name}&page=1&limit=24`);

    const product = await response.json();
    console.log( product.results);
    return product.results;
  } catch  {
    console.error("Error  product by name");
  }
}

// Search product by barcode 
export async function getProductByBarcode(barcode) {
  try {
    const response = await fetch(`https://nutriplan-api.vercel.app/api/products/barcode/${barcode}`);

    const product = await response.json();
    console.log( product.result);
    return product.result;
  } catch  {
    console.error("Error fetching product by barcode");
  }
}


// Search product by category 
export async function getProductsByCategory(category) {
  const res = await fetch(`https://nutriplan-api.vercel.app/api/products/category/${category}`);
  const data = await res.json();
  console.log(data);
  
  return data.result; 
}

// get nutrition of recepie
export async function analyzeNutrition(recipeData) {
  try {
    const res = await fetch(`https://nutriplan-api.vercel.app/api/nutrition/analyze`, {
      method: 'POST', 
      headers: {
  'Content-Type': 'application/json',
  'x-api-key': `wh1fcEU0lDTHPAbTuGtSAgRIVMqsdUrqeHqOcU3S`
},
      body: JSON.stringify(recipeData) 
    });
    const data = await res.json();
    console.log(data);
    
    return data; 
  } catch  {
    console.log( "error");
    
  }
}

