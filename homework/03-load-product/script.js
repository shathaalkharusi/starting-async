// Task 3: loadProduct (Easy)
// Show the product when the promise is fulfilled.
//
// - loadProduct() returns a promise. You do not need to change it.
// - Log "Loading product...".
// - When the product arrives, log its name, " costs " and its price. Use then.
//
// Expected result:
// Loading product...
// Laptop costs 1200

function loadProduct() {
  return new Promise((resolve) => {
    setTimeout(() => resolve({ id: 7, name: "Laptop", price: 1200 }), 300);
  });
}

// your code

console.log("Loading product...");

loadProduct()
.then((product) => {
  console.log(`${product.name} costs ${product.price}`)
});

