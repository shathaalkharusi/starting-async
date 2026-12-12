// Task 2: countdown (Easy)
// Count down with timers, one step after another.
//
// - Log "3" at once.
// - After 100 ms log "2".
// - After another 100 ms log "1".
// - After another 100 ms log "Go!".
// - Put every next timer inside the callback of the previous one.
//
// Expected result:
// 3
// 2
// 1
// Go!

// your code
console.log("3");

setTimeout(() => {
    console.log("2");

    setTimeout(() => {
        console.log("1");

        setTimeout(() => {
            console.log("Go!");
        }, 100);

    }, 100);

}, 100);


