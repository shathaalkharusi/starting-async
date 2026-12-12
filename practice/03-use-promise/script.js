// Task 3: usePromise (Easy)
// Show the user when the promise is fulfilled.
//
// - loadUser() returns a promise. You do not need to change it.
// - Log "Loading...".
// - When the user arrives, log "User: " and the name. Use then.
//
// Expected result:
// Loading...
// User: Aisha

function loadUser() {
  return new Promise((resolve) => {
    setTimeout(() => resolve({ id: 1, name: "Aisha" }), 300);
  });
}

// your code
console.log("Loading...");

loadUser()
  .then((user) => {
    console.log("User: " + user.name);
  });

