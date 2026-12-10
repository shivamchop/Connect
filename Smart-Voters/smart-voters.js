
/* =========================================
   CONNECT - SMART VOTERS
   SIX FICTIONAL DEMO CHARACTERS
========================================= */

const politicians = [
    {
        id: 1,
        name: "Hulku Bhai",
        party: "Muscle Power Party",
        constituency: "Samosa Nagar",
        age: 32,
        assets: "₹50 Crore + 200 Dumbbells",
        liabilities: "₹5,000 Protein Bill",
        cases: "1 funny demo case: lifting a bus without permission",
        education: "Master's in Gym Management",
        occupation: "Professional Gym Enthusiast",
        promise: "I will personally lift every pothole and throw it outside the city!",
        slogan: "Strong roads. Strong nation.",
        biography: "Hulku Bhai is a fictional leader who believes that every city problem can be solved with enough muscle power. His campaign focuses on stronger roads, bigger gyms and free protein shakes.",

        // ADD YOUR IMAGE PATH HERE:
        image: "./hulku2.webp",

        skin: "#a96843",
        hair: "#252020",
        shirt: "#b83d32",
        background: "#e7a77e",
        moustache: true
    },

    {
        id: 2,
        name: "Sheru Bhai",
        party: "Chill Development Party",
        constituency: "Wi-Fi Colony",
        age: 28,
        assets: "₹12 Crore + 17 Power Banks",
        liabilities: "₹999 Mobile Recharge",
        cases: "1 funny demo case: using neighbour's Wi-Fi without asking",
        education: "Bachelor's in Reels",
        occupation: "Social Media Influencer",
        promise: "Free Wi-Fi at every streetlight. Password: vote4shreu!",
        slogan: "Less tension. More connection.",
        biography: "Shreu Bhai is a fictional social-media-loving politician. He believes every citizen deserves fast internet, unlimited memes and a stress-free life.",

        // ADD YOUR IMAGE PATH HERE:
        image: "./sheru2.jfif",

        skin: "#d69b75",
        hair: "#262020",
        shirt: "#6254a1",
        background: "#bdb5e4",
        moustache: false
    }
];


// =========================================
// GENERATE CARTOON FALLBACK IMAGE
// Used when image path is empty.
// =========================================

function createAvatar(person) {
    const svg = `
    <svg xmlns="http://www.w3.org/2000/svg"
         width="600" height="500" viewBox="0 0 600 500">

        <rect width="600" height="500" fill="${person.background}"/>

        <circle cx="80" cy="80" r="65" fill="white" opacity=".15"/>
        <circle cx="530" cy="420" r="110" fill="white" opacity=".15"/>

        <path d="M110 500 Q120 320 300 320 Q480 320 490 500"
              fill="${person.shirt}"/>

        <rect x="260" y="280" width="80" height="90"
              rx="30" fill="${person.skin}"/>

        <ellipse cx="300" cy="210" rx="115" ry="135"
                 fill="${person.skin}"/>

        <path d="M185 190 Q165 60 300 70 Q435 60 415 190
                 Q400 100 300 110 Q220 105 185 190"
              fill="${person.hair}"/>

        <ellipse cx="260" cy="210" rx="12" ry="17" fill="#211a18"/>
        <ellipse cx="340" cy="210" rx="12" ry="17" fill="#211a18"/>

        <circle cx="264" cy="205" r="4" fill="white"/>
        <circle cx="344" cy="205" r="4" fill="white"/>

        <path d="M285 250 Q300 260 315 250"
              stroke="#774532" stroke-width="6"
              fill="none" stroke-linecap="round"/>

        ${person.moustache ? `
            <path d="M245 260 Q270 240 300 258
                     Q330 240 355 260
                     Q340 285 300 272
                     Q260 285 245 260"
                  fill="${person.hair}"/>
        ` : ""}

        <text x="300" y="455"
              font-family="Arial"
              font-size="23"
              font-weight="bold"
              text-anchor="middle"
              fill="white">${person.name}</text>
    </svg>`;

    return "data:image/svg+xml;charset=UTF-8," +
        encodeURIComponent(svg);
}


// =========================================
// IMAGE SELECTION
// If image path is provided, use it.
// Otherwise, use the generated cartoon.
// =========================================

function getPoliticianImage(person) {
    return person.image && person.image.trim() !== ""
        ? person.image
        : createAvatar(person);
}


// =========================================
// HELPER: ESCAPE HTML
// =========================================

function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[char]);
}


// =========================================
// SMART VOTERS SEARCH PAGE
// =========================================

const searchForm = document.getElementById("searchForm");

