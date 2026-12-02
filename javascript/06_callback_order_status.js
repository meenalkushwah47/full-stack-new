/*
TASK 6: Order Status
Topics: callback functions
Pass a callback to display an order's status.
*/

function processOrder(orderId, callback) {
  const message = `Order ${orderId} has been packed.`;
  callback(message);
}

function showNotification(message) {
  console.log("Notification:", message);
}

processOrder("ORD-104", showNotification);
