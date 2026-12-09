// Task 7: buyProduct (Medium)
// Write a function that can fulfill or reject a promise.
//
// - Write buyProduct(product). It returns a new Promise.
// - After 100 ms: if product.inStock is true, fulfill with "Bought " and the name. Otherwise reject with new Error(name + " is out of stock").
// - Call it for both products. Log the value in then and "Error: " and the message in catch.
//
// Expected result:
// Bought Keyboard
// Error: Mouse is out of stock

const keyboard = { name: "Keyboard", inStock: true };
const mouse = { name: "Mouse", inStock: false };

// your code
