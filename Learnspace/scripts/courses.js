
/* =================================
   LEARNSPACE COURSE DATABASE
================================= */

const courses = [
    {
        id: "web-development",
        title: "Complete Web Development Bootcamp",
        category: "Development",
        instructor: "Daniel Roberts",
        rating: 4.9,
        students: 2450,
        duration: "12 weeks",
        lessons: 48,
        level: "Beginner",
        popularity: 2450,
        dateAdded: 8,
        image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=700&q=85",
        description: "Learn HTML, CSS and JavaScript by building practical projects."
    },

    {
        id: "ui-ux-design",
        title: "UI/UX Design Masterclass",
        category: "Design",
        instructor: "Sarah Mitchell",
        rating: 4.8,
        students: 1820,
        duration: "8 weeks",
        lessons: 36,
        level: "Beginner",
        popularity: 1820,
        dateAdded: 7,
        image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=700&q=85",
        description: "Master user interface and experience design from scratch."
    },

    {
        id: "digital-marketing",
        title: "Digital Marketing Strategy",
        category: "Marketing",
        instructor: "Michael Anderson",
        rating: 4.9,
        students: 3100,
        duration: "6 weeks",
        lessons: 30,
        level: "Beginner",
        popularity: 3100,
        dateAdded: 6,
        image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=700&q=85",
        description: "Understand SEO, social media and modern marketing strategies."
    },

    {
        id: "business-management",
        title: "Business Management Essentials",
        category: "Business",
        instructor: "Olivia Bennett",
        rating: 4.7,
        students: 1250,
        duration: "7 weeks",
        lessons: 32,
        level: "Intermediate",
        popularity: 1250,
        dateAdded: 5,
        image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=700&q=85",
        description: "Develop the skills to manage teams, projects and businesses."
    },

    {
        id: "python-programming",
        title: "Python Programming for Beginners",
        category: "Technology",
        instructor: "James Carter",
        rating: 4.9,
        students: 2800,
        duration: "10 weeks",
        lessons: 42,
        level: "Beginner",
        popularity: 2800,
        dateAdded: 4,
        image: "https://images.unsplash.com/photo-1526379095098-d400fd0bf935?auto=format&fit=crop&w=700&q=85",
        description: "Start programming with Python and build useful applications."
    },

    {
        id: "graphic-design",
        title: "Professional Graphic Design",
        category: "Design",
        instructor: "Emily Wilson",
        rating: 4.8,
        students: 1650,
        duration: "9 weeks",
        lessons: 38,
        level: "Intermediate",
        popularity: 1650,
        dateAdded: 3,
        image: "https://images.unsplash.com/photo-1626785774573-4b799315345d?auto=format&fit=crop&w=700&q=85",
        description: "Learn visual communication, branding and graphic design."
    },

    {
        id: "seo-mastery",
        title: "SEO and Content Marketing",
        category: "Marketing",
        instructor: "Michael Anderson",
        rating: 4.7,
        students: 980,
        duration: "5 weeks",
        lessons: 25,
        level: "Intermediate",
        popularity: 980,
        dateAdded: 2,
        image: "https://images.unsplash.com/photo-1432888622747-4eb9a8efeb07?auto=format&fit=crop&w=700&q=85",
        description: "Improve website visibility through SEO and content strategy."
    },

    {
        id: "leadership",
        title: "Leadership and Personal Growth",
        category: "Personal Development",
        instructor: "Olivia Bennett",
        rating: 4.8,
        students: 1450,
        duration: "6 weeks",
        lessons: 28,
        level: "Advanced",
        popularity: 1450,
        dateAdded: 1,
        image: "https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=700&q=85",
        description: "Build leadership, communication and decision-making skills."
    }
];


/* =================================
   COURSE CARD GENERATOR
================================= */

function generateCourseCard(course) {

    return `
        <article class="course-card">

            <a href="course-details.html?id=${course.id}"
                class="course-image">

                <img src="${course.image}"
                    alt="${course.title}"
                    loading="lazy">

                <span class="course-category">
                    ${course.category}
                </span>

            </a>

            <div class="course-content">

                <div class="course-rating">
                    <span>
                        <i class="fas fa-star"></i>
                        ${course.rating}
                    </span>

                    <small>
                        (${course.students.toLocaleString()} students)
                    </small>
                </div>

                <h3>
                    <a href="course-details.html?id=${course.id}">
                        ${course.title}
                    </a>
                </h3>

                <p class="course-description">
                    ${course.description}
                </p>

                <div class="course-instructor">
                    <span class="instructor-avatar">
                        ${course.instructor.charAt(0)}
                    </span>

                    <span>${course.instructor}</span>
                </div>

                <div class="course-meta">
                    <span>
                        <i class="far fa-clock"></i>
                        ${course.duration}
                    </span>

                    <span>
                        <i class="far fa-play-circle"></i>
                        ${course.lessons} lessons
                    </span>
                </div>

                <div class="course-card-level">
                    ${course.level}
                </div>

                <a href="course-details.html?id=${course.id}"
                    class="course-button">
                    View Course
                    <i class="fas fa-arrow-right"></i>
                </a>

            </div>

        </article>
    `;
}


