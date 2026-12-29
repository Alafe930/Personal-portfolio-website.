
/* =================================
   LEARNSPACE LEARNING ROOM
================================= */

// Demo curriculum for each course
const courseCurriculum = {
    "web-development": [
        {
            title: "Introduction to Web Development",
            description: "Understand how websites work and explore the technologies used to build them."
        },
        {
            title: "HTML Fundamentals",
            description: "Learn how to structure web pages using HTML elements and semantic tags."
        },
        {
            title: "CSS Fundamentals",
            description: "Learn how to style websites using colors, typography, spacing and layouts."
        },
        {
            title: "Responsive Web Design",
            description: "Build websites that adapt to mobile phones, tablets and desktop screens."
        },
        {
            title: "JavaScript Essentials",
            description: "Understand variables, functions, conditions, loops and basic programming logic."
        },
        {
            title: "Building Your First Project",
            description: "Combine HTML, CSS and JavaScript to create a practical website."
        }
    ],

    "ui-ux-design": [
        {
            title: "Introduction to UI and UX",
            description: "Understand the difference between user interface and user experience design."
        },
        {
            title: "Design Principles",
            description: "Explore alignment, contrast, hierarchy, spacing and visual balance."
        },
        {
            title: "Understanding User Research",
            description: "Learn how to understand users and identify their needs."
        },
        {
            title: "Wireframing and Prototyping",
            description: "Explore the process of planning and testing digital interfaces."
        },
        {
            title: "Creating Your First Design",
            description: "Apply design principles to a practical interface project."
        }
    ],

    "digital-marketing": [
        {
            title: "Introduction to Digital Marketing",
            description: "Understand digital marketing channels and their importance."
        },
        {
            title: "Social Media Marketing",
            description: "Learn how businesses use social platforms to reach customers."
        },
        {
            title: "Content Marketing",
            description: "Explore content planning, creation and distribution."
        },
        {
            title: "Email Marketing",
            description: "Understand email campaigns and audience engagement."
        },
        {
            title: "Marketing Analytics",
            description: "Learn how to measure and interpret marketing performance."
        }
    ],

    "business-management": [
        {
            title: "Introduction to Management",
            description: "Understand the responsibilities and principles of business management."
        },
        {
            title: "Leadership Skills",
            description: "Explore leadership styles and effective decision-making."
        },
        {
            title: "Business Planning",
            description: "Learn how to develop and organize a business plan."
        },
        {
            title: "Team Management",
            description: "Understand communication, delegation and team coordination."
        },
        {
            title: "Business Growth",
            description: "Explore strategies for improving business performance."
        }
    ],

    "python-programming": [
        {
            title: "Getting Started with Python",
            description: "Understand Python and prepare for your first programming exercise."
        },
        {
            title: "Variables and Data Types",
            description: "Learn how to store and work with different types of information."
        },
        {
            title: "Conditions and Loops",
            description: "Use conditional statements and loops to control program behaviour."
        },
        {
            title: "Functions",
            description: "Learn how to create reusable blocks of Python code."
        },
        {
            title: "Working with Lists",
            description: "Understand how to store and manipulate collections of data."
        },
        {
            title: "Your First Python Project",
            description: "Apply your knowledge to a beginner-friendly programming project."
        }
    ],

    "graphic-design": [
        {
            title: "Introduction to Graphic Design",
            description: "Understand the role of visual communication in graphic design."
        },
        {
            title: "Colour Theory",
            description: "Explore colour combinations, contrast and visual harmony."
        },
        {
            title: "Typography",
            description: "Learn how to select and combine fonts effectively."
        },
        {
            title: "Layout and Composition",
            description: "Understand how to arrange visual elements."
        },
        {
            title: "Designing a Poster",
            description: "Apply your design knowledge to a practical poster project."
        }
    ],

    "seo-mastery": [
        {
            title: "Introduction to SEO",
            description: "Understand search engines and how search engine optimization works."
        },
        {
            title: "Keyword Research",
            description: "Learn how to identify useful search terms."
        },
        {
            title: "On-Page SEO",
            description: "Explore titles, headings, content and page optimization."
        },
        {
            title: "Technical SEO",
            description: "Understand website structure, indexing and technical performance."
        },
        {
            title: "SEO Performance",
            description: "Learn how to evaluate SEO performance."
        }
    ],

    "leadership": [
        {
            title: "Understanding Leadership",
            description: "Explore leadership principles and responsibilities."
        },
        {
            title: "Communication Skills",
            description: "Develop effective communication and listening skills."
        },
        {
            title: "Decision Making",
            description: "Understand how to evaluate options and make decisions."
        },
        {
            title: "Emotional Intelligence",
            description: "Explore self-awareness and interpersonal skills."
        },
        {
            title: "Personal Growth Plan",
            description: "Create a practical plan for your continued development."
        }
    ]
};