if (searchForm) {

    const searchInput = document.getElementById("politicianSearch");
    const results = document.getElementById("politicianResults");
    const resultCount = document.getElementById("resultCount");
    const clearButton = document.getElementById("clearSearch");


    // Display matching politician cards

    function showPoliticians(list) {

        if (list.length === 0) {
            results.innerHTML = `
                <div class="no-results">
                    <h3>No Politician Found</h3>
                    <p>
                        Try Hulku Bhai, Shreu Bhai, Chaiwala Chintu,
                        Selfie Singh, Laptop Lal or Meme Minister Manya.
                    </p>
                </div>
            `;

            resultCount.textContent = "0 profiles found";
            return;
        }

        resultCount.textContent =
            `${list.length} fictional profile${list.length === 1 ? "" : "s"} found`;

        results.innerHTML = list.map(person => `
            <a class="mini-politician-card"
               href="politician.html?id=${person.id}"
               aria-label="View ${escapeHTML(person.name)} profile">

                <img
                    src="${escapeHTML(getPoliticianImage(person))}"
                    alt="Portrait of ${escapeHTML(person.name)}"
                >

                <div class="mini-card-info">
                    <span class="demo-badge">DEMO CHARACTER</span>

                    <h3>${escapeHTML(person.name)}</h3>

                    <p>${escapeHTML(person.party)}</p>

                    <span class="mini-card-link">View Profile →</span>
                </div>

            </a>
        `).join("");
    }


    // Search by name or show all

    function performSearch() {

        const query = searchInput.value.trim().toLowerCase();

        // Empty search = empty results area
        if (query === "") {
            results.innerHTML = "";
            resultCount.textContent = "";
            return;
        }

        // Type "all" to show all six characters
        if (query === "all") {
            showPoliticians(politicians);
            return;
        }

        // Search matching names
        const matches = politicians.filter(person =>
            person.name.toLowerCase().includes(query)
        );

        showPoliticians(matches);
    }


    // Search button

    searchForm.addEventListener("submit", function(event) {
        event.preventDefault();
        performSearch();
    });


    // Live search while typing

    searchInput.addEventListener("input", performSearch);


    // Clear button

    clearButton.addEventListener("click", function() {
        searchInput.value = "";
        results.innerHTML = "";
        resultCount.textContent = "";
        searchInput.focus();
    });


    // IMPORTANT:
    // Do not display any placeholder or cards on page load.
    results.innerHTML = "";
    resultCount.textContent = "";
}


// =========================================
// INDIVIDUAL POLITICIAN PROFILE PAGE
// =========================================

const profileContent = document.getElementById("profileContent");

if (profileContent) {

    const params = new URLSearchParams(window.location.search);
    const politicianId = Number(params.get("id"));

    const person = politicians.find(item => item.id === politicianId);

    if (!person) {

        profileContent.innerHTML = `
            <div class="no-results">
                <h3>Politician Not Found</h3>
                <p>Please return to Smart Voters and select a valid profile.</p>
                <a class="btn btn-dark" href="smart-voters.html">
                    Back to Smart Voters
                </a>
            </div>
        `;

    } else {

        document.title = `${person.name} | Connect`;

        const details = [
            ["Age", person.age],
            ["Party", person.party],
            ["Constituency", person.constituency],
            ["Declared Demo Assets", person.assets],
            ["Demo Liabilities", person.liabilities],
            ["Demo Case", person.cases],
            ["Education", person.education],
            ["Occupation", person.occupation],
            ["Campaign Slogan", person.slogan]
        ];

        profileContent.innerHTML = `

            <section class="profile-top">

                <img
                    class="profile-portrait"
                    src="${escapeHTML(getPoliticianImage(person))}"
                    alt="Portrait of ${escapeHTML(person.name)}"
                >

                <div class="profile-heading">

                    <span class="demo-badge">
                        FICTIONAL DEMO CHARACTER
                    </span>

                    <h1>${escapeHTML(person.name)}</h1>

                    <p class="profile-party">
                        ${escapeHTML(person.party)}
                    </p>

                    <p class="profile-intro">
                        ${escapeHTML(person.biography)}
                    </p>

                </div>

            </section>


            <section class="profile-section">

                <p class="eyebrow">PROFILE OVERVIEW</p>

                <h2>Personal Information</h2>

                <div class="profile-details-grid">

                    ${details.map(([label, value]) => `
                        <div class="profile-detail">

                            <span>${escapeHTML(label)}</span>

                            <strong>${escapeHTML(value)}</strong>

                        </div>
                    `).join("")}

                </div>

            </section>


            <section class="profile-section">

                <p class="eyebrow">CAMPAIGN PROMISE</p>

                <h2>What They Promise</h2>

                <div class="profile-promise">

                    <span>BIG ELECTION PROMISE</span>

                    <p>"${escapeHTML(person.promise)}"</p>

                </div>

            </section>


            <div class="profile-disclaimer">

                <strong>Important demo notice:</strong>

                ${escapeHTML(person.name)} is a fictional character.
                The name, image, party, constituency, age, assets,
                liabilities, education, occupation, case and campaign
                promises are invented for demonstration. They do not
                represent verified information about a real person.

            </div>

        `;
    }
}
