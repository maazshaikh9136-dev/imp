const teacherProfile = {
  type: "teacher",
  name: "Dr. Meera Iyer",
  id: "TCH-204",
  doj: "03 Jun 2020",
  exp: "8 Years",
  degree: "Ph.D. Computer Science",
  sub: "Data Structures",
  year: "Senior Faculty",
  photo:
    "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=360&q=80",
  profileUrl: "teacher-profile.html",
};

const teacherProfileLinks = [
  { label: "Home", href: "index.html" },
  { label: "Class Teacher", href: "class-teacher.html" },
  { label: "Subject Teacher", href: "subject-teacher.html" },
  { label: "Courses", href: "courses.html" },
  { label: "Application", href: "application.html" },
  { label: "Dashboard", href: "dashboard.html" },
  { label: "Student Data", href: "students.html" },
  { label: "My Profile", href: "teacher-profile.html" },
];

function logout() {
  localStorage.removeItem("edufarm-current-profile");
  window.location.href = "index.html";
}

function ProfileHeader({
  isDarkMode,
  isSidebarOpen,
  onToggleSidebar,
  onToggleTheme,
}) {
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
        { className: "header-logout", type: "button", onClick: logout },
        "Logout",
      ),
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
    ),
  );
}

function ProfileSidebar({ isOpen, onClose }) {
  return React.createElement(
    "aside",
    {
      className: isOpen
        ? "sidebar open profile-sidebar"
        : "sidebar profile-sidebar",
      "aria-label": "Teacher profile navigation",
    },
    React.createElement(
      "div",
      { className: "sidebar-head" },
      React.createElement("h2", null, "Teacher"),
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
        "aria-label": "Teacher profile sidebar navigation",
      },
      teacherProfileLinks.map((link) =>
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
    React.createElement("h3", null, "Faculty"),
    React.createElement(
      "ul",
      null,
      React.createElement(
        "li",
        null,
        "Open class teacher or subject teacher views.",
      ),
      React.createElement(
        "li",
        null,
        "Dashboard and student data are available.",
      ),
      React.createElement(
        "li",
        null,
        "Course reports stay connected to faculty records.",
      ),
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
    React.createElement(
      "p",
      null,
      "Teacher Profile | Dashboard | Student Data",
    ),
  );
}

function TeacherProfilePage() {
  const [isDarkMode, setIsDarkMode] = React.useState(() => {
    return localStorage.getItem("edufarm-theme") === "dark";
  });
  const [isSidebarOpen, setIsSidebarOpen] = React.useState(false);
  const details = [
    ["Teacher ID", teacherProfile.id],
    ["DOJ", teacherProfile.doj],
    ["Experience", teacherProfile.exp],
    ["Degree", teacherProfile.degree],
    ["Subject", teacherProfile.sub],
    ["Year", teacherProfile.year],
  ];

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
    React.createElement(ProfileHeader, {
      isDarkMode: isDarkMode,
      isSidebarOpen: isSidebarOpen,
      onToggleSidebar: () => setIsSidebarOpen(!isSidebarOpen),
      onToggleTheme: toggleTheme,
    }),
    React.createElement(ProfileSidebar, {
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
      "div",
      { className: "animated-page profile-animated" },
      React.createElement(
        "main",
        { className: "profile-page" },
        React.createElement(
          "section",
          { className: "profile-hero-card teacher-profile-card" },
          React.createElement("img", {
            className: "profile-photo",
            src: teacherProfile.photo,
            alt: teacherProfile.name,
          }),
          React.createElement(
            "div",
            { className: "profile-identity" },
            React.createElement(
              "p",
              { className: "eyebrow" },
              "Teacher Profile",
            ),
            React.createElement("h1", null, teacherProfile.name),
            React.createElement(
              "p",
              null,
              "Faculty profile with teaching experience, subject, and degree details.",
            ),
          ),
        ),
        React.createElement(
          "section",
          { className: "profile-detail-grid" },
          details.map(([label, value]) =>
            React.createElement(
              "article",
              { className: "profile-detail-card", key: label },
              React.createElement("span", null, label),
              React.createElement("strong", null, value),
            ),
          ),
        ),
      ),
      React.createElement(Footer),
    ),
  );
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(React.createElement(TeacherProfilePage));
