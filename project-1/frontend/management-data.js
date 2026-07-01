const managementLinks = [
  { label: "Home", href: "index.html" },
  { label: "Login Page", href: "admin-login.html" },
  { label: "Dashboard", href: "dashboard.html" },
  { label: "Courses", href: "courses.html" },
  { label: "Application Form", href: "application.html" },
  { label: "Data", href: "management-data.html" },
];

const teacherRecords = [
  {
    id: "TCH-204",
    name: "Dr. Meera Iyer",
    role: "Subject Teacher",
    subject: "Data Structures",
    students: 118,
  },
  {
    id: "TCH-118",
    name: "Prof. Arjun Sen",
    role: "Class Teacher",
    subject: "Computer Science",
    students: 42,
  },
  {
    id: "TCH-153",
    name: "Dr. Kavya Nair",
    role: "Subject Teacher",
    subject: "Biotechnology",
    students: 66,
  },
  {
    id: "TCH-176",
    name: "Prof. Vikram Rao",
    role: "Class Teacher",
    subject: "Mechanical Engineering",
    students: 38,
  },
];

const departmentData = [
  { name: "Computer Science", students: 312, teachers: 18, color: "#0f766e" },
  {
    name: "Business Administration",
    students: 246,
    teachers: 14,
    color: "#f59e0b",
  },
  { name: "Data Science", students: 218, teachers: 12, color: "#2563eb" },
  {
    name: "Mechanical Engineering",
    students: 196,
    teachers: 16,
    color: "#7c3aed",
  },
  { name: "Media Studies", students: 142, teachers: 10, color: "#db2777" },
  { name: "Biotechnology", students: 170, teachers: 16, color: "#16a34a" },
];

function getSavedProfile() {
  try {
    return JSON.parse(localStorage.getItem("edufarm-current-profile"));
  } catch (error) {
    return null;
  }
}

function ProfileBadge() {
  const profile = getSavedProfile();

  if (!profile) {
    return null;
  }

  return React.createElement(
    "a",
    {
      className: "header-profile",
      href: profile.profileUrl || "management-data.html",
    },
    React.createElement("img", {
      src: profile.photo,
      alt: `${profile.name} profile`,
    }),
    React.createElement("span", null, profile.name),
  );
}

function logout() {
  localStorage.removeItem("edufarm-current-profile");
  window.location.href = "index.html";
}

function Header({ isDarkMode, isSidebarOpen, onToggleSidebar, onToggleTheme }) {
  return React.createElement(
    "header",
    { className: "site-header" },
    React.createElement(
      "div",
      { className: "header-left" },
      React.createElement(
        "button",
        {
          className: "sidebar-toggle",
          type: "button",
          onClick: onToggleSidebar,
          "aria-label": isSidebarOpen ? "Close sidebar" : "Open sidebar",
          "aria-expanded": isSidebarOpen,
        },
        isSidebarOpen ? "X" : "Menu",
      ),
      React.createElement(
        "a",
        { className: "brand", href: "index.html" },
        React.createElement("span", { className: "brand-mark" }, "AC"),
        React.createElement("span", null, "edufarm College"),
      ),
    ),
    React.createElement(
      "div",
      { className: "header-actions" },
      React.createElement(
        "button",
        {
          className: "theme-toggle",
          type: "button",
          onClick: onToggleTheme,
          "aria-label": "Toggle light and dark mode",
        },
        React.createElement(
          "span",
          { className: "toggle-icon" },
          isDarkMode ? "L" : "D",
        ),
        React.createElement(
          "span",
          null,
          isDarkMode ? "Light Mode" : "Dark Mode",
        ),
      ),
      React.createElement(ProfileBadge),
    ),
  );
}

function Sidebar({ isOpen, onClose }) {
  return React.createElement(
    "aside",
    {
      className: isOpen ? "sidebar open" : "sidebar",
      "aria-label": "Management navigation",
    },
    React.createElement(
      "div",
      { className: "sidebar-head" },
      React.createElement("h2", null, "Management"),
      React.createElement(
        "button",
        {
          className: "sidebar-close",
          type: "button",
          onClick: onClose,
          "aria-label": "Close sidebar",
        },
        "X",
      ),
    ),
    React.createElement(
      "nav",
      {
        className: "sidebar-nav",
        "aria-label": "Management sidebar navigation",
      },
      managementLinks.map((link) =>
        React.createElement(
          "a",
          { href: link.href, key: link.label, onClick: onClose },
          link.label,
        ),
      ),
      React.createElement(
        "button",
        { className: "sidebar-logout", type: "button", onClick: logout },
        "Logout",
      ),
    ),
    React.createElement("h3", null, "Data"),
    React.createElement(
      "ul",
      null,
      React.createElement("li", null, "Total student and teachers."),
    ),
  );
}

function Footer() {
  return React.createElement(
    "footer",
    { className: "site-footer" },
    React.createElement(
      "p",
      null,
      "Copyright 2026 edufarm College. All rights reserved.",
    ),
    React.createElement("p", null, "Management | Dashboard | College Data"),
  );
}

