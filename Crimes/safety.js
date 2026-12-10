
/* =====================================
   CONNECT - NEIGHBOURHOOD SAFETY
   Demonstration data only
===================================== */


// SAMPLE REPORTS

const crimeReports = [

    {
        id: 1,
        category: "Theft",
        title: "Reported Vehicle Theft",
        area: "Sample Area A",
        date: "Demo date",
        status: "Verified",
        description:
            "A fictional example of a vehicle theft report. " +
            "This entry demonstrates how a verified public report could appear."
    },

    {
        id: 2,
        category: "Cybercrime",
        title: "Online Payment Fraud Awareness",
        area: "Sample Area B",
        date: "Demo date",
        status: "Under Review",
        description:
            "A fictional example of a report about suspected online payment fraud."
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


// DISPLAY REPORTS

const reportList = document.getElementById("reportList");

function displayReports(reports) {

    if (reports.length === 0) {

        reportList.innerHTML = `
            <div class="no-results">
                <h3>No Reports Found</h3>
                <p>Try changing your search or filters.</p>
            </div>
        `;

        return;
    }


    reportList.innerHTML = reports.map(function(report) {

        return `

            <article class="report-card">

                <div class="report-top">

                    <span class="report-category">
                        ${escapeHTML(report.category)}
                    </span>

                    <span class="report-status">
                        ${escapeHTML(report.status)}
                    </span>

                </div>

                <h3>${escapeHTML(report.title)}</h3>

                <p class="report-description">
                    ${escapeHTML(report.description)}
                </p>

                <div class="report-meta">

                    <span>
                        Area: ${escapeHTML(report.area)}
                    </span>

                    <span>
                        ${escapeHTML(report.date)}
                    </span>

                </div>

            </article>

        `;

    }).join("");

}


// SEARCH AND FILTER

const reportSearch = document.getElementById("reportSearch");

const crimeCategory = document.getElementById("crimeCategory");

const reportStatus = document.getElementById("reportStatus");


function filterReports() {

    const searchValue =
        reportSearch.value.toLowerCase().trim();

    const selectedCategory =
        crimeCategory.value;

    const selectedStatus =
        reportStatus.value;


    const filteredReports = crimeReports.filter(function(report) {

        const matchesSearch =
            report.title.toLowerCase().includes(searchValue) ||
            report.area.toLowerCase().includes(searchValue) ||
            report.category.toLowerCase().includes(searchValue);

        const matchesCategory =
            selectedCategory === "all" ||
            report.category === selectedCategory;

        const matchesStatus =
            selectedStatus === "all" ||
            report.status === selectedStatus;

        return matchesSearch && matchesCategory && matchesStatus;

    });


    displayReports(filteredReports);

}


// EVENT LISTENERS

reportSearch.addEventListener("input", filterReports);

crimeCategory.addEventListener("change", filterReports);

reportStatus.addEventListener("change", filterReports);


// INITIAL DISPLAY

displayReports(crimeReports);
