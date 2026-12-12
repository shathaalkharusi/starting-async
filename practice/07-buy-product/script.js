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
function buyProduct(product){
    return new Promise((resolve, reject)=> {
        setTimeout(()=> {
            if(product.inStock){
                resolve(`Bought ${product.name}`);
            }else{
                reject(new Error(`${product.name } is out of stock`));
            }
        }, 100);
    })
}
buyProduct(keyboard)
.then(value => console.log(value))
.catch(error => console.log("Error: " + error.message));

buyProduct(mouse)
.then(value => console.log(value))
.catch(error => console.log("Error: " + error.message));
