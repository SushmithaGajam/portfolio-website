const projectList = document.getElementById("project-list");

async function fetchProjects() {

    try {

        const response = await fetch("http://localhost:5000/api/projects");

        const projects = await response.json();

        console.log(projects);

        projects.forEach(project => {

            const div = document.createElement("div");

            div.classList.add("project-card");

            div.innerHTML = `
                <h3>${project.title}</h3>
                <p>${project.description}</p>

                <a href="${project.github}" target="_blank">
                    GitHub
                </a>

                <br><br>

                <a href="${project.liveDemo}" target="_blank">
                    Live Demo
                </a>
            `;

            projectList.appendChild(div);

        });

    } catch(error) {

        console.log(error);

    }

}

fetchProjects();