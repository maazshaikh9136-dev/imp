const subjectTeacherLinks = [
  { label: "Home", href: "index.html" },
  { label: "Teacher Profile", href: "teacher-profile.html" },
  { label: "Dashboard", href: "dashboard.html" },
  { label: "Courses", href: "courses.html" },
  { label: "Application", href: "application.html" },
  { label: "Student Data", href: "students.html" },
];

const subjectStudents = [
  {
    roll: "CS-101",
    name: "Aarav Sharma",
    subject: "Data Structures",
    marks: "88",
    attendance: "94%",
  },
  {
    roll: "DS-114",
    name: "Neha Patel",
    subject: "Data Structures",
    marks: "91",
    attendance: "91%",
  },
  {
    roll: "BA-087",
    name: "Rohan Mehta",
    subject: "Business Analytics",
    marks: "78",
    attendance: "87%",
  },
  {
    roll: "BT-052",
    name: "Sara Khan",
    subject: "Bioinformatics",
    marks: "86",
    attendance: "96%",
  },
  {
    roll: "ME-076",
    name: "Kabir Joshi",
    subject: "Engineering Maths",
    marks: "81",
    attendance: "89%",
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
      "aria-label": "Subject teacher navigation",
    },
    React.createElement(
      "div",
      { className: "sidebar-head" },
      React.createElement("h2", null, "Subject Teacher"),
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
        "aria-label": "Subject teacher sidebar navigation",
      },
      subjectTeacherLinks.map((link) =>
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
      React.createElement("li", null, "Total student in a subject."),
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
      "Subject Teacher | Dashboard | Subject Data",
    ),
  );
}

function AddSubjectStudentModal({
  isOpen,
  editingStudent,
  onClose,
  onSaveStudent,
}) {
  const [formData, setFormData] = React.useState({
    roll: "",
    name: "",
    subject: "Data Structures",
    marks: "",
    attendance: "",
  });

  React.useEffect(() => {
    setFormData(
      editingStudent || {
        roll: "",
        name: "",
        subject: "Data Structures",
        marks: "",
        attendance: "",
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
      subject: formData.subject.trim(),
      marks: formData.marks.trim(),
      attendance: formData.attendance.trim(),
    });
    setFormData({
      roll: "",
      name: "",
      subject: "Data Structures",
      marks: "",
      attendance: "",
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
        "aria-labelledby": "add-subject-student-title",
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
            editingStudent ? "Update Subject Record" : "Subject Record",
          ),
          React.createElement(
            "h2",
            { id: "add-subject-student-title" },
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
            React.createElement("span", null, "Subject"),
            React.createElement("input", {
              name: "subject",
              value: formData.subject,
              onChange: updateField,
              required: true,
            }),
          ),
          React.createElement(
            "label",
            null,
            React.createElement("span", null, "Marks"),
            React.createElement("input", {
              name: "marks",
              value: formData.marks,
              onChange: updateField,
              placeholder: "85",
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
            editingStudent ? "Update Subject" : "Add to Subject",
          ),
        ),
      ),
    ),
  );
}

function SubjectTeacherPage() {
  const [isDarkMode, setIsDarkMode] = React.useState(
    () => localStorage.getItem("edufarm-theme") === "dark",
  );
  const [isSidebarOpen, setIsSidebarOpen] = React.useState(false);
  const [studentRecords, setStudentRecords] = React.useState(subjectStudents);
  const [isAddStudentOpen, setIsAddStudentOpen] = React.useState(false);
  const [editingStudent, setEditingStudent] = React.useState(null);
  const averageMarks = Math.round(
    studentRecords.reduce((sum, student) => sum + Number(student.marks), 0) /
      studentRecords.length,
  );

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
        React.createElement("h1", null, "Subject Teacher"),
        React.createElement(
          "p",
          null,
          "Review students connected to your subjects, marks, and attendance.",
        ),
      ),
      React.createElement(
        "section",
        { className: "dashboard-stats" },
        React.createElement(
          "article",
          { className: "dashboard-stat-card" },
          React.createElement("span", null, "Main Subject"),
          React.createElement("strong", null, "Data Structures"),
          React.createElement("small", null, "Assigned"),
        ),
        React.createElement(
          "article",
          { className: "dashboard-stat-card" },
          React.createElement("span", null, "Total Students"),
          React.createElement("strong", null, studentRecords.length),
          React.createElement("small", null, "In subject"),
        ),
        React.createElement(
          "article",
          { className: "dashboard-stat-card" },
          React.createElement("span", null, "Average Marks"),
          React.createElement("strong", null, averageMarks),
          React.createElement("small", null, "Out of 100"),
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
        React.createElement("p", { className: "eyebrow" }, "Subject Data"),
        React.createElement("h2", null, "Total Student in a Subject"),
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
                  "Subject",
                  "Marks",
                  "Attendance",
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
                  React.createElement("td", null, student.subject),
                  React.createElement("td", null, student.marks),
                  React.createElement("td", null, student.attendance),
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
                                `Delete ${student.name} from the subject table?`,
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
        "aria-label": "Add subject student",
      },
      "+",
    ),
    React.createElement(AddSubjectStudentModal, {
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
root.render(React.createElement(SubjectTeacherPage));
