const studentLinks = [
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
];

const students = [
  {
    id: "AC2026-101",
    name: "Aarav Sharma",
    rollNo: "CS-101",
    course: "Computer Science",
    admissionDate: "12 Jan 2026",
    phone: "+91 98765 12001",
    email: "aarav.sharma@example.com",
    fees: "Paid",
    totalFees: "₹95,000",
    dueFees: "₹0",
    attendance: "94%",
  },
  {
    id: "AC2026-102",
    name: "Neha Patel",
    rollNo: "DS-114",
    course: "Data Science",
    admissionDate: "18 Jan 2026",
    phone: "+91 98765 12002",
    email: "neha.patel@example.com",
    fees: "Partial",
    totalFees: "₹1,10,000",
    dueFees: "₹25,000",
    attendance: "91%",
  },
  {
    id: "AC2026-103",
    name: "Rohan Mehta",
    rollNo: "BA-087",
    course: "Business Administration",
    admissionDate: "24 Jan 2026",
    phone: "+91 98765 12003",
    email: "rohan.mehta@example.com",
    fees: "Due",
    totalFees: "₹78,000",
    dueFees: "₹18,000",
    attendance: "87%",
  },
  {
    id: "AC2026-104",
    name: "Sara Khan",
    rollNo: "BT-052",
    course: "Biotechnology",
    admissionDate: "02 Feb 2026",
    phone: "+91 98765 12004",
    email: "sara.khan@example.com",
    fees: "Paid",
    totalFees: "₹98,000",
    dueFees: "₹0",
    attendance: "96%",
  },
  {
    id: "AC2026-105",
    name: "Kabir Joshi",
    rollNo: "ME-076",
    course: "Mechanical Engineering",
    admissionDate: "11 Feb 2026",
    phone: "+91 98765 12005",
    email: "kabir.joshi@example.com",
    fees: "Partial",
    totalFees: "₹1,05,000",
    dueFees: "₹30,000",
    attendance: "89%",
  },
  {
    id: "AC2026-106",
    name: "Mira Nair",
    rollNo: "MS-033",
    course: "Media Studies",
    admissionDate: "16 Feb 2026",
    phone: "+91 98765 12006",
    email: "mira.nair@example.com",
    fees: "Paid",
    totalFees: "₹72,000",
    dueFees: "₹0",
    attendance: "93%",
  },
];

