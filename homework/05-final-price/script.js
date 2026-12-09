// Task 5: finalPrice (Medium)
// Change a price step by step.
//
// - getPrice() returns a promise with the number 100.
// - Use a chain of then: take 10% off (multiply by 0.9), then add 15 for delivery.
// - In the last then log "Total: " and the number.
//
// Expected result:
// Total: 105

function getPrice() {
  return new Promise((resolve) => {
    setTimeout(() => resolve(100), 300);
  });
}

// your code