/* =================================
   WEB DEVELOPMENT LESSON MATERIALS
================================= */

const webDevelopmentMaterials = [
    {
        heading: "Introduction to Web Development",

        content: `
            <p>
                Web development is the process of creating websites
                and web applications that people access through
                the internet.
            </p>

            <h3>How Websites Work</h3>

            <p>
                When you visit a website, your browser requests
                information from a web server. The server responds
                with files that your browser displays as a webpage.
            </p>

            <h3>Three Important Technologies</h3>

            <ul>
                <li><strong>HTML:</strong> Provides the structure of a webpage.</li>
                <li><strong>CSS:</strong> Controls the appearance and layout.</li>
                <li><strong>JavaScript:</strong> Adds interaction and functionality.</li>
            </ul>

            <div class="lesson-key-points">
                <h3>Key Takeaways</h3>
                <ul>
                    <li>Web development involves building websites.</li>
                    <li>HTML, CSS and JavaScript serve different purposes.</li>
                    <li>A browser displays the webpage to the user.</li>
                </ul>
            </div>

            <div class="lesson-exercise">
                <h3><i class="fas fa-pen"></i> Practice Exercise</h3>
                <p>
                    Identify three websites you use regularly.
                    Think about their structure, appearance and
                    interactive features.
                </p>
            </div>
        `
    },

    {
        heading: "HTML Fundamentals",

        content: `
            <p>
                HTML stands for HyperText Markup Language.
                It is used to structure the content of web pages.
            </p>

            <h3>Basic HTML Structure</h3>

            <p>
                An HTML document contains elements such as headings,
                paragraphs, images, links and sections.
            </p>

            <h3>Common HTML Elements</h3>

            <ul>
                <li><strong>h1:</strong> Main page heading.</li>
                <li><strong>p:</strong> Paragraph.</li>
                <li><strong>a:</strong> Hyperlink.</li>
                <li><strong>img:</strong> Image.</li>
                <li><strong>div:</strong> General content container.</li>
                <li><strong>section:</strong> Thematic page section.</li>
            </ul>

            <div class="lesson-key-points">
                <h3>Key Takeaways</h3>
                <ul>
                    <li>HTML provides webpage structure.</li>
                    <li>HTML elements use tags.</li>
                    <li>Semantic elements help describe content meaning.</li>
                </ul>
            </div>

            <div class="lesson-exercise">
                <h3><i class="fas fa-pen"></i> Practice Exercise</h3>
                <p>
                    Create a simple HTML page containing a heading,
                    two paragraphs and a link.
                </p>
            </div>
        `
    },

    {
        heading: "CSS Fundamentals",

        content: `
            <p>
                CSS stands for Cascading Style Sheets.
                It controls how HTML elements look on a webpage.
            </p>

            <h3>What CSS Can Do</h3>

            <ul>
                <li>Change text colours and font sizes.</li>
                <li>Add backgrounds and borders.</li>
                <li>Control spacing and alignment.</li>
                <li>Create layouts using Flexbox and Grid.</li>
            </ul>

            <h3>CSS Selectors</h3>

            <p>
                Selectors identify the HTML elements you want
                to style. Common examples include element,
                class and ID selectors.
            </p>

            <div class="lesson-key-points">
                <h3>Key Takeaways</h3>
                <ul>
                    <li>CSS controls visual presentation.</li>
                    <li>Selectors target HTML elements.</li>
                    <li>Responsive CSS helps websites fit different screens.</li>
                </ul>
            </div>

            <div class="lesson-exercise">
                <h3><i class="fas fa-pen"></i> Practice Exercise</h3>
                <p>
                    Create a CSS file and use it to change the
                    background colour, heading colour and font
                    size of your HTML page.
                </p>
            </div>
        `
    }
];


/* =================================
   WEB DEVELOPMENT QUIZ QUESTIONS
================================= */

