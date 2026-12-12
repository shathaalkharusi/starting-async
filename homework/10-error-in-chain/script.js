// Task 10: errorInChain (Hard)
// One catch handles an error from any step of the chain.
//
// - getUser() and getOrders(user) return promises. You do not need to change them.
// - getOrders is rejected: the orders cannot be found.
// - Make one chain: log "User: " and the name, then return getOrders(user).
// - In the next then log "Orders: " and the orders. This line must not run.
// - Add one catch at the end that logs "Error: " and the message, and a finally that logs "Done".
//
// Expected result:
// User: Aisha
// Error: Orders not found
// Done

function getUser() {
  return new Promise((resolve) => {
    setTimeout(() => resolve({ id: 1, name: "Aisha" }), 200);
  });
}

function getOrders(user) {
  return new Promise((resolve, reject) => {
    setTimeout(() => reject(new Error("Orders not found")), 200);
  });
}

// your code

getUser()
  .then((user) => {
    console.log(`User: ${user.name}`);
    return getOrders(user);
  })
  .then((orders) => {
    console.log("Orders: " + orders);
  })
  .catch((error) => {
    console.log("Error: " + error.message);
  })
  .finally(() => {
    console.log("Done");
  });