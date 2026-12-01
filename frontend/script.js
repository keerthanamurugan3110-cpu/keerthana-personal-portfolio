
// Vercel backend URL
const API_BASE_URL = "https://keerthana-personal-portfolio-nine.vercel.app";

// Contact form submission
const contactForm = document.getElementById("contactForm");

if (contactForm) {
    contactForm.addEventListener("submit", async function(event) {
        event.preventDefault();

        const contactData = {
            name: document.getElementById("name").value,
            email: document.getElementById("email").value,
            message: document.getElementById("message").value
        };

        try {
            const response = await fetch(`${API_BASE_URL}/api/contact`, {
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
}

// Load projects from TiDB Cloud
async function loadProjects() {
    const projectList = document.getElementById("project-list");

    if (!projectList) return;

    try {
        const response = await fetch(`${API_BASE_URL}/api/projects`);
        const data = await response.json();

        if (!response.ok || !data.success) {
            throw new Error("Unable to fetch projects");
        }

        projectList.innerHTML = "";

        data.projects.forEach(project => {
            const card = document.createElement("div");
            card.className = "project-card";

            const title = document.createElement("h3");
            title.textContent = project.title;

            const description = document.createElement("p");
            description.textContent = project.description;

            card.appendChild(title);
            card.appendChild(description);

            projectList.appendChild(card);
        });

    } catch (error) {
        console.error("Project loading error:", error);
        projectList.textContent = "Unable to load projects.";
    }
}

loadProjects();
