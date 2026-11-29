
const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", async function(event) {
    event.preventDefault();

    const contactData = {
        name: document.getElementById("name").value,
        email: document.getElementById("email").value,
        message: document.getElementById("message").value
    };

    try {
        const response = await fetch("http://localhost:5000/api/contact", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(contactData)
        });

        const result = await response.json();

        document.getElementById("response").textContent = result.message;

        if (response.ok) {
            contactForm.reset();
        }

    } catch (error) {
        document.getElementById("response").textContent =
            "Unable to send message. Please try again.";
    }
});
