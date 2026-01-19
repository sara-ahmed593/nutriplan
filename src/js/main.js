/**
 * NutriPlan - Main Entry Point
 * 
 * This is the main entry point for the application.
 * Import your modules and initialize the app here.
 */



import { getProductsByCategory } from "./api/mealdb.js";
import { renderCategories, displayMealAreas, loadArea, loadCategories ,loadDetails,loadRecipes, searchbar, searchproduct, showEmptyState, LoggedItem, loadLoggedItems, updateTotalItems, updateNutritionProgress   } from "./ui/components.js";



export let section1a;
export let section1b;
export let section1c;


const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('.sectionmain');

 section1a = document.getElementById('search-filters-section');
  section1b = document.getElementById('meal-categories-section');
  section1c = document.getElementById('all-recipes-section');



navLinks.forEach(link => {
  link.addEventListener('click', function (e) {
    e.preventDefault();

    const id = link.getAttribute('data-target');
    const targetSection = document.getElementById(id);
    if (!targetSection) return;

    sections.forEach(sec => {
  sec.classList.add('loading');
  
});
navLinks.forEach(l => {
      l.classList.remove('bg-emerald-50', 'text-emerald-700');
      l.classList.add('text-gray-600'); 
    });

    
    link.classList.add('bg-emerald-50', 'text-emerald-700');
    link.classList.remove('text-gray-600');
    
    targetSection.classList.remove('loading'); 
      if (id === "search-filters-section") {

        section1b.classList.remove('loading');
        section1c.classList.remove('loading');
      }
      
      location.hash = id;
  });
});




document.getElementById('btn-goto-meals').addEventListener('click', function() {
 const link = document.querySelector(`.nav-link[data-target="search-filters-section"`)
   if (link) link.click(); 
});

document.getElementById('btn-goto-products').addEventListener('click', function() {
    const link = document.querySelector('.nav-link[data-target="products-section"]');
    if (link) link.click(); 
});

const defaultLink = document.querySelector('.nav-link[data-target="search-filters-section"]');
if (defaultLink) {
  defaultLink.click(); 
}

loadCategories();
loadRecipes("");
displayMealAreas();
showEmptyState();
renderCategories();



// display recipies by category
document.getElementById("categories-grid").addEventListener("click", (e) => {
    const card = e.target.closest(".category-card");
    if (!card) return;

    const categoryName = card.getAttribute("data-category");
    loadRecipes(categoryName);
  });

// display recipies by area
   document.getElementById("areas-cards").addEventListener("click", async (e) => {
   
    const btn = e.target.closest("button");
    if (!btn) return;
const namearea = btn.getAttribute("data-area");
    console.log(namearea); 
loadArea(namearea)  

  });



// display recipies by id
document.getElementById("recipes-grid").addEventListener("click", async (e) => {
  const card = e.target.closest(".recipe-card");
  if (!card) return;

const mealId = card.getAttribute("data-meal-id"); 

  loadDetails(mealId)
   
  

});

   // display recipies shape
const gridBtn = document.getElementById("grid-view-btn");
const listBtn = document.getElementById("list-view-btn");
const recipesGrid = document.getElementById("recipes-grid"); 


gridBtn.addEventListener("click", () => {
    recipesGrid.classList.remove("grid-cols-2");
  recipesGrid.classList.add("grid-cols-4");

  gridBtn.classList.add("bg-white", "shadow-sm");
  listBtn.classList.remove("bg-white", "shadow-sm");
});


listBtn.addEventListener("click", () => {
  recipesGrid.classList.remove("grid-cols-4");
  recipesGrid.classList.add("grid-cols-2");

  listBtn.classList.add("bg-white", "shadow-sm");
  gridBtn.classList.remove("bg-white", "shadow-sm");
});

// display recipies by search
const searchInput = document.getElementById("search-input");


searchInput.addEventListener("input",async (e) => {
  
 await loadRecipes(e.target.value) 
  
});

// display product by barcode

document.getElementById("lookup-barcode-btn").addEventListener("click", async () => {
  const barcode = document.getElementById("barcode-input").value.trim();
 searchbar(barcode);
});




// display product by search

document.getElementById("search-product-btn").addEventListener("click", async () => {
  const name = document.getElementById("product-search-input").value.trim();
searchproduct(name);
});


// display product by category
 document.querySelectorAll(".product-category-btn").forEach(btn => {
    btn.addEventListener("click", (e) => {
        const categoryPro =e.target.getAttribute("data-category");
    console.log(categoryPro);
    getProductsByCategory(categoryPro);
    searchproduct(categoryPro)
    
    
    });
});

// formate date
function getTodayDateStringAlt() {
  const today = new Date();
  const weekdays = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

  const dayName = weekdays[today.getDay()];
  const monthName = months[today.getMonth()];
  const dayNumber = today.getDate();

  return `${dayName}, ${monthName} ${dayNumber}`;
}


document.getElementById("foodlog-date").textContent = getTodayDateStringAlt();


loadLoggedItems();
updateTotalItems();
updateNutritionProgress();

























