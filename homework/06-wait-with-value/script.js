// Task 6: waitWithValue (Medium)
// Write your own function that returns a promise with a value.
//
// - Write wait(ms, value). It returns a new Promise that is fulfilled with value after ms milliseconds.
// - Log "Waiting...".
// - Call wait(300, "Hello") and log the value in then.
//
// Expected result:
// Waiting...
// Hello

// your code

function wait(ms, value) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(value);
    }, ms);
  });
}

console.log("Waiting...");

wait(300, "Hello")
  .then((value) => {
    console.log(value);
  });
