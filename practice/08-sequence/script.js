// Task 8: sequence (Medium)
// Run steps one after another with promises.
//
// - delay(ms) returns a promise. You do not need to change it.
// - Log "A" at once.
// - Wait 200 ms, then log "B". Wait another 200 ms, then log "C".
// - Use a flat chain of then. Return delay(200) from a then to wait.
//
// Expected result:
// A
// B
// C

function delay(ms) {
  return new Promise((resolve) => {
    setTimeout(resolve, ms);
  });
}

// your code
console.log("A");

delay(200)
.then(()=>{
  console.log("B");
  return delay(200);
})
.then(()=>{
  console.log("C");
  
});

