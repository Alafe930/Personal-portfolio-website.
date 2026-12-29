
/* =================================
   COURSE DETAILS PAGE
================================= */

// Get course ID from the URL

const detailsParams = new URLSearchParams(window.location.search);
const courseId = detailsParams.get("id");

// Find the selected course

const selectedCourse = courses.find(
    course => course.id === courseId
);


/* =================================
   PAGE ELEMENTS
================================= */

const courseTitle = document.getElementById("courseTitle");
const courseCategory = document.getElementById("courseCategory");
const courseDescription = document.getElementById("courseDescription");
const courseRating = document.getElementById("courseRating");
const courseStudents = document.getElementById("courseStudents");
const courseInstructor = document.getElementById("courseInstructor");
const instructorAvatar = document.getElementById("instructorAvatar");
const courseDuration = document.getElementById("courseDuration");
const courseLessons = document.getElementById("courseLessons");
const courseLevel = document.getElementById("courseLevel");
const courseImage = document.getElementById("courseImage");
const courseOverview = document.getElementById("courseOverview");
const courseObjectives = document.getElementById("courseObjectives");
const courseCurriculum = document.getElementById("courseCurriculum");
const curriculumCount = document.getElementById("curriculumCount");
const breadcrumbTitle = document.getElementById("breadcrumbTitle");
const enrolButton = document.getElementById("enrolButton");


/* =================================
   COURSE LEARNING CONTENT
================================= */

