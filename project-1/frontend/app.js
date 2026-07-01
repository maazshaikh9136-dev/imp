const courses = [
  { title: "Computer Science", icon: "code" },
  { title: "Business Administration", icon: "chart" },
  { title: "Mechanical Engineering", icon: "gear" },
  { title: "Data Science", icon: "data" },
];

const notices = [
  "Admissions are open for the new academic year.",
  "Scholarship forms are available in the student office.",
  "Annual cultural fest registration starts this week.",
  "Library timing: 8:00 AM to 8:00 PM.",
];

const sidebarLinks = [
  { label: "Overview", href: "#home" },
  { label: "Courses", href: "courses.html" },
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
  { label: "Campus Gallery", href: "#campus" },
  { label: "Location Map", href: "#map" },
  { label: "Login", href: "login.html", isAction: true },
  { label: "Management Login", href: "admin-login.html", isAction: true },
];

const homeStats = [
  { label: "Total Students", value: "1,284" },
  { label: "Active Teachers", value: "86" },
  { label: "Courses", value: "6" },
  { label: "Placement Rate", value: "91%" },
];

const gallerySlides = [
  {
    title: "Modern Campus",
    image:
      "https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Active Learning",
    image:
      "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Student Events",
    image:
      "https://images.unsplash.com/photo-1523580494863-6f3031224c94?auto=format&fit=crop&w=1200&q=80",
  },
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

function getVisibleLinks(profile) {
  return sidebarLinks
    .filter((link) => !link.isAction || !profile)
    .filter(
      (link) =>
        !link.teacherOnly ||
        profile?.type === "teacher" ||
        profile?.type === "management" ||
        (link.studentAllowed && profile?.type === "student"),
    )
    .filter((link) => !link.managementOnly || profile?.type === "management")
    .concat(
      profile
        ? [{ label: "My Profile", href: profile.profileUrl, isAction: true }]
        : [],
    );
}

function logout() {
  localStorage.removeItem("edufarm-current-profile");
  window.location.href = "index.html";
}

function Header({ isDarkMode, isSidebarOpen, onToggleSidebar, onToggleTheme }) {
  const profile = getSavedProfile();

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
        { className: "brand", href: "#" },
        React.createElement("span", { className: "brand-mark" }, "AC"),
        React.createElement("span", null, "edufarm College"),
      ),
    ),
    React.createElement(
      "div",
      { className: "header-actions" },
      profile
        ? null
        : React.createElement(
            "a",
            { className: "login-button", href: "login.html" },
            "Login",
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
      React.createElement(ProfileBadge),
    ),
  );
}

function HeroSection() {
  return React.createElement(
    "section",
    { className: "hero-section", id: "home" },
    React.createElement(
      "div",
      { className: "hero-content" },
      React.createElement("p", { className: "eyebrow" }, "Learn. Lead. Serve."),
      React.createElement("h1", null, "edufarm College"),
      React.createElement(
        "p",
        { className: "hero-text" },
        "A modern college home page with programs, campus updates, a slider, sidebar, and location map.",
      ),
      React.createElement(
        "div",
        { className: "hero-actions" },
        React.createElement(
          "a",
          { className: "primary-button", href: "courses.html" },
          "View Courses",
        ),
        React.createElement(
          "a",
          { className: "secondary-button", href: "#map" },
          "Find Us",
        ),
      ),
    ),
  );
}

function HomeStats() {
  return React.createElement(
    "section",
    { className: "home-stats", "aria-label": "College highlights" },
    homeStats.map((item) =>
      React.createElement(
        "article",
        { className: "home-stat-card", key: item.label },
        React.createElement("strong", null, item.value),
        React.createElement("span", null, item.label),
      ),
    ),
  );
}

