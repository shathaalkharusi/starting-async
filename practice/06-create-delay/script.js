// Task 6: createDelay (Medium)
// Write your own function that returns a promise.
//
// - Write delay(ms). It returns a new Promise that is fulfilled after ms milliseconds.
// - Log "Wait".
// - Call delay(300) and log "Done" in then.
//
// Expected result:
// Wait
// Done

// your code
function delay(ms) {
    return new Promise((resolve) => {
    setTimeout(()=>{
     resolve();
    },ms);
    });
}
console.log("Wait");
delay(300).then(()=> {
    console.log("Done")
});