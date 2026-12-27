
/* =====================================
   REVIEW PAGE FUNCTIONALITY
===================================== */

const reviewForm = document.getElementById("reviewFormElement");
const reviewFormStatus = document.getElementById("reviewFormStatus");
const reviewSubmitBtn = document.getElementById("reviewSubmitBtn");

const starRating = document.getElementById("starRating");
const selectedRating = document.getElementById("selectedRating");
const ratingText = document.getElementById("ratingText");

const reviewsList = document.getElementById("reviewsList");

const previousPage = document.getElementById("previousPage");
const nextPage = document.getElementById("nextPage");
const pageIndicator = document.getElementById("pageIndicator");

const reviewsPerPage = 6;
let currentPage = 1;

// Add your real Formspree endpoint here later.
const formspreeEndpoint = "https://formspree.io/f/xpwokawe";

/* =====================================
   STAR RATING
===================================== */

if (starRating) {
    const stars = starRating.querySelectorAll("button");

    const ratingLabels = {
        1: "Poor",
        2: "Fair",
        3: "Good",
        4: "Very Good",
        5: "Excellent"
    };

    const updateStars = (rating) => {
        stars.forEach((star) => {
            const value = Number(star.dataset.rating);

            star.classList.toggle("selected", value <= rating);
            star.setAttribute(
                "aria-checked",
                value === rating ? "true" : "false"
            );
        });

        ratingText.textContent = ratingLabels[rating] || "Select a rating";
    };

    stars.forEach((star) => {
        star.addEventListener("click", () => {
            const rating = Number(star.dataset.rating);

            selectedRating.value = rating;
            updateStars(rating);
        });

        star.addEventListener("mouseenter", () => {
            updateStars(Number(star.dataset.rating));
        });
    });

    starRating.addEventListener("mouseleave", () => {
        updateStars(Number(selectedRating.value));
    });
}

/* =====================================
   APPROVED REVIEWS
   Only add reviews here after approval.
===================================== */

const approvedReviews = [
    // Add genuine, approved reviews here.
    {
        name: "Akinwumi Olaide",
        category: "Overall Experience",
        rating: 5,
        title: "Excellent In-app Performance ",
        message: "Excellent app and such a nice overall display.",
        date: "2026-12-27"
    }
];



const displayApprovedReviews = () => {
    if (!reviewsList) return;

    reviewsList.replaceChildren();

    const ratingFilter = document.getElementById("ratingFilter");
    const reviewSort = document.getElementById("reviewSort");

    const selectedRating = ratingFilter
        ? ratingFilter.value
        : "all";

    const selectedSort = reviewSort
        ? reviewSort.value
        : "newest";

    let filteredReviews = [...approvedReviews];

    // Filter by rating
    if (selectedRating !== "all") {
        filteredReviews = filteredReviews.filter(
            review => Number(review.rating) === Number(selectedRating)
        );
    }

    // Sort reviews
    filteredReviews.sort((a, b) => {
        if (selectedSort === "newest") {
            return new Date(b.date) - new Date(a.date);
        }

        if (selectedSort === "highest") {
            return Number(b.rating) - Number(a.rating);
        }

        if (selectedSort === "lowest") {
            return Number(a.rating) - Number(b.rating);
        }

        return 0;
    });

    // Empty state
    if (filteredReviews.length === 0) {
        const emptyState = document.createElement("div");
        emptyState.className = "reviews-empty";

        const heading = document.createElement("h3");
        heading.textContent = approvedReviews.length
            ? "No reviews match this filter"
            : "No reviews yet";

        const paragraph = document.createElement("p");
        paragraph.textContent = approvedReviews.length
            ? "Try selecting another rating."
            : "Be the first to share your experience.";

        emptyState.append(heading, paragraph);
        reviewsList.appendChild(emptyState);
        
        displayApprovedReviews();

        return;
    }
    
    
    // PAGINATION
const totalPages = Math.ceil(
    filteredReviews.length / reviewsPerPage
);

if (currentPage > totalPages) {
    currentPage = Math.max(1, totalPages);
}

const startIndex = (currentPage - 1) * reviewsPerPage;

const paginatedReviews = filteredReviews.slice(
    startIndex,
    startIndex + reviewsPerPage
);

// Update pagination information
if (pageIndicator) {
    pageIndicator.textContent =
        `Page ${currentPage} of ${totalPages}`;
}

if (previousPage) {
    previousPage.disabled = currentPage === 1;
}

if (nextPage) {
    nextPage.disabled = currentPage === totalPages;
}

    paginatedReviews.forEach((review) => {
        const card = document.createElement("article");
        card.className = "review-card";

        const stars = document.createElement("div");
        stars.className = "review-card-stars";
        stars.textContent =
            "★".repeat(review.rating) +
            "☆".repeat(5 - review.rating);

        const category = document.createElement("span");
        category.className = "review-card-category";
        category.textContent = review.category;

        const heading = document.createElement("h3");
        heading.textContent = review.title;

        const message = document.createElement("p");
        message.className = "review-card-message";
        message.textContent = review.message;

        const date = document.createElement("small");
        date.className = "review-card-date";
        date.textContent = review.date
            ? new Date(review.date + "T00:00:00").toLocaleDateString()
            : "";

        const footer = document.createElement("div");
        footer.className = "review-card-footer";

        const author = document.createElement("div");
        author.className = "review-card-author";

        const avatar = document.createElement("span");
        avatar.className = "review-author-avatar";
        avatar.textContent = review.name.charAt(0).toUpperCase();

        const name = document.createElement("strong");
        name.textContent = review.name;

        author.append(avatar, name);
        footer.append(author, date);

        card.append(stars, category, heading, message, footer);
        reviewsList.appendChild(card);
    });
};