const courseContent = {

    "web-development": {
        overview: "Learn how to create modern websites using HTML, CSS and JavaScript. This practical course introduces you to the fundamentals of frontend development and guides you through building responsive websites.",

        objectives: [
            "Understand HTML structure and semantic elements.",
            "Style websites using modern CSS.",
            "Create responsive layouts for mobile devices.",
            "Understand JavaScript fundamentals.",
            "Build interactive website features.",
            "Complete practical frontend projects."
        ],

        curriculum: [
            {
                title: "Module 1: Introduction to Web Development",
                lessons: [
                    "How the Web Works",
                    "Introduction to HTML",
                    "Your First Web Page"
                ]
            },
            {
                title: "Module 2: HTML Fundamentals",
                lessons: [
                    "HTML Elements and Attributes",
                    "Forms and Input Elements",
                    "Semantic HTML"
                ]
            },
            {
                title: "Module 3: CSS Fundamentals",
                lessons: [
                    "CSS Selectors and Properties",
                    "Flexbox and Grid",
                    "Responsive Web Design"
                ]
            },
            {
                title: "Module 4: JavaScript Essentials",
                lessons: [
                    "Variables and Data Types",
                    "Functions and Events",
                    "DOM Manipulation"
                ]
            },
            {
                title: "Module 5: Practical Projects",
                lessons: [
                    "Build a Landing Page",
                    "Create an Interactive Website",
                    "Final Portfolio Project"
                ]
            }
        ]
    },


    "ui-ux-design": {
        overview: "Explore the principles of user interface and user experience design. Learn how to understand user needs, structure digital products and create attractive, accessible interfaces.",

        objectives: [
            "Understand UI and UX design principles.",
            "Research and understand user needs.",
            "Create user personas and user journeys.",
            "Build wireframes and prototypes.",
            "Understand visual design principles.",
            "Develop a professional design portfolio."
        ],

        curriculum: [
            {
                title: "Module 1: Introduction to UI/UX",
                lessons: [
                    "Understanding UI and UX",
                    "The Design Process",
                    "Design Thinking"
                ]
            },
            {
                title: "Module 2: User Research",
                lessons: [
                    "Understanding Users",
                    "User Personas",
                    "User Journey Mapping"
                ]
            },
            {
                title: "Module 3: Interface Design",
                lessons: [
                    "Typography and Colour",
                    "Layout and Spacing",
                    "Visual Hierarchy"
                ]
            },
            {
                title: "Module 4: Wireframing and Prototyping",
                lessons: [
                    "Creating Wireframes",
                    "Interactive Prototypes",
                    "Usability Testing"
                ]
            }
        ]
    },


    "digital-marketing": {
        overview: "Learn how modern businesses attract customers online. Explore search engine optimisation, social media marketing, content creation and digital marketing strategy.",

        objectives: [
            "Understand digital marketing fundamentals.",
            "Learn search engine optimisation.",
            "Develop social media strategies.",
            "Create effective marketing content.",
            "Understand online advertising.",
            "Measure campaign performance."
        ],

        curriculum: [
            {
                title: "Module 1: Digital Marketing Basics",
                lessons: [
                    "Introduction to Digital Marketing",
                    "Understanding Online Audiences",
                    "Marketing Strategies"
                ]
            },
            {
                title: "Module 2: Search Engine Optimisation",
                lessons: [
                    "How Search Engines Work",
                    "Keyword Research",
                    "On-Page SEO"
                ]
            },
            {
                title: "Module 3: Social Media Marketing",
                lessons: [
                    "Social Media Platforms",
                    "Content Planning",
                    "Audience Engagement"
                ]
            },
            {
                title: "Module 4: Analytics",
                lessons: [
                    "Understanding Marketing Metrics",
                    "Campaign Performance",
                    "Reporting Results"
                ]
            }
        ]
    },


    "business-management": {
        overview: "Build foundational business management skills. Explore planning, leadership, operations and effective decision-making in modern organisations.",

        objectives: [
            "Understand business management principles.",
            "Develop planning skills.",
            "Understand team management.",
            "Improve business communication.",
            "Learn basic financial management.",
            "Make informed business decisions."
        ],

        curriculum: [
            {
                title: "Module 1: Business Foundations",
                lessons: [
                    "Introduction to Business",
                    "Business Structures",
                    "Business Planning"
                ]
            },
            {
                title: "Module 2: Management",
                lessons: [
                    "Management Principles",
                    "Team Leadership",
                    "Decision Making"
                ]
            },
            {
                title: "Module 3: Business Operations",
                lessons: [
                    "Operations Management",
                    "Customer Relations",
                    "Business Communication"
                ]
            }
        ]
    },


    "python-programming": {
        overview: "Begin your programming journey with Python. Learn programming fundamentals, work with data and build small applications through practical exercises.",

        objectives: [
            "Understand Python syntax.",
            "Work with variables and data types.",
            "Use conditions and loops.",
            "Write reusable functions.",
            "Work with lists and dictionaries.",
            "Build simple Python applications."
        ],

        curriculum: [
            {
                title: "Module 1: Getting Started with Python",
                lessons: [
                    "Introduction to Python",
                    "Installing Python",
                    "Your First Python Program"
                ]
            },
            {
                title: "Module 2: Python Fundamentals",
                lessons: [
                    "Variables and Data Types",
                    "Operators",
                    "Input and Output"
                ]
            },
            {
                title: "Module 3: Control Flow",
                lessons: [
                    "Conditional Statements",
                    "For and While Loops",
                    "Working with Functions"
                ]
            },
            {
                title: "Module 4: Data Structures",
                lessons: [
                    "Lists and Tuples",
                    "Dictionaries and Sets",
                    "Working with Files"
                ]
            }
        ]
    },


    "graphic-design": {
        overview: "Learn the foundations of professional graphic design. Explore visual communication, typography, colours, composition and brand identity.",

        objectives: [
            "Understand graphic design principles.",
            "Use colour effectively.",
            "Understand typography and composition.",
            "Create visual layouts.",
            "Develop brand identity concepts.",
            "Build a design portfolio."
        ],

        curriculum: [
            {
                title: "Module 1: Design Fundamentals",
                lessons: [
                    "Introduction to Graphic Design",
                    "Elements of Design",
                    "Principles of Design"
                ]
            },
            {
                title: "Module 2: Colour and Typography",
                lessons: [
                    "Colour Theory",
                    "Typography Fundamentals",
                    "Visual Hierarchy"
                ]
            },
            {
                title: "Module 3: Brand Design",
                lessons: [
                    "Understanding Branding",
                    "Logo Design",
                    "Brand Identity"
                ]
            }
        ]
    },


    "seo-mastery": {
        overview: "Discover how search engines rank websites and how businesses improve their online visibility through search engine optimisation and content strategy.",

        objectives: [
            "Understand search engine optimisation.",
            "Perform keyword research.",
            "Improve website content.",
            "Understand technical SEO basics.",
            "Develop content strategies.",
            "Monitor SEO performance."
        ],

        curriculum: [
            {
                title: "Module 1: SEO Fundamentals",
                lessons: [
                    "Introduction to SEO",
                    "Search Engine Algorithms",
                    "Keyword Research"
                ]
            },
            {
                title: "Module 2: On-Page SEO",
                lessons: [
                    "Content Optimisation",
                    "Title Tags and Meta Descriptions",
                    "Internal Linking"
                ]
            },
            {
                title: "Module 3: SEO Performance",
                lessons: [
                    "SEO Analytics",
                    "Search Performance",
                    "Content Strategy"
                ]
            }
        ]
    },


    "leadership": {
        overview: "Develop leadership and personal growth skills. Learn about communication, emotional intelligence, teamwork and effective decision-making.",

        objectives: [
            "Understand leadership principles.",
            "Improve communication skills.",
            "Develop emotional intelligence.",
            "Build effective teams.",
            "Improve decision-making.",
            "Create personal development goals."
        ],

        curriculum: [
            {
                title: "Module 1: Leadership Foundations",
                lessons: [
                    "Understanding Leadership",
                    "Leadership Styles",
                    "Personal Leadership"
                ]
            },
            {
                title: "Module 2: Communication",
                lessons: [
                    "Effective Communication",
                    "Active Listening",
                    "Conflict Resolution"
                ]
            },
            {
                title: "Module 3: Personal Growth",
                lessons: [
                    "Goal Setting",
                    "Time Management",
                    "Continuous Improvement"
                ]
            }
        ]
    }

};


