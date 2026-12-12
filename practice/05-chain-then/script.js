// Task 5: chainThen (Medium)
// Change a value step by step.
//
// - getNumber() returns a promise with the number 5.
// - Use a chain of then: multiply the number by 2, then add 1.
// - In the last then log "Result: " and the number.
//
// Expected result:
// Result: 11

function getNumber() {
  return new Promise((resolve) => {
    setTimeout(() => resolve(5), 300);
  });
}

// your code
getNumber()
.then((number)=> number *2)
.then((number) => number + 1)
.then((number)=>{
  console.log("Result: " + number);
});
  
