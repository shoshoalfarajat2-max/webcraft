/* =========================================
   WEBCRAFT - MAIN JAVASCRIPT
========================================= */


/* =========================================
   GLOBAL VARIABLES
========================================= */

const requestForm = document.getElementById("requestForm");
const loginForm = document.getElementById("loginForm");

const loginModal = document.getElementById("loginModal");
const openLoginBtn = document.getElementById("openLoginBtn");
const closeLoginBtn = document.getElementById("closeLoginBtn");

const adminDashboard = document.getElementById("adminDashboard");

const logoutBtn = document.getElementById("logoutBtn");

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

const notification = document.getElementById("notification");

const requestsTableBody =
    document.getElementById("requestsTableBody");

const searchRequests =
    document.getElementById("searchRequests");

const filterStatus =
    document.getElementById("filterStatus");


/* =========================================
   ADMIN LOGIN DETAILS
========================================= */

const ADMIN_USERNAME = "admin";
const ADMIN_PASSWORD = "123456";


/* =========================================
   MOBILE NAVIGATION
========================================= */

if (menuBtn) {

    menuBtn.addEventListener("click", () => {

        navLinks.classList.toggle("active");

    });

}


/* Close mobile menu when clicking a link */

document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("active");

    });

});


/* =========================================
   LOGIN MODAL
========================================= */

if (openLoginBtn) {

    openLoginBtn.addEventListener("click", () => {

        loginModal.classList.add("active");

    });

}


if (closeLoginBtn) {

    closeLoginBtn.addEventListener("click", () => {

        loginModal.classList.remove("active");

    });

}


/* Close modal when clicking outside */

if (loginModal) {

    loginModal.addEventListener("click", (event) => {

        if (event.target === loginModal) {

            loginModal.classList.remove("active");

        }

    });

}


/* =========================================
   ADMIN LOGIN
========================================= */

if (loginForm) {

    loginForm.addEventListener("submit", (event) => {

        event.preventDefault();

        const username =
            document.getElementById("adminUsername").value.trim();

        const password =
            document.getElementById("adminPassword").value;

        const loginError =
            document.getElementById("loginError");


        if (
            username === ADMIN_USERNAME &&
            password === ADMIN_PASSWORD
        ) {

            localStorage.setItem(
                "webcraftAdminLoggedIn",
                "true"
            );

            loginModal.classList.remove("active");

            document.body.classList.add("admin-mode");

            adminDashboard.style.display = "block";

            document.querySelector("main").style.display = "none";

            document.querySelector(".footer").style.display = "none";

            openLoginBtn.style.display = "none";

            loginError.textContent = "";

            loadRequests();

            showNotification(
                "Welcome to your admin dashboard!"
            );

        } else {

            loginError.textContent =
                "Incorrect username or password.";

        }

    });

}


/* =========================================
   LOGOUT
========================================= */

