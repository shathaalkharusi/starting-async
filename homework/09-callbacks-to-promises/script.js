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


function loadUser() {
  return new Promise((resolve) => {
    setTimeout(() => resolve({ id: 1, name: "Aisha" }), 200);
  });
}

function loadOrders(user) {
  return new Promise((resolve) => {
    setTimeout(() => resolve(["Keyboard", "Mouse"]), 200);
  });
}

loadUser()
  .then((user) => {
    console.log(`User: ${user.name}`);
    return loadOrders(user);
  })
  .then((orders) => {
    console.log("Orders: " + orders.join(", "));
  });

