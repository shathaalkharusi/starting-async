// Task 8: trafficLight (Medium)
// Run steps one after another with promises.
//
// - delay(ms) returns a promise. You do not need to change it.
// - Log "Red" at once.
// - Wait 300 ms, then log "Yellow". Wait another 300 ms, then log "Green".
// - Use a flat chain of then. Return delay(300) from a then to wait.
//
// Expected result:
// Red
// Yellow
// Green

function delay(ms) {
  return new Promise((resolve) => {
    setTimeout(resolve, ms);
  });
}

// your code

console.log("Red");

delay(300)
  .then(() => {
    console.log("Yellow");
    return delay(300);
  })
  .then(() => {
    console.log("Green");
  });
