const classTeacherLinks = [
  { label: "Home", href: "index.html" },
  { label: "Teacher Profile", href: "teacher-profile.html" },
  { label: "Dashboard", href: "dashboard.html" },
  { label: "Courses", href: "courses.html" },
  { label: "Application", href: "application.html" },
  { label: "Student Data", href: "students.html" },
];

const classStudents = [
  {
    roll: "CS-101",
    name: "Aarav Sharma",
    course: "Computer Science",
    attendance: "94%",
    status: "Paid",
  },
  {
    roll: "CS-102",
    name: "Isha Rao",
    course: "Computer Science",
    attendance: "92%",
    status: "Paid",
  },
  {
    roll: "CS-103",
    name: "Dev Malik",
    course: "Computer Science",
    attendance: "88%",
    status: "Partial",
  },
  {
    roll: "CS-104",
    name: "Tara Singh",
    course: "Computer Science",
    attendance: "96%",
    status: "Paid",
  },
  {
    roll: "CS-105",
    name: "Omar Khan",
    course: "Computer Science",
    attendance: "84%",
    status: "Due",
  },
];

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
    ),
  );
}

function Sidebar({ isOpen, onClose }) {
  return React.createElement(
    "aside",
    {
      className: isOpen
        ? "sidebar open profile-sidebar"
        : "sidebar profile-sidebar",
      "aria-label": "Class teacher navigation",
    },
    React.createElement(
      "div",
      { className: "sidebar-head" },
      React.createElement("h2", null, "Class Teacher"),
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
        "aria-label": "Class teacher sidebar navigation",
      },
      classTeacherLinks.map((link) =>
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
      React.createElement("li", null, "Total student in a class."),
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
    React.createElement("p", null, "Class Teacher | Dashboard | Class Data"),
  );
}

function AddClassStudentModal({
  isOpen,
  editingStudent,
  onClose,
  onSaveStudent,
}) {
  const [formData, setFormData] = React.useState({
    roll: "",
    name: "",
    course: "Computer Science",
    attendance: "",
    status: "Paid",
  });

  React.useEffect(() => {
    setFormData(
      editingStudent || {
        roll: "",
        name: "",
        course: "Computer Science",
        attendance: "",
        status: "Paid",
      },
    );
  }, [editingStudent, isOpen]);

  if (!isOpen) {
    return null;
  }

  function updateField(event) {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    onSaveStudent({
      roll: formData.roll.trim(),
      name: formData.name.trim(),
      course: formData.course,
      attendance: formData.attendance.trim(),
      status: formData.status,
    });
    setFormData({
      roll: "",
      name: "",
      course: "Computer Science",
      attendance: "",
      status: "Paid",
    });
  }

  return React.createElement(
    "div",
    { className: "modal-backdrop", role: "presentation" },
    React.createElement(
      "section",
      {
        className: "student-modal teacher-add-modal",
        role: "dialog",
        "aria-modal": "true",
        "aria-labelledby": "add-class-student-title",
      },
      React.createElement(
        "div",
        { className: "modal-head" },
        React.createElement(
          "div",
          null,
          React.createElement(
            "p",
            { className: "eyebrow" },
            editingStudent ? "Update Class Record" : "Class Record",
          ),
          React.createElement(
            "h2",
            { id: "add-class-student-title" },
            editingStudent ? "Edit Student" : "Add Student",
          ),
        ),
        React.createElement(
          "button",
          {
            className: "modal-close",
            type: "button",
            onClick: onClose,
            "aria-label": "Close add student form",
          },
          "X",
        ),
      ),
      React.createElement(
        "form",
        { className: "student-add-form", onSubmit: handleSubmit },
        React.createElement(
          "div",
          { className: "form-grid" },
          React.createElement(
            "label",
            null,
            React.createElement("span", null, "Roll No"),
            React.createElement("input", {
              name: "roll",
              value: formData.roll,
              onChange: updateField,
              placeholder: "CS-106",
              required: true,
            }),
          ),
          React.createElement(
            "label",
            null,
            React.createElement("span", null, "Student Name"),
            React.createElement("input", {
              name: "name",
              value: formData.name,
              onChange: updateField,
              placeholder: "Student name",
              required: true,
            }),
          ),
          React.createElement(
            "label",
            null,
            React.createElement("span", null, "Course"),
            React.createElement("input", {
              name: "course",
              value: formData.course,
              onChange: updateField,
              required: true,
            }),
          ),
          React.createElement(
            "label",
            null,
            React.createElement("span", null, "Attendance"),
            React.createElement("input", {
              name: "attendance",
              value: formData.attendance,
              onChange: updateField,
              placeholder: "90%",
              required: true,
            }),
          ),
          React.createElement(
            "label",
            null,
            React.createElement("span", null, "Fees"),
            React.createElement(
              "select",
              { name: "status", value: formData.status, onChange: updateField },
              ["Paid", "Partial", "Due"].map((status) =>
                React.createElement(
                  "option",
                  { key: status, value: status },
                  status,
                ),
              ),
            ),
          ),
        ),
        React.createElement(
          "div",
          { className: "modal-actions" },
          React.createElement(
            "button",
            { className: "secondary-button", type: "button", onClick: onClose },
            "Cancel",
          ),
          React.createElement(
            "button",
            { className: "submit-button", type: "submit" },
            editingStudent ? "Update Class" : "Add to Class",
          ),
        ),
      ),
    ),
  );
}

function ClassTeacherPage() {
  const [isDarkMode, setIsDarkMode] = React.useState(
    () => localStorage.getItem("edufarm-theme") === "dark",
  );
  const [isSidebarOpen, setIsSidebarOpen] = React.useState(false);
  const [studentRecords, setStudentRecords] = React.useState(classStudents);
  const [isAddStudentOpen, setIsAddStudentOpen] = React.useState(false);
  const [editingStudent, setEditingStudent] = React.useState(null);
  const paidCount = studentRecords.filter(
    (student) => student.status === "Paid",
  ).length;

  function closeSidebar() {
    setIsSidebarOpen(false);
  }

  function toggleTheme() {
    const nextMode = !isDarkMode;
    setIsDarkMode(nextMode);
    localStorage.setItem("edufarm-theme", nextMode ? "dark" : "light");
  }

  function saveStudent(student) {
    setStudentRecords((current) =>
      editingStudent
        ? current.map((item) =>
            item.roll === editingStudent.roll ? student : item,
          )
        : [student, ...current],
    );
    setEditingStudent(null);
    setIsAddStudentOpen(false);
  }

  return React.createElement(
    "div",
    {
      className: isDarkMode
        ? "app dark-mode role-page-app"
        : "app role-page-app",
    },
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
        { className: "dashboard-panel role-page-hero" },
        React.createElement("p", { className: "eyebrow" }, "Teacher"),
        React.createElement("h1", null, "Class Teacher"),
        React.createElement(
          "p",
          null,
          "Monitor one class, attendance, fees, and student records from a compact view.",
        ),
      ),
      React.createElement(
        "section",
        { className: "dashboard-stats" },
        React.createElement(
          "article",
          { className: "dashboard-stat-card" },
          React.createElement("span", null, "Class"),
          React.createElement("strong", null, "CS-A"),
          React.createElement("small", null, "Computer Science"),
        ),
        React.createElement(
          "article",
          { className: "dashboard-stat-card" },
          React.createElement("span", null, "Total Students"),
          React.createElement("strong", null, studentRecords.length),
          React.createElement("small", null, "In class"),
        ),
        React.createElement(
          "article",
          { className: "dashboard-stat-card" },
          React.createElement("span", null, "Fees Paid"),
          React.createElement("strong", null, paidCount),
          React.createElement("small", null, "Students"),
        ),
        React.createElement(
          "article",
          { className: "dashboard-stat-card" },
          React.createElement("span", null, "Average Attendance"),
          React.createElement("strong", null, "91%"),
          React.createElement("small", null, "This month"),
        ),
      ),
      React.createElement(
        "section",
        { className: "dashboard-panel dashboard-table-panel" },
        React.createElement("p", { className: "eyebrow" }, "Class Data"),
        React.createElement("h2", null, "Total Student in a Class"),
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
                [
                  "Roll No",
                  "Student",
                  "Course",
                  "Attendance",
                  "Fees",
                  "Action",
                ].map((head) => React.createElement("th", { key: head }, head)),
              ),
            ),
            React.createElement(
              "tbody",
              null,
              studentRecords.map((student) =>
                React.createElement(
                  "tr",
                  { key: student.roll },
                  React.createElement("td", null, student.roll),
                  React.createElement("td", null, student.name),
                  React.createElement("td", null, student.course),
                  React.createElement("td", null, student.attendance),
                  React.createElement(
                    "td",
                    null,
                    React.createElement(
                      "span",
                      {
                        className: `status-pill ${student.status.toLowerCase()}`,
                      },
                      student.status,
                    ),
                  ),
                  React.createElement(
                    "td",
                    null,
                    React.createElement(
                      "div",
                      { className: "table-actions" },
                      React.createElement(
                        "button",
                        {
                          className: "table-edit-button",
                          type: "button",
                          onClick: () => {
                            setEditingStudent(student);
                            setIsAddStudentOpen(true);
                          },
                        },
                        "Edit",
                      ),
                      React.createElement(
                        "button",
                        {
                          className: "table-delete-button",
                          type: "button",
                          onClick: () => {
                            if (
                              window.confirm(
                                `Delete ${student.name} from the class table?`,
                              )
                            ) {
                              setStudentRecords((current) =>
                                current.filter(
                                  (item) => item.roll !== student.roll,
                                ),
                              );
                            }
                          },
                        },
                        "Delete",
                      ),
                    ),
                  ),
                ),
              ),
            ),
          ),
        ),
      ),
    ),
    React.createElement(Footer),
    React.createElement(
      "button",
      {
        className: "student-fab",
        type: "button",
        onClick: () => {
          setEditingStudent(null);
          setIsAddStudentOpen(true);
        },
        "aria-label": "Add class student",
      },
      "+",
    ),
    React.createElement(AddClassStudentModal, {
      isOpen: isAddStudentOpen,
      editingStudent: editingStudent,
      onClose: () => {
        setEditingStudent(null);
        setIsAddStudentOpen(false);
      },
      onSaveStudent: saveStudent,
    }),
  );
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(React.createElement(ClassTeacherPage));