function Slider() {
  const [currentSlide, setCurrentSlide] = React.useState(0);
  const slide = gallerySlides[currentSlide];

  function showPreviousSlide() {
    setCurrentSlide(
      (currentSlide - 1 + gallerySlides.length) % gallerySlides.length,
    );
  }

  function showNextSlide() {
    setCurrentSlide((currentSlide + 1) % gallerySlides.length);
  }

  React.useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((slideIndex) => (slideIndex + 1) % gallerySlides.length);
    }, 4000);

    return () => clearInterval(timer);
  }, []);

  return React.createElement(
    "section",
    { className: "slider-section", id: "campus" },
    React.createElement(
      "div",
      { className: "section-heading" },
      React.createElement("p", { className: "eyebrow" }, "Campus Life"),
      React.createElement("h2", null, "College Gallery Slider"),
    ),
    React.createElement(
      "div",
      { className: "slider" },
      React.createElement("img", {
        key: slide.title,
        src: slide.image,
        alt: slide.title,
      }),
      React.createElement("div", { className: "slide-caption" }, slide.title),
      React.createElement(
        "button",
        {
          className: "slider-button slider-prev",
          type: "button",
          onClick: showPreviousSlide,
          "aria-label": "Previous slide",
        },
        "<",
      ),
      React.createElement(
        "button",
        {
          className: "slider-button slider-next",
          type: "button",
          onClick: showNextSlide,
          "aria-label": "Next slide",
        },
        ">",
      ),
    ),
  );
}

function Sidebar({ isOpen, onClose }) {
  const profile = getSavedProfile();
  const links = getVisibleLinks(profile);

  return React.createElement(
    "aside",
    {
      className: isOpen ? "sidebar open" : "sidebar",
      "aria-label": "College notices",
    },
    React.createElement(
      "div",
      { className: "sidebar-head" },
      React.createElement("h2", null, "Side Bar"),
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
      { className: "sidebar-nav", "aria-label": "Sidebar navigation" },
      links.map((link) =>
        React.createElement(
          "a",
          {
            className: link.isAction ? "sidebar-login-link" : undefined,
            href: link.href,
            key: link.label,
            onClick: onClose,
          },
          link.label,
        ),
      ),
      profile
        ? React.createElement(
            "button",
            { className: "sidebar-logout", type: "button", onClick: logout },
            "Logout",
          )
        : null,
    ),
    React.createElement("h3", null, "Notice Board"),
    React.createElement(
      "ul",
      null,
      notices.map((notice) =>
        React.createElement("li", { key: notice }, notice),
      ),
    ),
    React.createElement(
      "div",
      { className: "quick-info" },
      React.createElement("strong", null, "Office Hours"),
      React.createElement("span", null, "Monday to Saturday"),
      React.createElement("span", null, "9:00 AM - 5:00 PM"),
    ),
  );
}

function ProgramIcon({ type }) {
  const commonProps = {
    viewBox: "0 0 24 24",
    "aria-hidden": "true",
  };

  if (type === "code") {
    return React.createElement(
      "svg",
      commonProps,
      React.createElement("path", { d: "M9 7 4 12l5 5" }),
      React.createElement("path", { d: "m15 7 5 5-5 5" }),
      React.createElement("path", { d: "m13 5-2 14" }),
    );
  }

  if (type === "chart") {
    return React.createElement(
      "svg",
      commonProps,
      React.createElement("path", { d: "M4 19V5" }),
      React.createElement("path", { d: "M4 19h16" }),
      React.createElement("path", { d: "M8 16v-5" }),
      React.createElement("path", { d: "M12 16V8" }),
      React.createElement("path", { d: "M16 16v-3" }),
    );
  }

  if (type === "gear") {
    return React.createElement(
      "svg",
      commonProps,
      React.createElement("circle", { cx: "12", cy: "12", r: "3" }),
      React.createElement("path", { d: "M12 2v4" }),
      React.createElement("path", { d: "M12 18v4" }),
      React.createElement("path", { d: "M4.9 4.9 7.7 7.7" }),
      React.createElement("path", { d: "m16.3 16.3 2.8 2.8" }),
      React.createElement("path", { d: "M2 12h4" }),
      React.createElement("path", { d: "M18 12h4" }),
      React.createElement("path", { d: "m4.9 19.1 2.8-2.8" }),
      React.createElement("path", { d: "m16.3 7.7 2.8-2.8" }),
    );
  }

  return React.createElement(
    "svg",
    commonProps,
    React.createElement("path", { d: "M5 7c0-2 14-2 14 0s-14 2-14 0" }),
    React.createElement("path", { d: "M5 7v5c0 2 14 2 14 0V7" }),
    React.createElement("path", { d: "M5 12v5c0 2 14 2 14 0v-5" }),
  );
}