const studentStats = [
  { label: "Total Records", value: "1,284" },
  { label: "Fees Paid", value: "842" },
  { label: "Pending Fees", value: "176" },
  { label: "Avg Attendance", value: "92%" },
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

  return studentLinks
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

function StudentSidebar({ isOpen, onClose }) {
  const links = getVisibleLinks();

  return React.createElement(
    "aside",
    {
      className: isOpen ? "sidebar open" : "sidebar",
      "aria-label": "Student data navigation",
    },
    React.createElement(
      "div",
      { className: "sidebar-head" },
      React.createElement("h2", null, "Students"),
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
      { className: "sidebar-nav", "aria-label": "Student sidebar navigation" },
      links.map((link) =>
        React.createElement(
          "a",
          { href: link.href, key: link.label, onClick: onClose },
          link.label,
        ),
      ),
    ),
    React.createElement("h3", null, "Record Fields"),
    React.createElement(
      "ul",
      null,
      React.createElement("li", null, "Profile, ID, roll number"),
      React.createElement("li", null, "Admission date and course"),
      React.createElement("li", null, "Fees, dues, attendance"),
    ),
  );
}

function StudentsHero() {
  return React.createElement(
    "section",
    { className: "students-hero" },
    React.createElement(
      "div",
      { className: "hero-content" },
      React.createElement("p", { className: "eyebrow" }, "Student Records"),
      React.createElement("h1", null, "Student Data"),
      React.createElement(
        "p",
        { className: "hero-text" },
        "View student profiles, roll numbers, admission dates, courses, fees, dues, attendance, and contact details.",
      ),
    ),
  );
}

function StudentStats() {
  return React.createElement(
    "section",
    { className: "dashboard-stats", "aria-label": "Student data statistics" },
    studentStats.map((item) =>
      React.createElement(
        "article",
        { className: "dashboard-stat-card", key: item.label },
        React.createElement("span", null, item.label),
        React.createElement("strong", null, item.value),
        React.createElement("small", null, "Student Data"),
      ),
    ),
  );
}

function getInitials(name) {
  return name
    .split(" ")
    .map((part) => part[0])
    .join("");
}

function StudentCards({ studentRecords }) {
  return React.createElement(
    "section",
    {
      className: "student-card-grid",
      "aria-label": "Featured student profiles",
    },
    studentRecords
      .slice(0, 3)
      .map((student) =>
        React.createElement(
          "article",
          { className: "student-profile-card", key: student.id },
          React.createElement(
            "div",
            { className: "student-profile-head" },
            React.createElement(
              "span",
              { className: "student-avatar" },
              getInitials(student.name),
            ),
            React.createElement(
              "div",
              null,
              React.createElement("h2", null, student.name),
              React.createElement("p", null, student.id),
            ),
          ),
          React.createElement(
            "div",
            { className: "student-detail-list" },
            React.createElement(
              "span",
              null,
              "Roll No",
              React.createElement("strong", null, student.rollNo),
            ),
            React.createElement(
              "span",
              null,
              "Course",
              React.createElement("strong", null, student.course),
            ),
            React.createElement(
              "span",
              null,
              "Admission",
              React.createElement("strong", null, student.admissionDate),
            ),
            React.createElement(
              "span",
              null,
              "Fees",
              React.createElement("strong", null, student.totalFees),
            ),
          ),
          React.createElement(
            "span",
            { className: `status-pill ${student.fees.toLowerCase()}` },
            student.fees,
          ),
        ),
      ),
  );
}

function StudentTable({ studentRecords, onEditStudent, onDeleteStudent }) {
  return React.createElement(
    "section",
    { className: "dashboard-panel dashboard-table-panel" },
    React.createElement(
      "div",
      { className: "section-heading" },
      React.createElement("p", { className: "eyebrow" }, "Records"),
      React.createElement("h2", null, "Student Information Table"),
    ),
    React.createElement(
      "div",
      { className: "table-scroll" },
      React.createElement(
        "table",
        { className: "dashboard-table student-table" },
        React.createElement(
          "thead",
          null,
          React.createElement(
            "tr",
            null,
            React.createElement("th", null, "Profile"),
            React.createElement("th", null, "Student ID"),
            React.createElement("th", null, "Roll No"),
            React.createElement("th", null, "Course"),
            React.createElement("th", null, "Admission Date"),
            React.createElement("th", null, "Total Fees"),
            React.createElement("th", null, "Due"),
            React.createElement("th", null, "Fees"),
            React.createElement("th", null, "Attendance"),
            React.createElement("th", null, "Contact"),
            React.createElement("th", null, "Action"),
          ),
        ),
        React.createElement(
          "tbody",
          null,
          studentRecords.map((student) =>
            React.createElement(
              "tr",
              { key: student.id },
              React.createElement(
                "td",
                null,
                React.createElement(
                  "div",
                  { className: "table-profile" },
                  React.createElement(
                    "span",
                    { className: "student-avatar small" },
                    getInitials(student.name),
                  ),
                  React.createElement("strong", null, student.name),
                ),
              ),
              React.createElement("td", null, student.id),
              React.createElement("td", null, student.rollNo),
              React.createElement("td", null, student.course),
              React.createElement("td", null, student.admissionDate),
              React.createElement("td", null, student.totalFees),
              React.createElement("td", null, student.dueFees),
              React.createElement(
                "td",
                null,
                React.createElement(
                  "span",
                  { className: `status-pill ${student.fees.toLowerCase()}` },
                  student.fees,
                ),
              ),
              React.createElement("td", null, student.attendance),
              React.createElement(
                "td",
                null,
                React.createElement(
                  "span",
                  { className: "contact-cell" },
                  student.phone,
                ),
                React.createElement(
                  "span",
                  { className: "contact-cell muted" },
                  student.email,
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
                      onClick: () => onEditStudent(student),
                    },
                    "Edit",
                  ),
                  React.createElement(
                    "button",
                    {
                      className: "table-delete-button",
                      type: "button",
                      onClick: () => onDeleteStudent(student),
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
  );
}

function AddStudentModal({ isOpen, editingStudent, onClose, onSaveStudent }) {
  const [formData, setFormData] = React.useState({
    id: "",
    name: "",
    rollNo: "",
    course: "Computer Science",
    admissionDate: "",
    phone: "",
    email: "",
    fees: "Paid",
    totalFees: "",
    dueFees: "",
    attendance: "",
  });

  React.useEffect(() => {
    setFormData(
      editingStudent || {
        id: "",
        name: "",
        rollNo: "",
        course: "Computer Science",
        admissionDate: "",
        phone: "",
        email: "",
        fees: "Paid",
        totalFees: "",
        dueFees: "",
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
      ...formData,
      id: formData.id.trim(),
      name: formData.name.trim(),
      rollNo: formData.rollNo.trim(),
      admissionDate: formData.admissionDate.trim(),
      phone: formData.phone.trim(),
      email: formData.email.trim(),
      totalFees: formData.totalFees.trim(),
      dueFees: formData.dueFees.trim(),
      attendance: formData.attendance.trim(),
    });
    setFormData({
      id: "",
      name: "",
      rollNo: "",
      course: "Computer Science",
      admissionDate: "",
      phone: "",
      email: "",
      fees: "Paid",
      totalFees: "",
      dueFees: "",
      attendance: "",
    });
  }

  return React.createElement(
    "div",
    { className: "modal-backdrop", role: "presentation" },
    React.createElement(
      "section",
      {
        className: "student-modal",
        role: "dialog",
        "aria-modal": "true",
        "aria-labelledby": "add-student-title",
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
            editingStudent ? "Update Record" : "New Record",
          ),
          React.createElement(
            "h2",
            { id: "add-student-title" },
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
            React.createElement("span", null, "Student ID"),
            React.createElement("input", {
              name: "id",
              value: formData.id,
              onChange: updateField,
              placeholder: "AC2026-107",
              required: true,
            }),
          ),
          React.createElement(
            "label",
            null,
            React.createElement("span", null, "Name"),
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
            React.createElement("span", null, "Roll No"),
            React.createElement("input", {
              name: "rollNo",
              value: formData.rollNo,
              onChange: updateField,
              placeholder: "CS-107",
              required: true,
            }),
          ),
          React.createElement(
            "label",
            null,
            React.createElement("span", null, "Course"),
            React.createElement(
              "select",
              { name: "course", value: formData.course, onChange: updateField },
              [
                "Computer Science",
                "Business Administration",
                "Data Science",
                "Mechanical Engineering",
                "Media Studies",
                "Biotechnology",
              ].map((course) =>
                React.createElement(
                  "option",
                  { key: course, value: course },
                  course,
                ),
              ),
            ),
          ),
          React.createElement(
            "label",
            null,
            React.createElement("span", null, "Admission Date"),
            React.createElement("input", {
              name: "admissionDate",
              value: formData.admissionDate,
              onChange: updateField,
              placeholder: "20 Feb 2026",
              required: true,
            }),
          ),
          React.createElement(
            "label",
            null,
            React.createElement("span", null, "Phone"),
            React.createElement("input", {
              name: "phone",
              value: formData.phone,
              onChange: updateField,
              placeholder: "+91 98765 12007",
              required: true,
            }),
          ),
          React.createElement(
            "label",
            null,
            React.createElement("span", null, "Email"),
            React.createElement("input", {
              type: "email",
              name: "email",
              value: formData.email,
              onChange: updateField,
              placeholder: "student@example.com",
              required: true,
            }),
          ),
          React.createElement(
            "label",
            null,
            React.createElement("span", null, "Fees"),
            React.createElement(
              "select",
              { name: "fees", value: formData.fees, onChange: updateField },
              ["Paid", "Partial", "Due"].map((status) =>
                React.createElement(
                  "option",
                  { key: status, value: status },
                  status,
                ),
              ),
            ),
          ),
          React.createElement(
            "label",
            null,
            React.createElement("span", null, "Total Fees"),
            React.createElement("input", {
              name: "totalFees",
              value: formData.totalFees,
              onChange: updateField,
              placeholder: "Rs. 95,000",
              required: true,
            }),
          ),
          React.createElement(
            "label",
            null,
            React.createElement("span", null, "Due Fees"),
            React.createElement("input", {
              name: "dueFees",
              value: formData.dueFees,
              onChange: updateField,
              placeholder: "Rs. 0",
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
            editingStudent ? "Update Table" : "Add to Table",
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
    React.createElement("p", null, "Student Data | Fees | Records"),
  );
}

function StudentsPage() {
  const [isDarkMode, setIsDarkMode] = React.useState(() => {
    return localStorage.getItem("edufarm-theme") === "dark";
  });
  const [isSidebarOpen, setIsSidebarOpen] = React.useState(false);
  const [studentRecords, setStudentRecords] = React.useState(students);
  const [isAddStudentOpen, setIsAddStudentOpen] = React.useState(false);
  const [editingStudent, setEditingStudent] = React.useState(null);

  function closeSidebar() {
    setIsSidebarOpen(false);
  }

  function saveStudent(student) {
    setStudentRecords((current) =>
      editingStudent
        ? current.map((item) =>
            item.id === editingStudent.id ? student : item,
          )
        : [student, ...current],
    );
    setEditingStudent(null);
    setIsAddStudentOpen(false);
  }

  function openAddStudent() {
    setEditingStudent(null);
    setIsAddStudentOpen(true);
  }

  function openEditStudent(student) {
    setEditingStudent(student);
    setIsAddStudentOpen(true);
  }

  function deleteStudent(student) {
    if (window.confirm(`Delete ${student.name} from the student table?`)) {
      setStudentRecords((current) =>
        current.filter((item) => item.id !== student.id),
      );
    }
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
    React.createElement(StudentSidebar, {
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
      React.createElement(StudentsHero),
      React.createElement(
        "main",
        { className: "dashboard-layout" },
        React.createElement(StudentStats),
        React.createElement(StudentCards, { studentRecords: studentRecords }),
        React.createElement(StudentTable, {
          studentRecords: studentRecords,
          onEditStudent: openEditStudent,
          onDeleteStudent: deleteStudent,
        }),
      ),
      React.createElement(Footer),
    ),
    React.createElement(
      "button",
      {
        className: "student-fab",
        type: "button",
        onClick: openAddStudent,
        "aria-label": "Add student",
      },
      "+",
    ),
    React.createElement(AddStudentModal, {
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
root.render(React.createElement(StudentsPage));
