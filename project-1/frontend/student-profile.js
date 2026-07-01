const studentProfile = {
  type: "student",
  name: "Aarav Sharma",
  id: "AC2026-101",
  dob: "14 Aug 2007",
  doa: "12 Jan 2026",
  fees: "Paid",
  className: "Computer Science",
  year: "First Year",
  photo:
    "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=360&q=80",
  profileUrl: "student-profile.html",
};

const studentProfileLinks = [
  { label: "Home", href: "index.html" },
  { label: "Courses", href: "courses.html" },
  { label: "Application", href: "application.html" },
  { label: "Dashboard", href: "dashboard.html" },
  { label: "My Profile", href: "student-profile.html" },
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
      "aria-label": "Student profile navigation",
    },
    React.createElement(
      "div",
      { className: "sidebar-head" },
      React.createElement("h2", null, "Student"),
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
        "aria-label": "Student profile sidebar navigation",
      },
      studentProfileLinks.map((link) =>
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
    React.createElement("h3", null, "Profile"),
    React.createElement(
      "ul",
      null,
      React.createElement("li", null, "Fee status and class year are updated."),
      React.createElement(
        "li",
        null,
        "Use application form for admission changes.",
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
    React.createElement("p", null, "Student Profile | Courses | Application"),
  );
}

function StudentProfilePage() {
  const [isDarkMode, setIsDarkMode] = React.useState(() => {
    return localStorage.getItem("edufarm-theme") === "dark";
  });
  const [isSidebarOpen, setIsSidebarOpen] = React.useState(false);
  const details = [
    ["Student ID", studentProfile.id],
    ["DOB", studentProfile.dob],
    ["DOA", studentProfile.doa],
    ["Fees", studentProfile.fees],
    ["Class", studentProfile.className],
    ["Year", studentProfile.year],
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
          { className: "profile-hero-card" },
          React.createElement("img", {
            className: "profile-photo",
            src: studentProfile.photo,
            alt: studentProfile.name,
          }),
          React.createElement(
            "div",
            { className: "profile-identity" },
            React.createElement(
              "p",
              { className: "eyebrow" },
              "Student Profile",
            ),
            React.createElement("h1", null, studentProfile.name),
            React.createElement(
              "p",
              null,
              "Computer Science student with active admission and fee records.",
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
root.render(React.createElement(StudentProfilePage));
