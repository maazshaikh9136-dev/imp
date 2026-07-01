const dashboardLinks = [
  { label: "Home", href: "index.html" },
  { label: "Courses", href: "courses.html" },
  { label: "Application", href: "application.html" },
  { label: "Student Data", href: "students.html", teacherOnly: true },
  {
    label: "Management Data",
    href: "management-data.html",
    managementOnly: true,
  },
];

const stats = [
  { label: "Total Students", value: "1,284", change: "+12%" },
  { label: "Applications", value: "438", change: "+24%" },
  { label: "Active Courses", value: "6", change: "Featured" },
  { label: "Placement Rate", value: "91%", change: "+6%" },
];

const courseApplications = [
  { course: "Computer Science", count: 92, color: "#0f766e" },
  { course: "Business Administration", count: 76, color: "#f59e0b" },
  { course: "Data Science", count: 84, color: "#2563eb" },
  { course: "Mechanical Engineering", count: 68, color: "#7c3aed" },
  { course: "Media Studies", count: 52, color: "#db2777" },
  { course: "Biotechnology", count: 66, color: "#16a34a" },
];

const monthlyAdmissions = [
  { month: "Jan", value: 32 },
  { month: "Feb", value: 44 },
  { month: "Mar", value: 51 },
  { month: "Apr", value: 64 },
  { month: "May", value: 78 },
  { month: "Jun", value: 91 },
];

const recentApplications = [
  { name: "Aarav Sharma", course: "Computer Science", status: "Review" },
  { name: "Neha Patel", course: "Data Science", status: "Approved" },
  { name: "Rohan Mehta", course: "Business Administration", status: "Pending" },
  { name: "Sara Khan", course: "Biotechnology", status: "Approved" },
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
      href: profile.profileUrl || "student-profile.html",
    },
    React.createElement("img", {
      src: profile.photo,
      alt: `${profile.name} profile`,
    }),
    React.createElement("span", null, profile.name),
  );
}

function getVisibleLinks() {
  const profile = getSavedProfile();

  return dashboardLinks
    .filter(
      (link) =>
        !link.teacherOnly ||
        profile?.type === "teacher" ||
        profile?.type === "management" ||
        (link.studentAllowed && profile?.type === "student"),
    )
    .filter((link) => !link.managementOnly || profile?.type === "management")
    .concat(profile ? [{ label: "My Profile", href: profile.profileUrl }] : []);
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

function DashboardSidebar({ isOpen, onClose }) {
  const links = getVisibleLinks();

  return React.createElement(
    "aside",
    {
      className: isOpen ? "sidebar open" : "sidebar",
      "aria-label": "Dashboard navigation",
    },
    React.createElement(
      "div",
      { className: "sidebar-head" },
      React.createElement("h2", null, "Dashboard"),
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
        "aria-label": "Dashboard sidebar navigation",
      },
      links.map((link) =>
        React.createElement(
          "a",
          { href: link.href, key: link.label, onClick: onClose },
          link.label,
        ),
      ),
    ),
    React.createElement("h3", null, "Reports"),
    React.createElement(
      "ul",
      null,
      React.createElement("li", null, "Course demand overview"),
      React.createElement("li", null, "Monthly admission trend"),
      React.createElement("li", null, "Recent applications"),
    ),
  );
}

function DashboardHero() {
  return React.createElement(
    "section",
    { className: "dashboard-hero" },
    React.createElement(
      "div",
      { className: "hero-content" },
      React.createElement("p", { className: "eyebrow" }, "College Analytics"),
      React.createElement("h1", null, "Admission Dashboard"),
      React.createElement(
        "p",
        { className: "hero-text" },
        "Track applications, course demand, admission growth, and student activity in one responsive dashboard.",
      ),
    ),
  );
}

function StatCards() {
  return React.createElement(
    "section",
    { className: "dashboard-stats", "aria-label": "Dashboard statistics" },
    stats.map((item) =>
      React.createElement(
        "article",
        { className: "dashboard-stat-card", key: item.label },
        React.createElement("span", null, item.label),
        React.createElement("strong", null, item.value),
        React.createElement("small", null, item.change),
      ),
    ),
  );
}

function CourseBars() {
  const maxCount = Math.max(...courseApplications.map((item) => item.count));

  return React.createElement(
    "section",
    { className: "dashboard-panel" },
    React.createElement(
      "div",
      { className: "section-heading" },
      React.createElement("p", { className: "eyebrow" }, "Applications"),
      React.createElement("h2", null, "Course Demand Bars"),
    ),
    React.createElement(
      "div",
      { className: "horizontal-bars" },
      courseApplications.map((item) =>
        React.createElement(
          "div",
          { className: "bar-row", key: item.course },
          React.createElement(
            "div",
            { className: "bar-label" },
            React.createElement("span", null, item.course),
            React.createElement("strong", null, item.count),
          ),
          React.createElement(
            "div",
            { className: "bar-track" },
            React.createElement("span", {
              className: "bar-fill",
              style: {
                width: `${(item.count / maxCount) * 100}%`,
                background: item.color,
              },
            }),
          ),
        ),
      ),
    ),
  );
}

