// Task 2: steps (Easy)
// Run steps one after another with timers.
//
// - Log "Step 1" at once.
// - After 100 ms log "Step 2".
// - After another 100 ms log "Step 3".
// - After another 100 ms log "Done".
// - Put every next timer inside the callback of the previous one.
//
// Expected result:
// Step 1
// Step 2
// Step 3
// Done

// your code
// your code
console.log("Step 1");

setTimeout(() => {
    console.log("Step 2");

    setTimeout(() => {
        console.log("Step 3");

        setTimeout(() => {
            console.log("Done");
        }, 100);

    }, 100);

}, 100);


    

