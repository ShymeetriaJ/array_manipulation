
//Task 1: Array Manipulation Basics

//Create an empty array called shoppingList.

const shoppingList = {};
console.log(shoppingList);

//Write a function called addItem that takes an item as a 
// parameter and adds it to the shoppingList array.

const addItem = [];
addItem.push('apple');
console.log(addItem);

addItem.push('pear');
console.log(addItem);

//Write a function called removeLastItem that removes the last 
// item from the shoppingList array.

const removeLastItem = [];
addItem.pop();
console.log(addItem);


//Write a function called displayList that logs all items in the 
// shoppingList array to the console.

const displayList = [];
 console.log(shoppingList);

//Task 2 Filter and Search an Array

    function filterItems(arr) {
        return listItems((el) => el.toLowerCase());
    }
console.log(filterItems(shoppingList, "A"));

//Task 3 Render the List in the Browser

// Create an HTML page with an input field, an “Add Item” button,
// and an unordered list to display the items.

addItemButton.addEventListener("click", function () {
  let item = addItem.value;
});

// Write a JavaScript function that adds items to the array 
// and updates the displayed list dynamically when the button is clicked.

 cart.push(shoppingList); 
  renderCart();
  addItem.value = ""; 

// Write another function that removes the last item and updates 
// the displayed list when a “Remove Last Item” button is clicked.

removeItemButton.addEventListener("click", function () {
  cart.pop(); 
  renderCart();
});


