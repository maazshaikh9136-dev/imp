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

function Footer() {
  return React.createElement(
    "footer",
    { className: "site-footer login-footer" },
    React.createElement(
      "p",
      null,
      "Copyright 2026 edufarm College. All rights reserved.",
    ),
    React.createElement("p", null, "Management | Dashboard | College Data"),
  );
}

function AdminLoginPage() {
  const [message, setMessage] = React.useState("");

  function handleSubmit(event) {
    event.preventDefault();
    localStorage.setItem(
      "edufarm-current-profile",
      JSON.stringify({
        type: "management",
        name: "Management Admin",
        id: "APX-ADMIN",
        photo:
          "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=240&q=80",
        profileUrl: "management-data.html",
      }),
    );
    setMessage("Management login successful. Opening college data.");
    window.location.href = "management-data.html";
  }

  return React.createElement(
    "div",
    { className: "login-page admin-page" },
    React.createElement("span", { className: "login-shape login-shape-one" }),
    React.createElement("span", { className: "login-shape login-shape-two" }),
    React.createElement(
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
          { className: "login-home-link", href: "login.html" },
          "Student / Teacher",
        ),
        React.createElement(
          "a",
          { className: "admin-login-button", href: "index.html" },
          "Home",
        ),
      ),
    ),
    React.createElement(
      "main",
      { className: "login-main admin-login-main" },
      React.createElement(
        "section",
        {
          className: "login-card admin-login-card",
          "aria-label": "Admin login",
        },
        React.createElement("p", { className: "eyebrow" }, "Admin Portal"),
        React.createElement("h1", null, "Management Login"),
        React.createElement(
          "p",
          { className: "login-intro" },
          "Open the dashboard, courses, applications, and college data.",
        ),
        React.createElement(
          "form",
          { className: "login-form", onSubmit: handleSubmit },
          React.createElement(
            "label",
            null,
            React.createElement("span", null, "Admin ID"),
            React.createElement("input", {
              type: "text",
              name: "adminId",
              placeholder: "APX-ADMIN",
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
            "button",
            { className: "submit-button login-submit", type: "submit" },
            "Login as Admin",
          ),
          message
            ? React.createElement("p", { className: "form-success" }, message)
            : null,
        ),
      ),
    ),
    React.createElement(Footer),
  );
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(React.createElement(AdminLoginPage));
