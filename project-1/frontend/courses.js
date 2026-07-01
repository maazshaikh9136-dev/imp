const courseCards = [
  {
    title: "Computer Science",
    duration: "4 Years",
    level: "Undergraduate",
    image:
      "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=900&q=80",
    points: ["Programming labs", "Web development", "AI and cloud basics"],
  },
  {
    title: "Business Administration",
    duration: "3 Years",
    level: "Undergraduate",
    image:
      "https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=900&q=80",
    points: ["Marketing projects", "Finance workshops", "Startup planning"],
  },
  {
    title: "Data Science",
    duration: "2 Years",
    level: "Postgraduate",
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=900&q=80",
    points: ["Python analytics", "Machine learning", "Dashboard building"],
  },
  {
    title: "Mechanical Engineering",
    duration: "4 Years",
    level: "Undergraduate",
    image:
      "https://images.unsplash.com/photo-1581092334651-ddf26d9a09d0?auto=format&fit=crop&w=900&q=80",
    points: ["Design lab", "Workshop practice", "Production systems"],
  },
  {
    title: "Media Studies",
    duration: "3 Years",
    level: "Undergraduate",
    image:
      "https://images.unsplash.com/photo-1492724441997-5dc865305da7?auto=format&fit=crop&w=900&q=80",
    points: ["Video production", "Digital journalism", "Brand storytelling"],
  },
  {
    title: "Biotechnology",
    duration: "4 Years",
    level: "Undergraduate",
    image: "../p1.jpg",
    points: ["Research lab", "Genetics basics", "Industry visits"],
  },
];

const sideLinks = [
  { label: "Home", href: "index.html" },
  { label: "All Courses", href: "#courses" },
  { label: "Apply Now", href: "application.html" },
  {
    label: "Dashboard",
    href: "dashboard.html",
    teacherOnly: true,
    studentAllowed: true,
  },
  { label: "Student Data", href: "students.html", teacherOnly: true },
  {
    label: "Management Data",
    href: "management-data.html",
    managementOnly: true,
  },
  { label: "Admission Steps", href: "#admission" },
  { label: "Contact", href: "#contact" },
];

function getApplicationLink(courseTitle) {
  return `application.html?course=${encodeURIComponent(courseTitle)}`;
}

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

  return sideLinks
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

function CourseSidebar({ isOpen, onClose }) {
  const links = getVisibleLinks();

  return React.createElement(
    "aside",
    {
      className: isOpen ? "sidebar open" : "sidebar",
      "aria-label": "Course navigation",
    },
    React.createElement(
      "div",
      { className: "sidebar-head" },
      React.createElement("h2", null, "Courses"),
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
      { className: "sidebar-nav", "aria-label": "Course sidebar navigation" },
      links.map((link) =>
        React.createElement(
          "a",
          { href: link.href, key: link.label, onClick: onClose },
          link.label,
        ),
      ),
    ),
    React.createElement("h3", null, "Quick Facts"),
    React.createElement(
      "ul",
      null,
      React.createElement("li", null, "6 featured programs"),
      React.createElement("li", null, "Practical labs and workshops"),
      React.createElement("li", null, "Career support for students"),
    ),
    React.createElement(
      "div",
      { className: "quick-info" },
      React.createElement("strong", null, "Admission Help"),
      React.createElement("span", null, "Visit the college office"),
      React.createElement("span", null, "9:00 AM - 5:00 PM"),
    ),
  );
}

function CoursesHero() {
  return React.createElement(
    "section",
    { className: "course-hero" },
    React.createElement(
      "div",
      { className: "hero-content" },
      React.createElement("p", { className: "eyebrow" }, "Choose Your Path"),
      React.createElement("h1", null, "Courses at edufarm College"),
      React.createElement(
        "p",
        { className: "hero-text" },
        "Explore programs built around practical learning, modern labs, experienced faculty, and career-ready skills.",
      ),
      React.createElement(
        "div",
        { className: "hero-actions" },
        React.createElement(
          "a",
          { className: "primary-button", href: "#courses" },
          "See Courses",
        ),
        React.createElement(
          "a",
          { className: "secondary-button", href: "index.html" },
          "Back Home",
        ),
      ),
    ),
  );
}

function CourseCard({ course, index }) {
  return React.createElement(
    "article",
    { className: "program-card" },
    React.createElement("img", { src: course.image, alt: course.title }),
    React.createElement(
      "div",
      { className: "program-body" },
      React.createElement(
        "span",
        { className: "course-number" },
        `0${index + 1}`,
      ),
      React.createElement("h3", null, course.title),
      React.createElement(
        "div",
        { className: "program-meta" },
        React.createElement("span", null, course.duration),
        React.createElement("span", null, course.level),
      ),
      React.createElement(
        "ul",
        null,
        course.points.map((point) =>
          React.createElement("li", { key: point }, point),
        ),
      ),
      React.createElement(
        "a",
        { className: "card-button", href: getApplicationLink(course.title) },
        "Apply Now",
      ),
    ),
  );
}

function CoursesSection() {
  return React.createElement(
    "section",
    { className: "program-section", id: "courses" },
    React.createElement(
      "div",
      { className: "section-heading" },
      React.createElement("p", { className: "eyebrow" }, "Programs"),
      React.createElement("h2", null, "Featured Courses"),
    ),
    React.createElement(
      "div",
      { className: "program-grid" },
      courseCards.map((course, index) =>
        React.createElement(CourseCard, {
          course: course,
          index: index,
          key: course.title,
        }),
      ),
    ),
  );
}

function AdmissionSection() {
  return React.createElement(
    "section",
    { className: "admission-section", id: "admission" },
    React.createElement(
      "div",
      { className: "section-heading" },
      React.createElement("p", { className: "eyebrow" }, "Admission"),
      React.createElement("h2", null, "Simple Admission Steps"),
    ),
    React.createElement(
      "div",
      { className: "steps-grid" },
      [
        "Fill Application",
        "Submit Documents",
        "Meet Counselor",
        "Confirm Seat",
      ].map((step, index) =>
        React.createElement(
          "article",
          { className: "step-card", key: step },
          React.createElement("span", null, index + 1),
          React.createElement("h3", null, step),
          React.createElement(
            "p",
            null,
            "Complete this step with support from the admission office.",
          ),
        ),
      ),
    ),
  );
}

function ContactBand() {
  return React.createElement(
    "section",
    { className: "contact-band", id: "contact" },
    React.createElement("h2", null, "Need help choosing a course?"),
    React.createElement(
      "p",
      null,
      "Call +91 98765 43210 or visit the campus office for guidance.",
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
    React.createElement("p", null, "Courses | Admission | Student Support"),
  );
}

function CoursesPage() {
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
    React.createElement(CourseSidebar, {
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
      React.createElement(CoursesHero),
      React.createElement(
        "main",
        { className: "page-layout" },
        React.createElement(
          "div",
          { className: "content-column" },
          React.createElement(CoursesSection),
          React.createElement(AdmissionSection),
          React.createElement(ContactBand),
        ),
      ),
      React.createElement(Footer),
    ),
  );
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(React.createElement(CoursesPage));