function MonthlyBars() {
  const maxValue = Math.max(...monthlyAdmissions.map((item) => item.value));

  return React.createElement(
    "section",
    { className: "dashboard-panel" },
    React.createElement(
      "div",
      { className: "section-heading" },
      React.createElement("p", { className: "eyebrow" }, "Admissions"),
      React.createElement("h2", null, "Monthly Bar Graph"),
    ),
    React.createElement(
      "div",
      { className: "vertical-chart" },
      monthlyAdmissions.map((item) =>
        React.createElement(
          "div",
          { className: "vertical-bar", key: item.month },
          React.createElement("strong", null, item.value),
          React.createElement("span", {
            style: { height: `${(item.value / maxValue) * 100}%` },
          }),
          React.createElement("small", null, item.month),
        ),
      ),
    ),
  );
}

function LineGraph() {
  const points = "10,130 82,108 154,92 226,70 298,48 370,26";

  return React.createElement(
    "section",
    { className: "dashboard-panel" },
    React.createElement(
      "div",
      { className: "section-heading" },
      React.createElement("p", { className: "eyebrow" }, "Growth"),
      React.createElement("h2", null, "Admission Trend Graph"),
    ),
    React.createElement(
      "div",
      { className: "line-chart-wrap" },
      React.createElement(
        "svg",
        {
          className: "line-chart",
          viewBox: "0 0 380 150",
          role: "img",
          "aria-label": "Admission trend line graph",
        },
        React.createElement("path", {
          className: "chart-grid-line",
          d: "M10 130H370M10 95H370M10 60H370M10 25H370",
        }),
        React.createElement("polyline", {
          className: "chart-area",
          points: `${points} 370,140 10,140`,
        }),
        React.createElement("polyline", {
          className: "chart-line",
          points: points,
        }),
        monthlyAdmissions.map((item, index) =>
          React.createElement("circle", {
            className: "chart-dot",
            cx: 10 + index * 72,
            cy: 130 - (item.value / 100) * 115,
            r: "4",
            key: item.month,
          }),
        ),
      ),
    ),
  );
}

function RecentTable() {
  return React.createElement(
    "section",
    { className: "dashboard-panel dashboard-table-panel" },
    React.createElement(
      "div",
      { className: "section-heading" },
      React.createElement("p", { className: "eyebrow" }, "Students"),
      React.createElement("h2", null, "Recent Applications"),
    ),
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
            React.createElement("th", null, "Student"),
            React.createElement("th", null, "Course"),
            React.createElement("th", null, "Status"),
          ),
        ),
        React.createElement(
          "tbody",
          null,
          recentApplications.map((item) =>
            React.createElement(
              "tr",
              { key: item.name },
              React.createElement("td", null, item.name),
              React.createElement("td", null, item.course),
              React.createElement(
                "td",
                null,
                React.createElement(
                  "span",
                  { className: `status-pill ${item.status.toLowerCase()}` },
                  item.status,
                ),
              ),
            ),
          ),
        ),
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
    React.createElement("p", null, "Dashboard | Admissions | Reports"),
  );
}

function DashboardPage() {
  const [isDarkMode, setIsDarkMode] = React.useState(() => {
    return localStorage.getItem("edufarm-theme") === "dark";
  });
  const [isSidebarOpen, setIsSidebarOpen] = React.useState(false);

  function closeSidebar() {
    setIsSidebarOpen(false);
  }

  return React.createElement(
    "div",
    { className: isDarkMode ? "app dark-mode" : "app" },
    React.createElement(Header, {
      isDarkMode: isDarkMode,
      isSidebarOpen: isSidebarOpen,
      onToggleSidebar: () => setIsSidebarOpen(!isSidebarOpen),
      onToggleTheme: () => {
        const nextMode = !isDarkMode;
        setIsDarkMode(nextMode);
        localStorage.setItem("edufarm-theme", nextMode ? "dark" : "light");
      },
    }),
    React.createElement(DashboardSidebar, {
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
      { className: "animated-page" },
      React.createElement(DashboardHero),
      React.createElement(
        "main",
        { className: "dashboard-layout" },
        React.createElement(StatCards),
        React.createElement(
          "div",
          { className: "dashboard-grid" },
          React.createElement(CourseBars),
          React.createElement(MonthlyBars),
          React.createElement(LineGraph),
          React.createElement(RecentTable),
        ),
      ),
      React.createElement(Footer),
    ),
  );
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(React.createElement(DashboardPage));