const ratingFilter = document.getElementById("ratingFilter");
const reviewSort = document.getElementById("reviewSort");

/* =====================================
   FILTER, SORT AND PAGINATION EVENTS
===================================== */

if (ratingFilter) {
    ratingFilter.addEventListener("change", () => {
        currentPage = 1;
        displayApprovedReviews();
    });
}

if (reviewSort) {
    reviewSort.addEventListener("change", () => {
        currentPage = 1;
        displayApprovedReviews();
    });
}

if (previousPage) {
    previousPage.addEventListener("click", () => {
        if (currentPage > 1) {
            currentPage--;
            displayApprovedReviews();
        }
    });
}

if (nextPage) {
    nextPage.addEventListener("click", () => {
        currentPage++;
        displayApprovedReviews();
    });
}
/* =====================================
   REVIEW STATISTICS
===================================== */

const updateReviewSummary = () => {
    const averageRating = document.getElementById("averageRating");
    const summaryStars = document.getElementById("summaryStars");
    const totalReviews = document.getElementById("totalReviews");

    const count = approvedReviews.length;

    const average = count
        ? approvedReviews.reduce(
            (total, review) => total + Number(review.rating),
            0
        ) / count
        : 0;

    if (averageRating) {
        averageRating.textContent = average.toFixed(1);
    }

    if (summaryStars) {
        const roundedRating = Math.round(average);

        summaryStars.textContent =
            "★".repeat(roundedRating) +
            "☆".repeat(5 - roundedRating);
    }

    if (totalReviews) {
        totalReviews.textContent = count;
    }
};

updateReviewSummary();


/* =====================================
   REVIEW FORM SUBMISSION
===================================== */

if (reviewForm) {
    reviewForm.addEventListener("submit", async (event) => {
        event.preventDefault();

        const rating = Number(selectedRating.value);

        if (!rating || rating < 1 || rating > 5) {
            reviewFormStatus.textContent =
                "Please select a star rating.";
            return;
        }

        if (formspreeEndpoint === "YOUR_FORMSPREE_ENDPOINT") {
            reviewFormStatus.textContent =
                "The review submission service has not been connected yet.";
            return;
        }

        reviewSubmitBtn.disabled = true;
        reviewSubmitBtn.textContent = "Submitting...";

        reviewFormStatus.textContent = "";

        const formData = new FormData(reviewForm);

        formData.append("rating", rating);
        formData.append("_subject", "New Portfolio Review");

        try {
            const response = await fetch(formspreeEndpoint, {
                method: "POST",
                body: formData,
                headers: {
                    Accept: "application/json"
                }
            });

            if (!response.ok) {
                throw new Error("Submission failed");
            }

            reviewFormStatus.textContent =
                "Thank you! Your review has been submitted for approval.";

            reviewForm.reset();

            selectedRating.value = "";
            ratingText.textContent = "Select a rating";

            if (starRating) {
                starRating.querySelectorAll("button").forEach((star) => {
                    star.classList.remove("selected");
                    star.setAttribute("aria-checked", "false");
                });
            }

        } catch (error) {
            reviewFormStatus.textContent =
                "Something went wrong. Please try again.";
        } finally {
            reviewSubmitBtn.disabled = false;
            reviewSubmitBtn.textContent = "Submit Review";
        }
    });
}


