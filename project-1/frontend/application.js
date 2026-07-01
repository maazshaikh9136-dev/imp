const applicationCourses = [
  "Computer Science",
  "Business Administration",
  "Data Science",
  "Mechanical Engineering",
  "Media Studies",
  "Biotechnology",
];

const sideLinks = [
  { label: "Home", href: "index.html" },
  { label: "Courses", href: "courses.html" },
  { label: "Application", href: "application.html" },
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
  { label: "Admission Help", href: "#help" },
];

function getSelectedCourse() {
  const params = new URLSearchParams(window.location.search);
  const course = params.get("course");
  return applicationCourses.includes(course) ? course : applicationCourses[0];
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

function ApplicationSidebar({ isOpen, onClose }) {
  const links = getVisibleLinks();

  return React.createElement(
    "aside",
    {
      className: isOpen ? "sidebar open" : "sidebar",
      "aria-label": "Application navigation",
    },
    React.createElement(
      "div",
      { className: "sidebar-head" },
      React.createElement("h2", null, "Apply"),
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
        "aria-label": "Application sidebar navigation",
      },
      links.map((link) =>
        React.createElement(
          "a",
          { href: link.href, key: link.label, onClick: onClose },
          link.label,
        ),
      ),
    ),
    React.createElement("h3", null, "Before You Apply"),
    React.createElement(
      "ul",
      null,
      React.createElement("li", null, "Keep your contact details ready"),
      React.createElement("li", null, "Choose your preferred course"),
      React.createElement("li", null, "Admission team will call you back"),
    ),
    React.createElement(
      "div",
      { className: "quick-info" },
      React.createElement("strong", null, "Need Help?"),
      React.createElement("span", null, "+91 98765 43210"),
      React.createElement("span", null, "9:00 AM - 5:00 PM"),
    ),
  );
}

function ApplicationHero() {
  return React.createElement(
    "section",
    { className: "application-hero" },
    React.createElement(
      "div",
      { className: "hero-content" },
      React.createElement("p", { className: "eyebrow" }, "Admissions Open"),
      React.createElement("h1", null, "Apply for Your Course"),
      React.createElement(
        "p",
        { className: "hero-text" },
        "Start your edufarm College application with a simple form. Select a featured course and share your details with the admission team.",
      ),
      React.createElement(
        "div",
        { className: "hero-actions" },
        React.createElement(
          "a",
          { className: "primary-button", href: "#application-form" },
          "Start Application",
        ),
        React.createElement(
          "a",
          { className: "secondary-button", href: "courses.html" },
          "View Courses",
        ),
      ),
    ),
  );
}

function ApplicationForm() {
  const [selectedCourse, setSelectedCourse] = React.useState(getSelectedCourse);
  const [isSubmitted, setIsSubmitted] = React.useState(false);

  function handleSubmit(event) {
    event.preventDefault();
    setIsSubmitted(true);
  }

  return React.createElement(
    "section",
    { className: "application-section", id: "application-form" },
    React.createElement(
      "div",
      { className: "application-summary" },
      React.createElement("p", { className: "eyebrow" }, "Application"),
      React.createElement("h2", null, selectedCourse),
      React.createElement(
        "p",
        null,
        "Complete the form and our admission counselor will contact you for documents, eligibility checks, and next steps.",
      ),
      React.createElement(
        "div",
        { className: "application-points" },
        React.createElement("span", null, "No application fee"),
        React.createElement("span", null, "Counselor callback"),
        React.createElement("span", null, "Course guidance"),
      ),
    ),
    React.createElement(
      "form",
      { className: "application-form", onSubmit: handleSubmit },
      React.createElement(
        "div",
        { className: "form-grid" },
        React.createElement(
          "label",
          null,
          React.createElement("span", null, "Full Name"),
          React.createElement("input", {
            type: "text",
            name: "name",
            placeholder: "Enter your name",
            required: true,
          }),
        ),
        React.createElement(
          "label",
          null,
          React.createElement("span", null, "Email Address"),
          React.createElement("input", {
            type: "email",
            name: "email",
            placeholder: "you@example.com",
            required: true,
          }),
        ),
        React.createElement(
          "label",
          null,
          React.createElement("span", null, "Phone Number"),
          React.createElement("input", {
            type: "tel",
            name: "phone",
            placeholder: "+91 98765 43210",
            required: true,
          }),
        ),
        React.createElement(
          "label",
          null,
          React.createElement("span", null, "Preferred Course"),
          React.createElement(
            "select",
            {
              name: "course",
              value: selectedCourse,
              onChange: (event) => setSelectedCourse(event.target.value),
              required: true,
            },
            applicationCourses.map((course) =>
              React.createElement(
                "option",
                { value: course, key: course },
                course,
              ),
            ),
          ),
        ),
        React.createElement(
          "label",
          null,
          React.createElement("span", null, "Education Level"),
          React.createElement(
            "select",
            { name: "education", required: true },
            React.createElement("option", { value: "" }, "Select your level"),
            React.createElement("option", { value: "12th" }, "12th Completed"),
            React.createElement("option", { value: "diploma" }, "Diploma"),
            React.createElement("option", { value: "graduate" }, "Graduate"),
          ),
        ),
        React.createElement(
          "label",
          null,
          React.createElement("span", null, "City"),
          React.createElement("input", {
            type: "text",
            name: "city",
            placeholder: "Your city",
            required: true,
          }),
        ),
      ),
      React.createElement(
        "label",
        { className: "full-field" },
        React.createElement("span", null, "Message"),
        React.createElement("textarea", {
          name: "message",
          rows: "4",
          placeholder:
            "Tell us if you need scholarship, hostel, or career guidance.",
        }),
      ),
      React.createElement(
        "button",
        { className: "submit-button", type: "submit" },
        "Submit Application",
      ),
      isSubmitted
        ? React.createElement(
            "p",
            { className: "form-success" },
            `Application request received for ${selectedCourse}. The admission team will contact you soon.`,
          )
        : null,
    ),
  );
}

function HelpSection() {
  return React.createElement(
    "section",
    { className: "application-help", id: "help" },
    React.createElement("h2", null, "Application Support"),
    React.createElement(
      "p",
      null,
      "Visit the campus office or call +91 98765 43210 for admission guidance.",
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
      "Applications | Admissions | Student Support",
    ),
  );
}

function ApplicationPage() {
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
    React.createElement(ApplicationSidebar, {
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
      React.createElement(ApplicationHero),
      React.createElement(
        "main",
        { className: "page-layout" },
        React.createElement(
          "div",
          { className: "content-column" },
          React.createElement(ApplicationForm),
          React.createElement(HelpSection),
        ),
      ),
      React.createElement(Footer),
    ),
  );
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(React.createElement(ApplicationPage));
