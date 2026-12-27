
/* =================================
   CAREERCONNECT JOB DATA SYSTEM
================================= */

// Sample job database
const defaultJobs = [

  {
    id: 1,
    title: "Frontend Developer",
    company: "TechNova Solutions",
    location: "Lagos, Nigeria",
    category: "Technology",
    type: "Full-time",
    salary: "₦250,000 - ₦400,000",
    experience: "Intermediate",
    description: "We are looking for a skilled frontend developer to build responsive and user-friendly web applications.",
    requirements: [
      "Knowledge of HTML, CSS and JavaScript",
      "Experience with responsive design",
      "Good problem-solving skills"
    ],
    posted: "2026-12-20",
    featured: true
  },

  {
    id: 2,
    title: "UI/UX Designer",
    company: "Creative Minds",
    location: "Abuja, Nigeria",
    category: "Design",
    type: "Full-time",
    salary: "₦180,000 - ₦300,000",
    experience: "Intermediate",
    description: "Design intuitive digital experiences and attractive user interfaces.",
    requirements: [
      "Knowledge of UI/UX principles",
      "Experience with Figma",
      "Strong visual design skills"
    ],
    posted: "2026-12-19",
    featured: true
  },

  {
    id: 3,
    title: "Digital Marketing Specialist",
    company: "GrowthHub Africa",
    location: "Remote",
    category: "Marketing",
    type: "Full-time",
    salary: "₦200,000 - ₦350,000",
    experience: "Intermediate",
    description: "Manage digital campaigns and help grow our online presence.",
    requirements: [
      "Knowledge of SEO and social media",
      "Content marketing experience",
      "Analytical thinking"
    ],
    posted: "2026-12-18",
    featured: true
  },

  {
    id: 4,
    title: "Junior Software Developer",
    company: "CodeBridge",
    location: "Ibadan, Nigeria",
    category: "Technology",
    type: "Internship",
    salary: "₦100,000 - ₦150,000",
    experience: "Entry-level",
    description: "Join our development team and gain practical software development experience.",
    requirements: [
      "Basic programming knowledge",
      "Willingness to learn",
      "Basic understanding of databases"
    ],
    posted: "2026-12-17",
    featured: true
  },

  {
    id: 5,
    title: "Accountant",
    company: "Prime Financial Group",
    location: "Lagos, Nigeria",
    category: "Finance",
    type: "Full-time",
    salary: "₦220,000 - ₦350,000",
    experience: "Intermediate",
    description: "Handle financial records, prepare reports and support financial operations.",
    requirements: [
      "Accounting qualification",
      "Knowledge of financial reporting",
      "Attention to detail"
    ],
    posted: "2026-12-16",
    featured: false
  },

  {
    id: 6,
    title: "Secondary School Teacher",
    company: "Bright Future Academy",
    location: "Ondo, Nigeria",
    category: "Education",
    type: "Full-time",
    salary: "₦100,000 - ₦180,000",
    experience: "Intermediate",
    description: "Prepare lessons, teach students and assess their academic progress.",
    requirements: [
      "Relevant teaching qualification",
      "Good communication skills",
      "Classroom management skills"
    ],
    posted: "2026-12-15",
    featured: false
  },

  {
    id: 7,
    title: "Graphic Designer",
    company: "PixelCraft Studio",
    location: "Remote",
    category: "Design",
    type: "Part-time",
    salary: "₦120,000 - ₦200,000",
    experience: "Entry-level",
    description: "Create engaging graphics for digital campaigns and brand communication.",
    requirements: [
      "Knowledge of graphic design",
      "Portfolio of creative work",
      "Knowledge of design software"
    ],
    posted: "2026-12-14",
    featured: false
  },

  {
    id: 8,
    title: "Customer Support Officer",
    company: "ConnectPlus",
    location: "Lagos, Nigeria",
    category: "Customer Service",
    type: "Full-time",
    salary: "₦130,000 - ₦220,000",
    experience: "Entry-level",
    description: "Assist customers, resolve enquiries and provide excellent service.",
    requirements: [
      "Good communication skills",
      "Problem-solving ability",
      "Basic computer knowledge"
    ],
    posted: "2026-12-13",
    featured: false
  }

];


// Load jobs from LocalStorage
function getJobs() {

  const savedJobs = localStorage.getItem("careerconnect_jobs");

  if (savedJobs) {
    return JSON.parse(savedJobs);
  }

  localStorage.setItem(
    "careerconnect_jobs",
    JSON.stringify(defaultJobs)
  );

  return defaultJobs;
}


// Save jobs to LocalStorage
function saveJobs(jobs) {

  localStorage.setItem(
    "careerconnect_jobs",
    JSON.stringify(jobs)
  );

}


// Find a job using its ID
function getJobById(id) {

  return getJobs().find(job => job.id === Number(id));

}