function getApplicationLink(courseTitle) {
  return `application.html?course=${encodeURIComponent(courseTitle)}`;
}

function CoursesGrid() {
  return React.createElement(
    "section",
    { className: "courses-section", id: "courses" },
    React.createElement(
      "div",
      { className: "section-heading" },
      React.createElement("p", { className: "eyebrow" }, "Programs"),
      React.createElement("h2", null, "Popular Courses"),
    ),
    React.createElement(
      "div",
      { className: "course-grid" },
      courses.map((course) =>
        React.createElement(
          "article",
          { className: "course-card", key: course.title },
          React.createElement(
            "span",
            { className: "course-icon" },
            React.createElement(ProgramIcon, { type: course.icon }),
          ),
          React.createElement("h3", null, course.title),
          React.createElement(
            "p",
            null,
            "Practical classes, experienced faculty, projects, and career guidance for every student.",
          ),
          React.createElement(
            "a",
            {
              className: "card-button",
              href: getApplicationLink(course.title),
            },
            "Apply Now",
          ),
        ),
      ),
    ),
  );
}

function MapSection() {
  return React.createElement(
    "section",
    { className: "map-section", id: "map" },
    React.createElement(
      "div",
      { className: "section-heading" },
      React.createElement("p", { className: "eyebrow" }, "Visit Us"),
      React.createElement("h2", null, "College Map Section"),
    ),
    React.createElement(
      "div",
      { className: "map-grid" },
      React.createElement(
        "div",
        { className: "map-details" },
        React.createElement("h3", null, "edufarm College Campus"),
        React.createElement("p", null, "123 Knowledge Road, Education City"),
        React.createElement("p", null, "Phone: +91 98765 43210"),
        React.createElement("p", null, "Email: info@edufarmcollege.edu"),
      ),
      React.createElement("iframe", {
        title: "College location map",
        src: "https://www.openstreetmap.org/export/embed.html?bbox=72.8300%2C18.9100%2C72.8900%2C18.9700&layer=mapnik",
        loading: "lazy",
      }),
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
    React.createElement("p", null, "Admissions | Academics | Student Support"),
  );
}

function CollegeHomePage() {
  const [isDarkMode, setIsDarkMode] = React.useState(() => {
    return localStorage.getItem("edufarm-theme") === "dark";
  });
  const [isSidebarOpen, setIsSidebarOpen] = React.useState(false);

  function toggleSidebar() {
    setIsSidebarOpen(!isSidebarOpen);
  }

  function toggleTheme() {
    const nextMode = !isDarkMode;
    setIsDarkMode(nextMode);
    localStorage.setItem("edufarm-theme", nextMode ? "dark" : "light");
  }

  function closeSidebar() {
    setIsSidebarOpen(false);
  }

  return React.createElement(
    "div",
    { className: isDarkMode ? "app dark-mode" : "app" },
    React.createElement(Header, {
      isDarkMode: isDarkMode,
      isSidebarOpen: isSidebarOpen,
      onToggleSidebar: toggleSidebar,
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
      "div",
      { className: "animated-page" },
      React.createElement(HeroSection),
      React.createElement(
        "main",
        { className: "page-layout" },
        React.createElement(
          "div",
          { className: "content-column" },
          React.createElement(HomeStats),
          React.createElement(CoursesGrid),
          React.createElement(Slider),
          React.createElement(MapSection),
        ),
      ),
      React.createElement(Footer),
    ),
  );
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(React.createElement(CollegeHomePage));
