const loginModes = {
  student: {
    title: "Student Login",
    eyebrow: "Student Portal",
    intro:
      "Access class updates, applications, course details, and student records.",
    idLabel: "Student ID",
    idPlaceholder: "APX-ST-2026",
    helper: "Use your college student ID and password.",
    profileUrl: "student-profile.html",
    profile: {
      type: "student",
      name: "Aarav Sharma",
      id: "AC2026-101",
      photo:
        "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=240&q=80",
      profileUrl: "student-profile.html",
    },
  },
  teacher: {
    title: "Teacher Login",
    eyebrow: "Faculty Portal",
    intro:
      "Manage student progress, course reports, admissions, and classroom activity.",
    idLabel: "Teacher ID",
    idPlaceholder: "APX-FC-2026",
    helper: "Use your faculty ID and secure password.",
    profileUrl: "teacher-profile.html",
    profile: {
      type: "teacher",
      name: "Dr. Meera Iyer",
      id: "TCH-204",
      photo:
        "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=240&q=80",
      profileUrl: "teacher-profile.html",
    },
  },
};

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

function LoginHeader() {
  return React.createElement(
    "header",
    { className: "login-header" },
    React.createElement(
      "a",
      { className: "brand login-brand", href: "index.html" },
      React.createElement("span", { className: "brand-mark" }, "AC"),
      React.createElement("span", null, "edufarm College"),
    ),
    React.createElement(
      "div",
      { className: "login-header-actions" },
      React.createElement(ProfileBadge),
      React.createElement(
        "a",
        { className: "login-home-link", href: "index.html" },
        "Home",
      ),
      React.createElement(
        "a",
        { className: "admin-login-button", href: "admin-login.html" },
        "Management",
      ),
    ),
  );
}

function LoginForm({ mode }) {
  const [message, setMessage] = React.useState("");
  const content = loginModes[mode];

  function handleSubmit(event) {
    event.preventDefault();
    localStorage.setItem(
      "edufarm-current-profile",
      JSON.stringify(content.profile),
    );
    setMessage(`${content.title} successful. Opening your profile.`);
    window.location.href = content.profileUrl;
  }

  return React.createElement(
    "form",
    { className: "login-form", onSubmit: handleSubmit },
    React.createElement(
      "label",
      null,
      React.createElement("span", null, content.idLabel),
      React.createElement("input", {
        type: "text",
        name: "userId",
        placeholder: content.idPlaceholder,
        required: true,
      }),
    ),
    React.createElement(
      "label",
      null,
      React.createElement("span", null, "Password"),
      React.createElement("input", {
        type: "password",
        name: "password",
        placeholder: "Enter password",
        required: true,
      }),
    ),
    React.createElement(
      "div",
      { className: "login-options" },
      React.createElement(
        "label",
        null,
        React.createElement("input", { type: "checkbox", name: "remember" }),
        React.createElement("span", null, "Remember me"),
      ),
      React.createElement("a", { href: "application.html" }, "Need help?"),
    ),
    React.createElement(
      "button",
      { className: "submit-button login-submit", type: "submit" },
      "Login",
    ),
    message
      ? React.createElement("p", { className: "form-success" }, message)
      : null,
  );
}

function Footer() {
  return React.createElement(
    "footer",
    { className: "site-footer login-footer" },
    React.createElement(
      "p",
      null,
      "Copyright 2026 edufarm College. All rights reserved.",
    ),
    React.createElement(
      "p",
      null,
      "Student Login | Teacher Login | Management",
    ),
  );
}

function LoginPage() {
  const [activeMode, setActiveMode] = React.useState("student");
  const content = loginModes[activeMode];

  return React.createElement(
    "div",
    { className: "login-page" },
    React.createElement("span", { className: "login-shape login-shape-one" }),
    React.createElement("span", { className: "login-shape login-shape-two" }),
    React.createElement(LoginHeader),
    React.createElement(
      "main",
      { className: "login-main" },
      React.createElement(
        "section",
        { className: "login-copy" },
        React.createElement("p", { className: "eyebrow" }, "Secure Access"),
        React.createElement("h1", null, "Login Portal"),
        React.createElement(
          "p",
          null,
          "Choose the right login type to continue into the edufarm College digital workspace.",
        ),
      ),
      React.createElement(
        "section",
        { className: "login-card", "aria-label": "Student and teacher login" },
        React.createElement(
          "div",
          {
            className: "login-tabs",
            role: "tablist",
            "aria-label": "Login type",
          },
          React.createElement(
            "button",
            {
              className: activeMode === "student" ? "active" : "",
              type: "button",
              onClick: () => setActiveMode("student"),
            },
            "Student",
          ),
          React.createElement(
            "button",
            {
              className: activeMode === "teacher" ? "active" : "",
              type: "button",
              onClick: () => setActiveMode("teacher"),
            },
            "Teacher",
          ),
        ),
        React.createElement("p", { className: "eyebrow" }, content.eyebrow),
        React.createElement("h2", null, content.title),
        React.createElement("p", { className: "login-intro" }, content.intro),
        React.createElement(LoginForm, { mode: activeMode, key: activeMode }),
        React.createElement("p", { className: "login-helper" }, content.helper),
      ),
    ),
    React.createElement(Footer),
  );
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(React.createElement(LoginPage));
