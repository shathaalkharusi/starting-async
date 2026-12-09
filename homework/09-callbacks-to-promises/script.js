// Task 9: callbacksToPromises (Hard)
// Rewrite callback code with promises.
//
// - The code below works, but it uses callbacks inside callbacks.
// - Change loadUser and loadOrders: they take no callback and return a new Promise instead.
// - Replace the nested calls with a flat chain of then. Return loadOrders(user) from the first then.
// - Keep the same output.
//
// Expected result:
// User: Aisha
// Orders: Keyboard, Mouse

function loadUser(callback) {
  setTimeout(() => callback({ id: 1, name: "Aisha" }), 200);
}

function loadOrders(user, callback) {
  setTimeout(() => callback(["Keyboard", "Mouse"]), 200);
}

loadUser((user) => {
  console.log("User: " + user.name);

  loadOrders(user, (orders) => {
    console.log("Orders: " + orders.join(", "));
  });
});
