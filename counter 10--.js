// Declare the counter
let count = 10;

// Load the counter when the page opens
loadCount();

// Function to display the counter
// innerHTML is used to get or change the HTML context inside an element
function updateCount() {
  document.getElementById("count").innerHTML = count;
}

// // Function to increase the counter
// function increaseCount() {
//   count++;
//   updateCount();
// }

// Function to decrease the counter
function decreaseCount() {
  count--;
  updateCount();
}

// Function to reset the counter
function resetCount() {
  count = 10;
  updateCount();
}

// Function to save the counter
function saveCount() {
  localStorage.setItem("count", count);
}

// Function to load the counter
function loadCount() {
  let saved = localStorage.getItem("count");
  if (saved !== null) {
    count = Number(saved);
  }
  updateCount();
}

console.log("count is:", count);