if (logoutBtn) {

    logoutBtn.addEventListener("click", () => {

        localStorage.removeItem(
            "webcraftAdminLoggedIn"
        );

        adminDashboard.style.display = "none";

        document.querySelector("main").style.display = "block";

        document.querySelector(".footer").style.display = "block";

        openLoginBtn.style.display = "block";

        showNotification(
            "You have been logged out."
        );

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

}


/* =========================================
   CHECK ADMIN LOGIN
========================================= */

function checkAdminLogin() {

    const isLoggedIn =
        localStorage.getItem(
            "webcraftAdminLoggedIn"
        );

    if (isLoggedIn === "true") {

        adminDashboard.style.display = "block";

        document.querySelector("main").style.display = "none";

        document.querySelector(".footer").style.display = "none";

        openLoginBtn.style.display = "none";

        loadRequests();

    }

}


/* Run login check */

checkAdminLogin();


/* =========================================
   WEBSITE REQUEST FORM
========================================= */

if (requestForm) {

    requestForm.addEventListener("submit", (event) => {

        event.preventDefault();


        /* Get form values */

        const name =
            document.getElementById("clientName").value.trim();

        const email =
            document.getElementById("clientEmail").value.trim();

        const phone =
            document.getElementById("clientPhone").value.trim();

        const company =
            document.getElementById("companyName").value.trim();

        const websiteType =
            document.getElementById("websiteType").value;

        const budget =
            document.getElementById("budget").value;

        const deadline =
            document.getElementById("deadline").value;

        const description =
            document.getElementById(
                "projectDescription"
            ).value.trim();


        /* Get selected features */

        const selectedFeatures = [];

        document
            .querySelectorAll(
                'input[name="features"]:checked'
            )
            .forEach(checkbox => {

                selectedFeatures.push(
                    checkbox.value
                );

            });


        /* Create request object */

        const newRequest = {

            id: Date.now(),

            name: name,

            email: email,

            phone: phone,

            company: company,

            websiteType: websiteType,

            budget: budget,

            deadline: deadline,

            features: selectedFeatures,

            description: description,

            status: "New",

            createdAt:
                new Date().toLocaleString()

        };


        /* Get existing requests */

        const requests =
            getRequests();


        /* Add new request */

        requests.push(newRequest);


        /* Save requests */

        saveRequests(requests);


        /* Reset form */

        requestForm.reset();


        /* Show success message */

        showNotification(
            "Your website request has been submitted!"
        );


        /* Scroll to top of request form */

        setTimeout(() => {

            window.scrollTo({
                top: requestForm.offsetTop - 100,
                behavior: "smooth"
            });

        }, 500);

    });

}


/* =========================================
   GET REQUESTS
========================================= */

function getRequests() {

    const storedRequests =
        localStorage.getItem(
            "webcraftRequests"
        );

    if (!storedRequests) {

        return [];

    }

    try {

        return JSON.parse(
            storedRequests
        );

    } catch (error) {

        console.error(
            "Could not load requests:",
            error
        );

        return [];

    }

}


/* =========================================
   SAVE REQUESTS
========================================= */

function saveRequests(requests) {

    localStorage.setItem(
        "webcraftRequests",
        JSON.stringify(requests)
    );

}


/* =========================================
   LOAD REQUESTS
========================================= */

function loadRequests() {

    const requests =
        getRequests();

    displayRequests(
        requests
    );

    updateDashboardStats(
        requests
    );

}


/* =========================================
   DISPLAY REQUESTS
========================================= */

function displayRequests(requests) {

    if (!requestsTableBody) {

        return;

    }


    requestsTableBody.innerHTML = "";


    if (requests.length === 0) {

        requestsTableBody.innerHTML = `

            <tr>

                <td
                    colspan="6"
                    style="
                        text-align:center;
                        padding:40px;
                        color:#a9b2c7;
                    "
                >

                    No website requests yet.

                </td>

            </tr>

        `;

        return;

    }


    requests.forEach(request => {

        const row =
            document.createElement("tr");


        const statusClass =
            getStatusClass(
                request.status
            );


        row.innerHTML = `

            <td>
                ${escapeHTML(request.name)}
            </td>

            <td>
                ${escapeHTML(request.email)}
            </td>

            <td>
                ${escapeHTML(request.websiteType)}
            </td>

            <td>
                ${escapeHTML(request.budget || "Not specified")}
            </td>

            <td>

                <span
                    class="status-badge ${statusClass}"
                >

                    ${escapeHTML(request.status)}

                </span>

            </td>

            <td>

                <button
                    class="action-btn view-btn"
                    onclick="viewRequest(${request.id})"
                >
                    View
                </button>

                <button
                    class="action-btn delete-btn"
                    onclick="deleteRequest(${request.id})"
                >
                    Delete
                </button>

            </td>

        `;


        requestsTableBody.appendChild(
            row
        );

    });

}


/* =========================================
   STATUS CLASS
========================================= */

function getStatusClass(status) {

    switch (status) {

        case "New":

            return "status-new";

        case "Contacted":

            return "status-contacted";

        case "In Progress":

            return "status-progress";

        case "Completed":

            return "status-completed";

        case "Rejected":

            return "status-rejected";

        default:

            return "status-new";

    }

}


/* =========================================
   VIEW REQUEST
========================================= */

function viewRequest(id) {

    const requests =
        getRequests();


    const request =
        requests.find(
            item => item.id === id
        );


    if (!request) {

        showNotification(
            "Request not found."
        );

        return;

    }


    const features =
        request.features &&
        request.features.length > 0

            ? request.features.join(", ")

            : "None";


    const newStatus =
        prompt(

            `

Website Request

Name:
${request.name}

Email:
${request.email}

Phone:
${request.phone || "Not provided"}

Company:
${request.company || "Not provided"}

Website Type:
${request.websiteType}

Budget:
${request.budget || "Not specified"}

Deadline:
${request.deadline || "Not specified"}

Features:
${features}

Description:
${request.description}

Submitted:
${request.createdAt}


Current Status:
${request.status}


Enter a new status:

New
Contacted
In Progress
Completed
Rejected

            `,

            request.status

        );


    if (newStatus === null) {

        return;

    }


    const allowedStatuses = [

        "New",

        "Contacted",

        "In Progress",

        "Completed",

        "Rejected"

    ];


    if (
        allowedStatuses.includes(
            newStatus
        )
    ) {

        request.status =
            newStatus;


        saveRequests(
            requests
        );


        loadRequests();


        showNotification(
            "Request status updated."
        );

    } else {

        showNotification(
            "Invalid status."
        );

    }

}


/* =========================================
   DELETE REQUEST
========================================= */

function deleteRequest(id) {

    const confirmed =
        confirm(
            "Are you sure you want to delete this request?"
        );


    if (!confirmed) {

        return;

    }


    let requests =
        getRequests();


    requests =
        requests.filter(
            request =>
                request.id !== id
        );


    saveRequests(
        requests
    );


    loadRequests();


    showNotification(
        "Request deleted."
    );

}


/* =========================================
   SEARCH REQUESTS
========================================= */

function filterRequests() {

    const searchValue =
        searchRequests.value
            .toLowerCase()
            .trim();


    const selectedStatus =
        filterStatus.value;


    const requests =
        getRequests();


    const filteredRequests =
        requests.filter(request => {


            const matchesSearch =

                request.name
                    .toLowerCase()
                    .includes(searchValue)

                ||

                request.email
                    .toLowerCase()
                    .includes(searchValue)

                ||

                request.websiteType
                    .toLowerCase()
                    .includes(searchValue);


            const matchesStatus =

                selectedStatus === "all"

                ||

                request.status ===
                    selectedStatus;


            return (
                matchesSearch &&
                matchesStatus
            );

        });


    displayRequests(
        filteredRequests
    );

}


/* Search listener */

if (searchRequests) {

    searchRequests.addEventListener(
        "input",
        filterRequests
    );

}


/* Status filter listener */

if (filterStatus) {

    filterStatus.addEventListener(
        "change",
        filterRequests
    );

}


/* =========================================
   DASHBOARD STATISTICS
========================================= */

function updateDashboardStats(
    requests
) {

    const total =
        requests.length;


    const newCount =
        requests.filter(
            request =>
                request.status === "New"
        ).length;


    const progressCount =
        requests.filter(
            request =>
                request.status ===
                "In Progress"
        ).length;


    const completedCount =
        requests.filter(
            request =>
                request.status ===
                "Completed"
        ).length;


    document.getElementById(
        "totalRequests"
    ).textContent = total;


    document.getElementById(
        "newRequests"
    ).textContent = newCount;


    document.getElementById(
        "progressRequests"
    ).textContent =
        progressCount;


    document.getElementById(
        "completedRequests"
    ).textContent =
        completedCount;

}


/* =========================================
   FAQ
========================================= */

const faqQuestions =
    document.querySelectorAll(
        ".faq-question"
    );


faqQuestions.forEach(
    question => {

        question.addEventListener(
            "click",
            () => {

                const faqItem =
                    question.parentElement;


                faqItem.classList.toggle(
                    "active"
                );

            }
        );

    }
);


/* =========================================
   STATISTICS COUNTER
========================================= */

const counters =
    document.querySelectorAll(
        "[data-count]"
    );


let countersStarted = false;


function animateCounters() {

    if (countersStarted) {

        return;

    }


    countersStarted = true;


    counters.forEach(
        counter => {

            const target =
                Number(
                    counter.dataset.count
                );


            let current = 0;


            const increment =
                Math.max(
                    1,
                    Math.ceil(
                        target / 50
                    )
                );


            const timer =
                setInterval(
                    () => {

                        current +=
                            increment;


                        if (
                            current >=
                            target
                        ) {

                            current =
                                target;

                            clearInterval(
                                timer
                            );

                        }


                        counter.textContent =
                            current + "+";

                    },

                    30

                );

        }
    );

}


/* Start counters when visible */

const statsSection =
    document.querySelector(
        ".stats"
    );


if (statsSection) {

    const observer =
        new IntersectionObserver(
            entries => {

                entries.forEach(
                    entry => {

                        if (
                            entry.isIntersecting
                        ) {

                            animateCounters();

                        }

                    }
                );

            },

            {
                threshold: 0.4
            }

        );


    observer.observe(
        statsSection
    );

}


/* =========================================
   NOTIFICATIONS
========================================= */

function showNotification(
    message
) {

    notification.textContent =
        message;


    notification.classList.add(
        "show"
    );


    setTimeout(
        () => {

            notification.classList.remove(
                "show"
            );

        },

        3500

    );

}


/* =========================================
   ESCAPE HTML
========================================= */

function escapeHTML(
    text
) {

    if (text === null ||
        text === undefined
    ) {

        return "";

    }


    const div =
        document.createElement(
            "div"
        );


    div.textContent =
        String(text);


    return div.innerHTML;

}


/* =========================================
   CLOSE MODAL WITH ESCAPE KEY
========================================= */

document.addEventListener(
    "keydown",
    event => {

        if (
            event.key === "Escape"
        ) {

            loginModal.classList.remove(
                "active"
            );

        }

    }
);


/* =========================================
   PREVENT PAST DEADLINES
========================================= */

const deadlineInput =
    document.getElementById(
        "deadline"
    );


if (deadlineInput) {

    const today =
        new Date()
            .toISOString()
            .split("T")[0];


    deadlineInput.min =
        today;

}


/* =========================================
   INITIALIZE
========================================= */

document.addEventListener(
    "DOMContentLoaded",
    () => {

        console.log(
            "WebCraft website loaded successfully."
        );

    }
);