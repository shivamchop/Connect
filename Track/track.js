
const trackForm = document.getElementById("trackForm");
const trackingInput = document.getElementById("trackingId");
const trackResult = document.getElementById("trackResult");
const trackError = document.getElementById("trackError");
const myComplaints = document.getElementById("myComplaints");

const STORAGE_KEY = "connectComplaints";

const statusStages = [
    "Submitted",
    "Under Review",
    "Assigned",
    "In Progress",
    "Resolved"
];


// SAFELY READ COMPLAINTS

function getComplaints() {
    try {
        return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
    } catch {
        return [];
    }
}


// ESCAPE HTML

function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, function(character) {
        return {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        }[character];
    });
}


// TRACK A COMPLAINT

function trackComplaint(enteredId) {

    const complaints = getComplaints();

    const complaint = complaints.find(function(item) {
        return String(item.id).toUpperCase() === enteredId.toUpperCase();
    });

    if (!complaint) {
        trackResult.innerHTML = "";
        trackError.textContent =
            "No complaint found. Please check your tracking ID.";
        return;
    }

    trackError.textContent = "";
    displayComplaint(complaint);
}


// DISPLAY COMPLAINT DETAILS

function displayComplaint(complaint) {

    const status = complaint.status || "Submitted";

    const currentIndex = statusStages.indexOf(status);

    const history = Array.isArray(complaint.history)
        ? complaint.history
        : [];

    const historyByStatus = {};

    history.forEach(function(entry) {
        historyByStatus[entry.status] = entry;
    });

    // Build timeline
    const timelineHTML = statusStages.map(function(stage, index) {

        const isCompleted = currentIndex >= index;
        const historyEntry = historyByStatus[stage];

        let dateText = "";

        if (historyEntry) {
            dateText = historyEntry.date || "";
        } else if (isCompleted && index === 0) {
            dateText = complaint.date || "";
        }

        return `
            <div class="timeline-item ${isCompleted ? "completed" : ""}">
                <div class="timeline-dot"></div>

                <h4>${escapeHTML(stage)}</h4>

                <p>
                    ${isCompleted
                        ? escapeHTML(historyEntry?.note || "Stage reached.")
                        : "Waiting for this stage."}
                </p>

                ${dateText
                    ? `<p class="timeline-date">${escapeHTML(dateText)}</p>`
                    : ""}
            </div>
        `;

    }).join("");

    const resolvedClass = status === "Resolved" ? "resolved" : "";

    trackResult.innerHTML = `
        <div class="result-card">

            <div class="result-header">

                <div>
                    <h3>${escapeHTML(complaint.title)}</h3>
                    <p>Tracking ID: ${escapeHTML(complaint.id)}</p>
                </div>

                <span class="status-badge ${resolvedClass}">
                    ${escapeHTML(status)}
                </span>

            </div>

            <div class="result-details">

                <div class="detail-item">
                    <span>Category</span>
                    <strong>${escapeHTML(complaint.category)}</strong>
                </div>

                <div class="detail-item">
                    <span>Priority</span>
                    <strong>${escapeHTML(complaint.priority || "Not specified")}</strong>
                </div>

                <div class="detail-item">
                    <span>Location</span>
                    <strong>${escapeHTML(complaint.location)}</strong>
                </div>

                <div class="detail-item">
                    <span>Submitted On</span>
                    <strong>${escapeHTML(complaint.date)}</strong>
                </div>

                <div class="detail-item description-detail">
                    <span>Description</span>
                    <strong>${escapeHTML(complaint.description)}</strong>
                </div>

            </div>

            <h3 class="timeline-title">Complaint Progress</h3>

            <div class="timeline">
                ${timelineHTML}
            </div>

            <div class="result-disclaimer">
                <strong>Note:</strong> This is a demonstration tracking
                system. Status updates are not verified government
                department updates.
            </div>

        </div>
    `;

    // Scroll to the result
    trackResult.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
}


// SEARCH FORM

trackForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const enteredId = trackingInput.value.trim().toUpperCase();

    if (!enteredId) {
        trackError.textContent = "Please enter your tracking ID.";
        return;
    }

    trackComplaint(enteredId);

});


// DISPLAY RECENT COMPLAINTS

function displayMyComplaints() {

    const complaints = getComplaints();

    if (complaints.length === 0) {

        myComplaints.innerHTML = `
            <div class="empty-state">
                <h3>No Complaints Yet</h3>
                <p>
                    You haven't submitted any complaints in this browser.
                    Start by reporting a public issue.
                </p>
            </div>
        `;

        return;
    }

    // Most recent first
    const recentComplaints = [...complaints].reverse();

    myComplaints.innerHTML = recentComplaints.map(function(complaint) {

        return `
            <article class="mini-complaint">

                <div class="mini-top">

                    <span class="mini-category">
                        ${escapeHTML(complaint.category)}
                    </span>

                    <span class="status-badge ${
                        complaint.status === "Resolved" ? "resolved" : ""
                    }">
                        ${escapeHTML(complaint.status || "Submitted")}
                    </span>

                </div>

                <h3>${escapeHTML(complaint.title)}</h3>

                <p>
                    ${escapeHTML(complaint.location)}
                    · ${escapeHTML(complaint.date)}
                </p>

                <div class="mini-track">

                    <span>
                        ID: ${escapeHTML(complaint.id)}
                    </span>

                    <button
                        type="button"
                        class="view-complaint"
                        data-id="${escapeHTML(complaint.id)}"
                    >
                        View Status →
                    </button>

                </div>

            </article>
        `;

    }).join("");

}


// CLICK ON A RECENT COMPLAINT

myComplaints.addEventListener("click", function(event) {

    const button = event.target.closest(".view-complaint");

    if (!button) return;

    const id = button.dataset.id;

    trackingInput.value = id;

    trackComplaint(id);

});


// INITIAL LOAD

displayMyComplaints();