const webDevelopmentQuizzes = [
    {
        questions: [
            {
                question: "What does HTML stand for?",
                options: [
                    "HyperText Markup Language",
                    "HighText Machine Language",
                    "Hyper Transfer Main Language",
                    "Home Tool Markup Language"
                ],
                answer: 0,
                explanation: "HTML stands for HyperText Markup Language."
            },
            {
                question: "Which technology is responsible for styling webpages?",
                options: [
                    "JavaScript",
                    "CSS",
                    "Python",
                    "SQL"
                ],
                answer: 1,
                explanation: "CSS controls the visual appearance and layout of webpages."
            },
            {
                question: "Which HTML element creates a hyperlink?",
                options: [
                    "<img>",
                    "<div>",
                    "<a>",
                    "<p>"
                ],
                answer: 2,
                explanation: "The anchor element <a> creates hyperlinks."
            }
        ]
    },

    {
        questions: [
            {
                question: "Which declaration creates a main heading in HTML?",
                options: [
                    "<p>",
                    "<h1>",
                    "<section>",
                    "<footer>"
                ],
                answer: 1,
                explanation: "The h1 element represents the main heading."
            },
            {
                question: "Which attribute specifies a link destination?",
                options: [
                    "src",
                    "class",
                    "href",
                    "alt"
                ],
                answer: 2,
                explanation: "The href attribute specifies the destination of a hyperlink."
            },
            {
                question: "Which element displays an image?",
                options: [
                    "<image>",
                    "<picture>",
                    "<img>",
                    "<src>"
                ],
                answer: 2,
                explanation: "The img element embeds an image in an HTML document."
            }
        ]
    },

    {
        questions: [
            {
                question: "What does CSS stand for?",
                options: [
                    "Creative Style System",
                    "Cascading Style Sheets",
                    "Computer Style Structure",
                    "Colour Styling System"
                ],
                answer: 1,
                explanation: "CSS stands for Cascading Style Sheets."
            },
            {
                question: "Which selector targets an element using its class?",
                options: [
                    "#",
                    ".",
                    "*",
                    "@"
                ],
                answer: 1,
                explanation: "A period (.) is used to target a class selector."
            },
            {
                question: "Which CSS property changes text colour?",
                options: [
                    "background",
                    "font-size",
                    "color",
                    "border"
                ],
                answer: 2,
                explanation: "The color property changes text colour."
            }
        ]
    }
];



// =================================
// GET COURSE INFORMATION
// =================================

const getCurrentCourse = () => {
    const params = new URLSearchParams(window.location.search);
    const courseId = params.get("id");

    const enrolledCourses = JSON.parse(
        localStorage.getItem("learnspaceEnrolled") || "[]"
    );

    const enrolledCourse = enrolledCourses.find(
        course => course.id === courseId
    );

    if (!enrolledCourse) {
        return null;
    }

    return enrolledCourse;
};


// =================================
// INITIALIZE LEARNING ROOM
// =================================

const currentCourse = getCurrentCourse();

let currentLessonIndex = 0;
let completedLessons = [];

const courseTitle = document.getElementById("learningCourseTitle");
const instructorName = document.getElementById("learningInstructor");
const lessonTitle = document.getElementById("lessonTitle");
const lessonDescription = document.getElementById("lessonDescription");
const lessonNumber = document.getElementById("lessonNumber");
const curriculumList = document.getElementById("curriculumList");

const previousButton = document.getElementById("previousLesson");
const nextButton = document.getElementById("nextLesson");
const completeButton = document.getElementById("completeLesson");

const progressText = document.getElementById("courseProgressText");
const progressBar = document.getElementById("courseProgressBar");
const lessonCount = document.getElementById("lessonCount");

let lessons = [];


// =================================
// SAVE COURSE PROGRESS
// =================================

const saveCourseProgress = () => {
    if (!currentCourse || lessons.length === 0) return;

    const progress = Math.round(
        (completedLessons.length / lessons.length) * 100
    );

    const enrolledCourses = JSON.parse(
        localStorage.getItem("learnspaceEnrolled") || "[]"
    );

    const updatedCourses = enrolledCourses.map(course => {
        if (course.id === currentCourse.id) {
            return {
                ...course,
                progress: progress,
                completedLessons: completedLessons
            };
        }

        return course;
    });

    localStorage.setItem(
        "learnspaceEnrolled",
        JSON.stringify(updatedCourses)
    );

    updateProgressDisplay(progress);
};


// =================================
// UPDATE PROGRESS DISPLAY
// =================================

