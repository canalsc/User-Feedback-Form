const form       = document.getElementById("feedbackForm");
const tooltip    = document.getElementById("tip-name");
const userNameEl = document.getElementById("userName");
const emailEl    = document.getElementById("email");
const commentsEl = document.getElementById("comments");

// Count characters as the user types
[userNameEl, emailEl, commentsEl].forEach((field) => {
    field.addEventListener("keyup", () => {
        const counter = field.closest(".form-group")?.querySelector(".char-count");
        if (counter) counter.textContent = `${field.value.length} characters`;
    });
});

// Show unique tooltip per field on mouseover, hide on mouseout
const fieldTips = [
    { el: userNameEl, tip: "Username must be at least 8 characters."    },
    { el: emailEl,    tip: "Enter a valid email address containing '@'." },
    { el: commentsEl, tip: "Any additional comments or feedback."        },
];

fieldTips.forEach(({ el, tip }) => {
    el.addEventListener("mouseover", () => {
        tooltip.textContent = tip;
        tooltip.classList.add("visible");
    });

    el.addEventListener("mouseout", () => {
        tooltip.classList.remove("visible");
    });
});

// Hide tooltip when clicking outside the form
document.addEventListener("click", (event) => {
    if (!form.contains(event.target)) {
        event.stopPropagation();
        tooltip.classList.remove("visible");
    }
});

// Validate and append valid entries to #feedback-display
form.addEventListener("submit", (event) => {
    event.stopPropagation();
    event.preventDefault();

    let valid = true;

    // Clear previous errors
    document.getElementById("error-userName").textContent = "";
    document.getElementById("error-email").textContent    = "";
    document.getElementById("error-comments").textContent = "";

    // Validate username — must be at least 8 characters
    if (userNameEl.value.trim().length < 8) {
        document.getElementById("error-userName").textContent =
            "User name must be at least 8 characters.";
        valid = false;
    }

    // Validate email — must contain "@" and not be empty
    if (emailEl.value.trim() === "" || !emailEl.value.includes("@")) {
        document.getElementById("error-email").textContent =
            "Please enter a valid email address.";
        valid = false;
    }

    // Validate comments — must not be empty
    if (commentsEl.value.trim() === "") {
        document.getElementById("error-comments").textContent =
            "Comments cannot be empty.";
        valid = false;
    }

    if (!valid) return;

    const display = document.getElementById("feedback-display");
    const entry   = document.createElement("div");

    entry.classList.add("feedback-entry");
    entry.innerHTML = `
        <strong>Name:</strong> ${userNameEl.value.trim()}<br>
        <strong>Email:</strong> ${emailEl.value.trim()}<br>
        <strong>Comments:</strong> ${commentsEl.value.trim()}
    `;

    display.appendChild(entry);
    form.reset();

    document.querySelectorAll(".char-count").forEach((el) => {
        el.textContent = "0 characters";
    });
});