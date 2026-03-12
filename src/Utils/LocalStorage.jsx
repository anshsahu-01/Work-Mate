const employees = [
  {
    id: 1,
    email: "employee1@company.com",
    password: "123",
    tasks: [
      {
        active: true,
        newTask: true,
        title: "Dashboard UI Improvement",
        description: "Improve the existing dashboard user interface by refining spacing, typography, and color consistency. Ensure responsiveness across devices and enhance usability by reducing visual clutter and improving navigation flow.",
        date: "2026-01-05",
        category: "UI/UX"
      },
      {
        active: false,
        newTask: false,
        title: "Bug Fixing in Login Module",
        description: "Identify and fix existing bugs in the login module related to incorrect validations, error handling, and session persistence. Ensure stable authentication flow without breaking existing functionality.",
        date: "2026-01-02",
        category: "Bug Fix"
      },
      {
        active: true,
        newTask: false,
        title: "API Integration Testing",
        description: "Test all integrated APIs for data accuracy, response time, and error handling. Validate API responses and ensure smooth frontend and backend communication without data mismatch issues.",
        date: "2026-01-06",
        category: "Testing"
      }
    ]
  },

  {
    id: 2,
    email: "employee2@company.com",
    password: "123",
    tasks: [
      {
        active: true,
        newTask: true,
        title: "Create Landing Page",
        description: "Design and develop a clean landing page with a strong hero section, clear call to action buttons, and optimized layout. Ensure fast loading time and consistent branding.",
        date: "2026-01-04",
        category: "Frontend"
      },
      {
        active: true,
        newTask: false,
        title: "SEO Optimization",
        description: "Optimize website content for search engines by improving meta tags, headings, and keyword placement. Ensure accessibility standards and improve page performance score.",
        date: "2026-01-03",
        category: "SEO"
      },
      {
        active: false,
        newTask: false,
        title: "Content Review",
        description: "Review all existing website content for clarity, grammar, and relevance. Suggest improvements to ensure messaging aligns with product goals and target audience expectations.",
        date: "2026-01-01",
        category: "Content"
      }
    ]
  },

  {
    id: 3,
    email: "employee3@company.com",
    password: "123",
    tasks: [
      {
        active: true,
        newTask: true,
        title: "Database Optimization",
        description: "Analyze database queries and improve performance by adding proper indexing and removing redundant queries. Ensure faster data retrieval without compromising data integrity.",
        date: "2026-01-06",
        category: "Backend"
      },
      {
        active: true,
        newTask: false,
        title: "Data Backup Setup",
        description: "Set up automated daily database backups with proper versioning and recovery testing. Ensure backup files are securely stored and easily restorable when needed.",
        date: "2026-01-02",
        category: "DevOps"
      },
      {
        active: false,
        newTask: false,
        title: "Error Log Monitoring",
        description: "Monitor server error logs to identify recurring issues. Document critical errors and suggest permanent fixes to reduce system downtime and unexpected crashes.",
        date: "2025-12-30",
        category: "Monitoring"
      }
    ]
  },

  {
    id: 4,
    email: "employee4@company.com",
    password: "123",
    tasks: [
      {
        active: true,
        newTask: true,
        title: "User Feedback Analysis",
        description: "Analyze user feedback collected from surveys and support tickets. Identify common pain points and prepare a summary report with actionable improvement suggestions.",
        date: "2026-01-05",
        category: "Research"
      },
      {
        active: false,
        newTask: false,
        title: "Feature Documentation",
        description: "Create detailed documentation for newly released features. Ensure explanations are simple, structured, and helpful for both technical and non-technical users.",
        date: "2026-01-01",
        category: "Documentation"
      },
      {
        active: true,
        newTask: false,
        title: "Internal Tool Testing",
        description: "Test internal tools used by the team for task management and reporting. Identify usability issues and suggest enhancements to improve productivity.",
        date: "2026-01-04",
        category: "Internal Tools"
      }
    ]
  },

  {
    id: 5,
    email: "employee5@company.com",
    password: "123",
    tasks: [
      {
        active: true,
        newTask: true,
        title: "Security Audit",
        description: "Conduct a basic security audit to identify vulnerabilities in authentication, data storage, and API access. Recommend security improvements to reduce potential risks.",
        date: "2026-01-06",
        category: "Security"
      },
      {
        active: true,
        newTask: false,
        title: "Performance Optimization",
        description: "Improve overall application performance by reducing unnecessary re-renders, optimizing assets, and minimizing API calls. Ensure smooth user experience on low-end devices.",
        date: "2026-01-03",
        category: "Performance"
      },
      {
        active: false,
        newTask: false,
        title: "Code Refactoring",
        description: "Refactor existing code to improve readability, maintainability, and consistency. Remove dead code and follow best practices without changing application behavior.",
        date: "2026-01-02",
        category: "Code Quality"
      }
    ]
  }
];

const admin = [
  {
    id: 100,
    email: "admin@company.com",
    password: "123"
  }
];


export const setLocalStorage = () => {
    localStorage.setItem("employees", JSON.stringify(employees));
    localStorage.setItem("admin", JSON.stringify(admin));
}

export const getLocalStorage = () => {
    const employees = JSON.parse(localStorage.getItem('employees'));
    const admin = JSON.parse(localStorage.getItem('admin'));
    
    return{employees, admin}
}