const updateProgressDisplay = (progress) => {
    if (progressText) {
        progressText.textContent = `${progress}%`;
    }

    if (progressBar) {
        progressBar.style.width = `${progress}%`;
    }
};


// =================================
// DISPLAY CURRICULUM
// =================================

const displayCurriculum = () => {
    if (!curriculumList) return;

    curriculumList.innerHTML = "";

    lessons.forEach((lesson, index) => {
        const isCompleted = completedLessons.includes(index);
        const isActive = currentLessonIndex === index;

        const lessonItem = document.createElement("button");

        lessonItem.type = "button";

        lessonItem.className = "curriculum-lesson";

        if (isActive) {
            lessonItem.classList.add("active");
        }

        if (isCompleted) {
            lessonItem.classList.add("completed");
        }

        lessonItem.innerHTML = `
            <span class="curriculum-lesson-icon">
                <i class="fas ${
                    isCompleted ? "fa-check-circle" : "fa-play-circle"
                }"></i>
            </span>

            <span class="curriculum-lesson-info">
                <strong>${index + 1}. ${lesson.title}</strong>
                <small>${isCompleted ? "Completed" : "Not completed"}</small>
            </span>

            <i class="fas fa-chevron-right curriculum-arrow"></i>
        `;

        lessonItem.addEventListener("click", () => {
            currentLessonIndex = index;
            displayCurrentLesson();
        });

        curriculumList.appendChild(lessonItem);
    });
};


// =================================
// DISPLAY SELECTED LESSON
// =================================

Let displayCurrentLesson = () => {
    const lesson = lessons[currentLessonIndex];

    if (!lesson) return;

    lessonNumber.textContent =
        `LESSON ${String(currentLessonIndex + 1).padStart(2, "0")}`;

    lessonTitle.textContent = lesson.title;

    lessonDescription.textContent = lesson.description;
    
    // Display lesson materials
    const materialHeading = document.getElementById("materialHeading");
    const lessonMaterial = document.getElementById("lessonMaterial");

    const material = currentCourse.id === "web-development"
        ? webDevelopmentMaterials[currentLessonIndex]
        : null;

    if (materialHeading && lessonMaterial) {
        if (material) {
            materialHeading.textContent = material.heading;
            lessonMaterial.innerHTML = material.content;
        } else {
            materialHeading.textContent = lesson.title;

            lessonMaterial.innerHTML = `
                <p>${lesson.description}</p>
                <p>
                    Detailed learning materials for this lesson
                    will be added soon.
                </p>
            `;
        }
    }


    const isCompleted = completedLessons.includes(currentLessonIndex);

    completeButton.disabled = isCompleted;

    completeButton.innerHTML = isCompleted
        ? 'Completed <i class="fas fa-check-circle"></i>'
        : 'Mark as Complete <i class="fas fa-check"></i>';

    previousButton.disabled = currentLessonIndex === 0;

    nextButton.disabled = currentLessonIndex === lessons.length - 1;

    displayCurriculum();
};


// =================================
// LESSON NAVIGATION
// =================================

previousButton.addEventListener("click", () => {
    if (currentLessonIndex > 0) {
        currentLessonIndex--;
        displayCurrentLesson();
    }
});

nextButton.addEventListener("click", () => {
    if (currentLessonIndex < lessons.length - 1) {
        currentLessonIndex++;
        displayCurrentLesson();
    }
});


// =================================
// COMPLETE LESSON
// =================================

completeButton.addEventListener("click", () => {
    if (completedLessons.includes(currentLessonIndex)) {
        return;
    }

    completedLessons.push(currentLessonIndex);

    saveCourseProgress();

    displayCurrentLesson();

    if (completedLessons.length === lessons.length) {
    alert("Congratulations! You have completed this course.");

    const certificateLink =
        `certificate.html?id=${encodeURIComponent(currentCourse.id)}`;

    window.location.href = certificateLink;
}
    } else {
        alert("Lesson completed successfully!");
    }
});


// =================================
// START LEARNING ROOM
// =================================

