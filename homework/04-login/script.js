// Task 4: login (Medium)
// Handle success, failure and the end of a request.
//
// - login(password) returns a promise. It is rejected when the password is wrong.
// - Call login(password). On success log the value. On failure log "Error: " and the message. In both cases log "Request finished" at the end.
// - Change password to "secret" and check the other result.
//
// Expected result (password is "wrong"):
// Error: Wrong password
// Request finished
//
// Expected result (password is "secret"):
// Welcome back!
// Request finished

function login(password) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (password === "secret") {
        resolve("Welcome back!");
      } else {
        reject(new Error("Wrong password"));
      }
    }, 300);
  });
}

const password = "wrong";

// your code

login(password)
  .then((value) => {
    console.log(value);
  })
  .catch((error) => {
    console.log(`Error: ${error.message}`);
  })
  .finally(() => {
    console.log("Request finished");
  });
