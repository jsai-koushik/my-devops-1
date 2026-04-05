// Select the button and heading by their IDs
const button = document.getElementById("btn");
const heading = document.getElementById("welcome");

// Add a click event listener
button.addEventListener("click", function() {
    heading.innerHTML = "Hello, JavaScript!"; // Changes the text
    alert("You clicked the button! 🎉");       // Shows an alert box
});