const initializeLearningRoom = () => {

    if (!currentCourse) {
        document.querySelector(".learning-content").innerHTML = `
            <div class="container">
                <div class="dashboard-empty">
                    <h2>Course not found</h2>
                    <p>
                        This course is not in your enrolled courses.
                        Please return to your dashboard.
                    </p>
                    <a href="dashboard.html">Back to My Learning</a>
                </div>
            </div>
        `;

        return;
    }

    lessons = courseCurriculum[currentCourse.id] || [];

    if (lessons.length === 0) {
        curriculumList.textContent = "No lessons are available yet.";
        return;
    }

    courseTitle.textContent = currentCourse.title;

    instructorName.textContent =
        `Instructor: ${currentCourse.instructor}`;

    lessonCount.textContent = `${lessons.length} Lessons`;

    completedLessons = Array.isArray(currentCourse.completedLessons)
        ? currentCourse.completedLessons.filter(
            index => Number.isInteger(index) &&
            index >= 0 &&
            index < lessons.length
        )
        : [];

    currentLessonIndex = 0;

    saveCourseProgress();

    displayCurrentLesson();
};

initializeLearningRoom();



/* =================================
   LESSON QUIZ FUNCTIONALITY
================================= */

const renderLessonQuiz = () => {
    const quizContainer = document.getElementById("quizContainer");
    const quizResult = document.getElementById("quizResult");

    if (!quizContainer || !quizResult) return;

    quizResult.innerHTML = "";

    if (currentCourse.id !== "web-development") {
        quizContainer.innerHTML = `
            <p class="quiz-empty">
                Quizzes for this course are coming soon.
            </p>
        `;
        return;
    }

    const quiz = webDevelopmentQuizzes[currentLessonIndex];

    if (!quiz) {
        quizContainer.innerHTML = `
            <p class="quiz-empty">
                No quiz is available for this lesson yet.
            </p>
        `;
        return;
    }

    quizContainer.innerHTML = "";

    quiz.questions.forEach((question, questionIndex) => {
        const questionElement = document.createElement("div");

        questionElement.className = "quiz-question";

        const optionsHTML = question.options.map((option, optionIndex) => `
            <label class="quiz-option">
                <input
                    type="radio"
                    name="question-${questionIndex}"
                    value="${optionIndex}"
                >
                <span>${option}</span>
            </label>
        `).join("");

        questionElement.innerHTML = `
            <h3>
                ${questionIndex + 1}. ${question.question}
            </h3>

            ${optionsHTML}
        `;

        quizContainer.appendChild(questionElement);
    });

    const submitButton = document.createElement("button");

    submitButton.type = "button";
    submitButton.className = "quiz-submit-button";
    submitButton.textContent = "Submit Answers";

    submitButton.addEventListener("click", () => {
        submitLessonQuiz(quiz, submitButton);
    });

    quizContainer.appendChild(submitButton);
};


const submitLessonQuiz = (quiz, submitButton) => {
    const quizContainer = document.getElementById("quizContainer");
    const quizResult = document.getElementById("quizResult");

    let score = 0;
    let unanswered = false;

    quiz.questions.forEach((question, index) => {
        const selected = document.querySelector(
            `input[name="question-${index}"]:checked`
        );

        if (!selected) {
            unanswered = true;
            return;
        }

        const selectedAnswer = Number(selected.value);

        if (selectedAnswer === question.answer) {
            score++;
        }

        const options = document.querySelectorAll(
            `input[name="question-${index}"]`
        );

        options.forEach((input, optionIndex) => {
            const label = input.closest(".quiz-option");

            input.disabled = true;

            if (optionIndex === question.answer) {
                label.classList.add("correct-answer");
            } else if (optionIndex === selectedAnswer) {
                label.classList.add("wrong-answer");
            }
        });
    });

    if (unanswered) {
        alert("Please answer all questions before submitting.");
        return;
    }

    submitButton.disabled = true;

    const percentage = Math.round(
        (score / quiz.questions.length) * 100
    );

    quizResult.innerHTML = `
        <div class="quiz-result-card">
            <h3>${percentage}% Score</h3>

            <p>
                You answered ${score} out of
                ${quiz.questions.length} questions correctly.
            </p>
        </div>
    `;

    quiz.questions.forEach((question, index) => {
        const explanation = document.createElement("p");

        explanation.style.marginTop = "12px";
        explanation.style.fontSize = "12px";
        explanation.style.color = "#667085";

        explanation.textContent =
            `Question ${index + 1}: ${question.explanation}`;

        quizResult.appendChild(explanation);
    });
};


// =================================
// REFRESH QUIZ WHEN LESSON CHANGES
// =================================

const originalDisplayCurrentLesson = displayCurrentLesson;

displayCurrentLesson = () => {
    originalDisplayCurrentLesson();
    renderLessonQuiz();
};


// Initial quiz
renderLessonQuiz();
