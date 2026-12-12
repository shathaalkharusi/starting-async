// Task 1: orderMessage (Easy)
// Log a message after a delay and see the order.
//
// - Log "Order placed".
// - Use setTimeout to log "Order shipped" after 300 milliseconds.
// - Log "Thank you" right after the timer line.
//
// Expected result:
// Order placed
// Thank you
// Order shipped

// your code
console.log("Order placed");
setTimeout(()=> console.log("Order shipped"), 300);
console.log("Thank you");

