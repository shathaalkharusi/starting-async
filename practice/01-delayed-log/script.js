// Task 1: delayedLog (Easy)
// Log a message after a delay and see the order.
//
// - Log "Start".
// - Use setTimeout to log "Timer done" after 200 milliseconds.
// - Log "End" right after the timer line.
//
// Expected result:
// Start
// End
// Timer done

// your code
console.log("Start");
setTimeout(()=> console.log("Timer done"), 200);
console.log("End");
