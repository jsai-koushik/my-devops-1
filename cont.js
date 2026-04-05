// JavaScript Logic
document.getElementById('contactForm').addEventListener('submit', function(event) {
    event.preventDefault(); // Prevents the page from refreshing

    // Get input values
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const message = document.getElementById('message').value;

    // Simple display logic (in a real app, you would send this to a server)
    const response = document.getElementById('responseMessage');
    response.style.color = "green";
    response.innerText = `Thank you, ${name}! Your message has been sent.`;

    // Clear the form
    this.reset();
});
