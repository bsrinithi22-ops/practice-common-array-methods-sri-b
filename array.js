// Task 1
let drinks = ["Latte", "Tea", "Espresso"];
let pastries = ["Croissant", "Muffin", "Bagel"];

// Task 2
console.log("Number of drinks:", drinks.length);
console.log("Number of pastries:", pastries.length);

// Task 3
console.log("First drink:", drinks[0]);
console.log("Last pastry:", pastries[pastries.length - 1]);
console.log("Second drink:", drinks[1]);
console.log("First pastry:", pastries[0]);
console.log("Third drink:", drinks[2]);
console.log("Second pastry:", pastries[1]);

// Task 4
let drinkIndex = 1;
let pastryIndex = 2;
console.log("Selected drink:", drinks[drinkIndex]);
console.log("Selected pastry:", pastries[pastryIndex]);

// Task 5
for (let i = 0; i < drinks.length; i++) {
    console.log("Drink:", drinks[i]);
}

// Task 6
drinks.push("Flat White");
console.log("Updated number of drinks:", drinks.length);

let newDrinkIndex = drinks.length - 1;
console.log("Newly added drink:", drinks[newDrinkIndex]);
