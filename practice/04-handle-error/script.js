// Task 4: handleError (Medium)
// Handle success, failure and the end of a request.
//
// - loadData(shouldFail) returns a promise. When shouldFail is true it is rejected.
// - Call loadData(shouldFail). On success log the value. On failure log "Error: " and the message. In both cases log "Finished" at the end.
// - Change shouldFail to false and check the other result.
//
// Expected result (shouldFail is true):
// Error: Server error
// Finished
//
// Expected result (shouldFail is false):
// Data loaded
// Finished

function loadData(shouldFail) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (shouldFail) {
        reject(new Error("Server error"));
      } else {
        resolve("Data loaded");
      }
    }, 300);
  });
}

const shouldFail = true;

// your code
loadData(shouldFail)
.then((data)=>{
  console.log(data);
})
.catch((error) =>{
  console.log("Error: " + error.message);
  
})
.finally(() =>{
  console.log ("Finished");
});