function ManagementDataPage() {
  const [isDarkMode, setIsDarkMode] = React.useState(
    () => localStorage.getItem("edufarm-theme") === "dark",
  );
  const [isSidebarOpen, setIsSidebarOpen] = React.useState(false);
  const totalStudents = departmentData.reduce(
    (sum, item) => sum + item.students,
    0,
  );
  const totalTeachers = departmentData.reduce(
    (sum, item) => sum + item.teachers,
    0,
  );
  const maxStudents = Math.max(...departmentData.map((item) => item.students));

  function closeSidebar() {
    setIsSidebarOpen(false);
  }

  function toggleTheme() {
    const nextMode = !isDarkMode;
    setIsDarkMode(nextMode);
    localStorage.setItem("edufarm-theme", nextMode ? "dark" : "light");
  }

  return React.createElement(
    "div",
    { className: isDarkMode ? "app dark-mode" : "app" },
    React.createElement(Header, {
      isDarkMode: isDarkMode,
      isSidebarOpen: isSidebarOpen,
      onToggleSidebar: () => setIsSidebarOpen(!isSidebarOpen),
      onToggleTheme: toggleTheme,
    }),
    React.createElement(Sidebar, {
      isOpen: isSidebarOpen,
      onClose: closeSidebar,
    }),
    isSidebarOpen
      ? React.createElement("button", {
          className: "sidebar-overlay",
          type: "button",
          onClick: closeSidebar,
          "aria-label": "Close sidebar overlay",
        })
      : null,
    React.createElement(
      "main",
      { className: "dashboard-layout animated-page" },
      React.createElement(
        "section",
        { className: "dashboard-panel role-page-hero management-hero-panel" },
        React.createElement("p", { className: "eyebrow" }, "Management"),
        React.createElement("h1", null, "College Data"),
        React.createElement(
          "p",
          null,
          "A management view for total students, teachers, departments, dashboard access, courses, and applications.",
        ),
      ),
      React.createElement(
        "section",
        { className: "dashboard-stats" },
        React.createElement(
          "article",
          { className: "dashboard-stat-card" },
          React.createElement("span", null, "Total Students"),
          React.createElement("strong", null, totalStudents.toLocaleString()),
          React.createElement("small", null, "College wide"),
        ),
        React.createElement(
          "article",
          { className: "dashboard-stat-card" },
          React.createElement("span", null, "Total Teachers"),
          React.createElement("strong", null, totalTeachers),
          React.createElement("small", null, "Active faculty"),
        ),
        React.createElement(
          "article",
          { className: "dashboard-stat-card" },
          React.createElement("span", null, "Departments"),
          React.createElement("strong", null, departmentData.length),
          React.createElement("small", null, "Programs"),
        ),
        React.createElement(
          "article",
          { className: "dashboard-stat-card" },
          React.createElement("span", null, "Applications"),
          React.createElement("strong", null, "438"),
          React.createElement("small", null, "Current cycle"),
        ),
      ),
      React.createElement(
        "section",
        { className: "dashboard-grid" },
        React.createElement(
          "article",
          { className: "dashboard-panel" },
          React.createElement("p", { className: "eyebrow" }, "Departments"),
          React.createElement("h2", null, "Students by Program"),
          React.createElement(
            "div",
            { className: "horizontal-bars" },
            departmentData.map((item) =>
              React.createElement(
                "div",
                { className: "bar-row", key: item.name },
                React.createElement(
                  "div",
                  { className: "bar-label" },
                  React.createElement("span", null, item.name),
                  React.createElement("strong", null, item.students),
                ),
                React.createElement(
                  "span",
                  { className: "bar-track" },
                  React.createElement("span", {
                    className: "bar-fill",
                    style: {
                      width: `${(item.students / maxStudents) * 100}%`,
                      background: item.color,
                    },
                  }),
                ),
              ),
            ),
          ),
        ),
        React.createElement(
          "article",
          { className: "dashboard-panel dashboard-table-panel" },
          React.createElement("p", { className: "eyebrow" }, "Faculty"),
          React.createElement("h2", null, "Teacher Data"),
          React.createElement(
            "div",
            { className: "table-scroll" },
            React.createElement(
              "table",
              { className: "dashboard-table" },
              React.createElement(
                "thead",
                null,
                React.createElement(
                  "tr",
                  null,
                  ["Teacher", "Role", "Subject", "Students"].map((head) =>
                    React.createElement("th", { key: head }, head),
                  ),
                ),
              ),
              React.createElement(
                "tbody",
                null,
                teacherRecords.map((teacher) =>
                  React.createElement(
                    "tr",
                    { key: teacher.id },
                    React.createElement("td", null, teacher.name),
                    React.createElement("td", null, teacher.role),
                    React.createElement("td", null, teacher.subject),
                    React.createElement("td", null, teacher.students),
                  ),
                ),
              ),
            ),
          ),
        ),
      ),
      React.createElement(Footer),
    ),
  );
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(React.createElement(ManagementDataPage));