/* =================================
   DISPLAY SELECTED COURSE
================================= */

function displayCourseDetails() {

    if (!selectedCourse) {

        document.querySelector(".details-hero").innerHTML = `
            <div class="container">
                <h2>Course Not Found</h2>
                <p>This course does not exist or may have been removed.</p>
                <a href="courses.html" class="nav-cta">
                    Browse Courses
                </a>
            </div>
        `;

        return;
    }

    const content = courseContent[selectedCourse.id];

    if (!content) return;

    document.title = `${selectedCourse.title} | LearnSpace`;

    courseTitle.textContent = selectedCourse.title;
    courseCategory.textContent = selectedCourse.category;
    courseDescription.textContent = selectedCourse.description;

    courseRating.textContent = selectedCourse.rating.toFixed(1);

    courseStudents.textContent =
        `${selectedCourse.students.toLocaleString()} students`;

    courseInstructor.textContent = selectedCourse.instructor;

    instructorAvatar.textContent =
        selectedCourse.instructor.charAt(0);

    courseDuration.textContent = selectedCourse.duration;
    courseLessons.textContent =
        `${selectedCourse.lessons} lessons`;

    courseLevel.textContent = selectedCourse.level;

    courseImage.src = selectedCourse.image;
    courseImage.alt = selectedCourse.title;

    courseOverview.textContent = content.overview;

    breadcrumbTitle.textContent = selectedCourse.title;

    displayObjectives(content.objectives);
    displayCurriculum(content.curriculum);

}


/* =================================
   DISPLAY LEARNING OBJECTIVES
================================= */

function displayObjectives(objectives) {

    courseObjectives.innerHTML = objectives.map(objective => `
        <div class="objective-item">
            <i class="fas fa-check-circle"></i>
            <span>${objective}</span>
        </div>
    `).join("");

}


/* =================================
   DISPLAY COURSE CURRICULUM
================================= */

function displayCurriculum(modules) {

    curriculumCount.textContent =
        `${modules.length} modules`;

    courseCurriculum.innerHTML = modules.map(module => `
        <div class="curriculum-module">

            <h3>${module.title}</h3>

            <ul>
                ${module.lessons.map(lesson => `
                    <li>
                        <i class="far fa-play-circle"></i>
                        ${lesson}
                    </li>
                `).join("")}
            </ul>

        </div>
    `).join("");

}


/* =================================
   COURSE ENROLMENT
================================= */

function enrolInCourse() {

    if (!selectedCourse) return;

    let enrolledCourses = JSON.parse(
        localStorage.getItem("learnspaceEnrolled") || "[]"
    );

    const alreadyEnrolled = enrolledCourses.some(
        course => course.id === selectedCourse.id
    );

    if (alreadyEnrolled) {

        alert("You are already enrolled in this course!");

        window.location.href = "dashboard.html";

        return;
    }

    enrolledCourses.push({
        id: selectedCourse.id,
        title: selectedCourse.title,
        category: selectedCourse.category,
        instructor: selectedCourse.instructor,
        image: selectedCourse.image,
        duration: selectedCourse.duration,
        lessons: selectedCourse.lessons,
        level: selectedCourse.level,
        progress: 0,
        enrolledAt: new Date().toISOString()
    });

    localStorage.setItem(
        "learnspaceEnrolled",
        JSON.stringify(enrolledCourses)
    );

    alert("Congratulations! You have successfully enrolled.");

    window.location.href = "dashboard.html";

}


/* =================================
   INITIALISE PAGE
================================= */

displayCourseDetails();

if (enrolButton) {
    enrolButton.addEventListener("click", enrolInCourse);
}


