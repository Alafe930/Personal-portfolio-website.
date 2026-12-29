
const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

if (menuToggle && navMenu) {

    menuToggle.addEventListener("click", () => {

        const isOpen = navMenu.classList.toggle("open");

        menuToggle.innerHTML = isOpen
            ? '<i class="fas fa-times"></i>'
            : '<i class="fas fa-bars"></i>';

        menuToggle.setAttribute("aria-expanded", isOpen);
        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Close navigation" : "Open navigation"
        );

    });

    navMenu.querySelectorAll(".nav-link").forEach((link) => {

        link.addEventListener("click", () => {

            navMenu.classList.remove("open");

            menuToggle.innerHTML = '<i class="fas fa-bars"></i>';
            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.setAttribute("aria-label", "Open navigation");

        });

    });

}



// =================================
// FEATURED COURSES
// =================================

const featuredCourses = [
    {
        id: "web-development",
        title: "Complete Web Development Bootcamp",
        category: "Development",
        instructor: "Daniel Roberts",
        rating: "4.9",
        students: "2,450",
        duration: "12 weeks",
        lessons: "48 lessons",
        image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=700&q=85",
        description: "Learn HTML, CSS and JavaScript by building practical projects."
    },

    {
        id: "ui-ux-design",
        title: "UI/UX Design Masterclass",
        category: "Design",
        instructor: "Sarah Mitchell",
        rating: "4.8",
        students: "1,820",
        duration: "8 weeks",
        lessons: "36 lessons",
        image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=700&q=85",
        description: "Master user interface and experience design from scratch."
    },

    {
        id: "digital-marketing",
        title: "Digital Marketing Strategy",
        category: "Marketing",
        instructor: "Michael Anderson",
        rating: "4.9",
        students: "3,100",
        duration: "6 weeks",
        lessons: "30 lessons",
        image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=700&q=85",
        description: "Understand SEO, social media and modern marketing strategies."
    }
];

const featuredContainer = document.getElementById("featuredCourses");

if (featuredContainer) {

    featuredContainer.innerHTML = featuredCourses.map(course => `
        <article class="course-card">

            <div class="course-image">

                <img src="${course.image}" alt="${course.title}">

                <span class="course-category">
                    ${course.category}
                </span>

            </div>

            <div class="course-content">

                <div class="course-rating">
                    <span>
                        <i class="fas fa-star"></i>
                        ${course.rating}
                    </span>

                    <small>${course.students} students</small>
                </div>

                <h3>${course.title}</h3>

                <p class="course-description">
                    ${course.description}
                </p>

                <div class="course-instructor">
                    <div class="instructor-avatar">
                        ${course.instructor.charAt(0)}
                    </div>

                    <span>${course.instructor}</span>
                </div>

                <div class="course-meta">

                    <span>
                        <i class="far fa-clock"></i>
                        ${course.duration}
                    </span>

                    <span>
                        <i class="fas fa-book-open"></i>
                        ${course.lessons}
                    </span>

                </div>

                <a href="course-details.html?id=${course.id}"
                   class="course-button">

                    View Course
                    <i class="fas fa-arrow-right"></i>

                </a>

            </div>

        </article>
    `).join("");

}



// AUTOMATIC COPYRIGHT YEAR

const currentYear = document.getElementById("currentYear");

if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
}

