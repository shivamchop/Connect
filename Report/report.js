
const complaintForm = document.getElementById("complaintForm");
const successOverlay = document.getElementById("successOverlay");
const generatedId = document.getElementById("generatedId");
const formError = document.getElementById("formError");

const description = document.getElementById("description");
const charCount = document.getElementById("charCount");

let latestTrackingId = "";

// Read saved complaints safely
function getComplaints() {
    try {
        return JSON.parse(localStorage.getItem("connectComplaints")) || [];
    } catch {
        return [];
    }
}

// Generate a unique tracking ID
function generateTrackingId() {
    const randomPart = Math.random().toString(36).substring(2, 7).toUpperCase();
    const timePart = Date.now().toString().slice(-8);

    return "CON" + timePart + randomPart;
}

// Character counter
description.addEventListener("input", function() {
    charCount.textContent = description.value.length;
});

// Submit complaint
complaintForm.addEventListener("submit", function(event) {
    event.preventDefault();

    formError.textContent = "";

    const category = document.getElementById("category").value;
    const priority = document.getElementById("priority").value;
    const location = document.getElementById("location").value.trim();
    const title = document.getElementById("title").value.trim();
    const details = description.value.trim();

    if (!category || !priority || !location || !title || !details) {
        formError.textContent = "Please complete all required fields.";
        return;
    }

    const complaints = getComplaints();
    const trackingId = generateTrackingId();

    const complaint = {
        id: trackingId,
        category: category,
        priority: priority,
        location: location,
        title: title,
        description: details,
        status: "Submitted",
        date: new Date().toLocaleDateString("en-IN"),
        createdAt: new Date().toISOString(),
        history: [
            {
                status: "Submitted",
                date: new Date().toLocaleString("en-IN"),
                note: "Complaint registered successfully."
            }
        ]
    };

    complaints.push(complaint);

    try {
        localStorage.setItem("connectComplaints", JSON.stringify(complaints));
    } catch {
        formError.textContent =
            "Unable to save your complaint in this browser. Please check available storage.";
        return;
    }

    latestTrackingId = trackingId;
    generatedId.textContent = trackingId;

    complaintForm.reset();
    charCount.textContent = "0";

    successOverlay.hidden = false;
});

// Copy tracking ID
document.getElementById("copyIdBtn").addEventListener("click", async function() {
    try {
        await navigator.clipboard.writeText(latestTrackingId);
        this.textContent = "Copied!";
    } catch {
        this.textContent = "Copy unavailable";
    }
});

// Close success modal
document.getElementById("closeModal").addEventListener("click", function() {
    successOverlay.hidden = true;
});

// Close modal when clicking outside
successOverlay.addEventListener("click", function(event) {
    if (event.target === successOverlay) {
        successOverlay.hidden = true;
    }
});