/* =================================
   INITIAL COURSE DISPLAY
================================= */

const allCoursesContainer = document.getElementById("allCourses");





/* =================================
   COURSE SEARCH AND FILTER SYSTEM
================================= */

const courseSearchInput = document.getElementById("courseSearchInput");
const courseCount = document.getElementById("courseCount");
const emptyCourses = document.getElementById("emptyCourses");
const clearFiltersButton = document.getElementById("clearFilters");
const courseSort = document.getElementById("courseSort");

const categoryFilters = document.querySelectorAll(
    'input[name="category"]'
);

const levelFilters = document.querySelectorAll(
    'input[name="level"]'
);


/* =================================
   DISPLAY FILTERED COURSES
================================= */

function displayCourses() {

    if (!allCoursesContainer) return;

    const searchTerm = courseSearchInput
        ? courseSearchInput.value.toLowerCase().trim()
        : "";

    const selectedCategory = document.querySelector(
        'input[name="category"]:checked'
    )?.value || "All";

    const selectedLevels = Array.from(levelFilters)
        .filter(filter => filter.checked)
        .map(filter => filter.value);

    let filteredCourses = courses.filter(course => {

        const matchesSearch =
            course.title.toLowerCase().includes(searchTerm) ||
            course.description.toLowerCase().includes(searchTerm) ||
            course.instructor.toLowerCase().includes(searchTerm) ||
            course.category.toLowerCase().includes(searchTerm);

        const matchesCategory =
            selectedCategory === "All" ||
            course.category === selectedCategory;

        const matchesLevel =
            selectedLevels.length === 0 ||
            selectedLevels.includes(course.level);

        return matchesSearch && matchesCategory && matchesLevel;

    });


    /* SORT COURSES */

    const sortValue = courseSort ? courseSort.value : "popular";

    if (sortValue === "popular") {
        filteredCourses.sort(
            (a, b) => b.popularity - a.popularity
        );
    }

    if (sortValue === "rating") {
        filteredCourses.sort(
            (a, b) => b.rating - a.rating
        );
    }

    if (sortValue === "newest") {
        filteredCourses.sort(
            (a, b) => b.dateAdded - a.dateAdded
        );
    }


    /* UPDATE COURSE COUNT */

    if (courseCount) {
        courseCount.textContent =
            `${filteredCourses.length} ${filteredCourses.length === 1 ? "course" : "courses"} available`;
    }


    /* DISPLAY COURSE CARDS */

    allCoursesContainer.innerHTML = filteredCourses
        .map(course => generateCourseCard(course))
        .join("");


    /* DISPLAY EMPTY STATE */

    if (emptyCourses) {
        emptyCourses.hidden = filteredCourses.length !== 0;
    }

}


/* =================================
   SEARCH EVENT
================================= */

if (courseSearchInput) {
    courseSearchInput.addEventListener("input", displayCourses);
}


/* =================================
   CATEGORY FILTER EVENT
================================= */

categoryFilters.forEach(filter => {
    filter.addEventListener("change", displayCourses);
});


/* =================================
   LEVEL FILTER EVENT
================================= */

levelFilters.forEach(filter => {
    filter.addEventListener("change", displayCourses);
});


/* =================================
   SORT EVENT
================================= */

if (courseSort) {
    courseSort.addEventListener("change", displayCourses);
}


/* =================================
   CLEAR ALL FILTERS
================================= */

if (clearFiltersButton) {

    clearFiltersButton.addEventListener("click", () => {

        if (courseSearchInput) {
            courseSearchInput.value = "";
        }

        categoryFilters.forEach(filter => {
            filter.checked = filter.value === "All";
        });

        levelFilters.forEach(filter => {
            filter.checked = false;
        });

        if (courseSort) {
            courseSort.value = "popular";
        }

        displayCourses();

    });

}


/* =================================
   HOMEPAGE CATEGORY URL SUPPORT
================================= */

const pageParameters = new URLSearchParams(window.location.search);

const requestedCategory = pageParameters.get("category");

if (requestedCategory) {

    const matchingCategory = Array.from(categoryFilters).find(
        filter =>
            filter.value.toLowerCase() === requestedCategory.toLowerCase()
    );

    if (matchingCategory) {
        matchingCategory.checked = true;
    }

}


/* =================================
   INITIALISE COURSE CATALOGUE
================================= */

displayCourses();
