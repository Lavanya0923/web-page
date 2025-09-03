// Meal Tracking
const mealForm = document.getElementById('mealForm');
const mealList = document.getElementById('mealList');
let meals = getData('meals');


function renderMeals() {
mealList.innerHTML = '';
meals.forEach(m => {
mealList.innerHTML += `<li>${m.name} - ${m.calories} cal</li>`;
});
updateChart();
}


mealForm.addEventListener('submit', e => {
e.preventDefault();
const name = document.getElementById('mealName').value;
const calories = document.getElementById('calories').value;
meals.push({name, calories: Number(calories)});
saveData('meals', meals);
renderMeals();
mealForm.reset();
});


// Goals
const goalForm = document.getElementById('goalForm');
const goalList = document.getElementById('goalList');
let goals = getData('goals');


function renderGoals() {
goalList.innerHTML = '';
goals.forEach(g => {
goalList.innerHTML += `<li>🎯 ${g.name}</li>`;
});
}


goalForm.addEventListener('submit', e => {
e.preventDefault();
const name = document.getElementById('goalName').value;
goals.push({name});
saveData('goals', goals);
renderGoals();
goalForm.reset();
});


// Chart.js
const ctx = document.getElementById('progressChart');
let chart;


function updateChart() {
const totalExercise = exercises.reduce((a,b)=>a+b.duration,0);
const totalCalories = meals.reduce((a,b)=>a+b.calories,0);


if(chart) chart.destroy();
chart = new Chart(ctx, {
type: 'bar',
data: {
labels: ['Exercise (min)', 'Calories Consumed'],
datasets: [{
label: 'Progress',
data: [totalExercise, totalCalories],
backgroundColor: ['#3b82f6','#f87171']
}]
}
});
}


// Initial render
renderExercises();
renderMeals();
renderGoals();
updateChart();
