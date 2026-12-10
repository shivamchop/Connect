
/* =====================================
   CONNECT - BUDGET TRANSPARENCY
   Demonstration data only
===================================== */


// BUDGET SUMMARY

const budget = {
    allocated: 500,
    spent: 325
};

const remaining = budget.allocated - budget.spent;
const utilisation = (budget.spent / budget.allocated) * 100;

document.getElementById("totalBudget").textContent =
    `₹${budget.allocated} Cr`;

document.getElementById("totalSpent").textContent =
    `₹${budget.spent} Cr`;

document.getElementById("remainingBudget").textContent =
    `₹${remaining} Cr`;

document.getElementById("utilisation").textContent =
    `${utilisation.toFixed(0)}%`;


// DEPARTMENT-WISE SPENDING

const departments = [
    {
        name: "Roads and Infrastructure",
        allocated: 150,
        spent: 110
    },
    {
        name: "Water Supply",
        allocated: 100,
        spent: 70
    },
    {
        name: "Education",
        allocated: 90,
        spent: 55
    },
    {
        name: "Healthcare",
        allocated: 80,
        spent: 50
    },
    {
        name: "Waste Management",
        allocated: 50,
        spent: 25
    },
    {
        name: "Public Safety",
        allocated: 30,
        spent: 15
    }
];

const spendingList = document.getElementById("spendingList");

function displaySpending() {

    spendingList.innerHTML = departments.map(function(item) {

        const percentage = item.allocated > 0
            ? (item.spent / item.allocated) * 100
            : 0;

        return `
            <div class="spending-item">

                <div class="spending-label">
                    <strong>${item.name}</strong>

                    <span>
                        ₹${item.spent} Cr spent /
                        ₹${item.allocated} Cr allocated
                    </span>
                </div>

                <div class="progress-track">
                    <div
                        class="progress-fill"
                        style="width: ${percentage}%">
                    </div>
                </div>

            </div>
        `;

    }).join("");

}

displaySpending();


// GOVERNMENT PROJECTS
// All records below are fictional examples.

const projects = [

    {
        name: "Road Development Project",
        department: "Roads and Infrastructure",
        description: "Improvement and repair of selected public roads.",
        budget: "₹40 Cr",
        spent: "₹25 Cr",
        progress: 65,
        status: "In Progress"
    },

    {
        name: "Water Supply Improvement",
        department: "Water Department",
        description: "Improving water distribution and supply infrastructure.",
        budget: "₹30 Cr",
        spent: "₹30 Cr",
        progress: 100,
        status: "Completed"
    },

    {
        name: "Government School Renovation",
        department: "Education Department",
        description: "Renovation of classrooms and basic school facilities.",
        budget: "₹18 Cr",
        spent: "₹5 Cr",
        progress: 30,
        status: "In Progress"
    },

    {
        name: "Public Health Centre Upgrade",
        department: "Healthcare Department",
        description: "Improving facilities and equipment in public health centres.",
        budget: "₹22 Cr",
        spent: "₹0 Cr",
        progress: 0,
        status: "Planned"
    },

    {
        name: "Waste Management Programme",
        department: "Sanitation Department",
        description: "Improving waste collection and local waste processing.",
        budget: "₹12 Cr",
        spent: "₹7 Cr",
        progress: 55,
        status: "In Progress"
    },

    {
        name: "Streetlight Installation",
        department: "Public Works Department",
        description: "Installation of streetlights in selected neighbourhoods.",
        budget: "₹8 Cr",
        spent: "₹8 Cr",
        progress: 100,
        status: "Completed"
    }

];


// SAFE TEXT HELPER

function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, function(char) {
        return {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        }[char];
    });
}


// DISPLAY PROJECTS

const projectGrid = document.getElementById("projectGrid");

function displayProjects(list) {

    if (list.length === 0) {
        projectGrid.innerHTML = `
            <div class="no-results">
                <h3>No Projects Found</h3>
                <p>Try another project name or department.</p>
            </div>
        `;
        return;
    }

    projectGrid.innerHTML = list.map(function(project) {

        return `
            <article class="project-card">

                <div class="project-top">
                    <span class="project-department">
                        ${escapeHTML(project.department)}
                    </span>

                    <span class="project-status">
                        ${escapeHTML(project.status)}
                    </span>
                </div>

                <h3>${escapeHTML(project.name)}</h3>

                <p>${escapeHTML(project.description)}</p>

                <div class="project-meta">

                    <div>
                        <span>Project Budget</span>
                        <strong>${escapeHTML(project.budget)}</strong>
                    </div>

                    <div>
                        <span>Amount Spent</span>
                        <strong>${escapeHTML(project.spent)}</strong>
                    </div>

                </div>

                <div class="project-progress">

                    <div class="project-progress-label">
                        <strong>Project Progress</strong>
                        <span>${project.progress}%</span>
                    </div>

                    <div class="progress-track">
                        <div class="progress-fill"
                             style="width: ${project.progress}%">
                        </div>
                    </div>

                </div>

            </article>
        `;

    }).join("");

}


// SEARCH AND FILTER

const projectSearch = document.getElementById("projectSearch");
const projectStatus = document.getElementById("projectStatus");

function filterProjects() {

    const query = projectSearch.value.toLowerCase().trim();
    const status = projectStatus.value;

    const filtered = projects.filter(function(project) {

        const matchesSearch =
            project.name.toLowerCase().includes(query) ||
            project.department.toLowerCase().includes(query);

        const matchesStatus =
            status === "all" || project.status === status;

        return matchesSearch && matchesStatus;

    });

    displayProjects(filtered);

}

projectSearch.addEventListener("input", filterProjects);
projectStatus.addEventListener("change", filterProjects);


// INITIAL DISPLAY

displayProjects(projects);
