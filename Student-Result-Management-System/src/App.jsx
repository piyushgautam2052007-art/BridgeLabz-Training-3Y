import React, { useState } from "react";
import StudentList from "./components/StudentList";
import StudentForm from "./components/StudentForm";
import StudentDetails from "./components/StudentDetails";
import {
  getStudents,
  addStudent,
  updateStudent,
  deleteStudent
} from "./services/studentService";

function App() {
  const [students, setStudents] = useState([]);
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [mode, setMode] = useState("list");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function loadStudents() {
    try {
      setLoading(true);
      setError("");
      const data = await getStudents();
      setStudents(data);
    } catch (err) {
      setError("Cannot connect to JSON Server. Please start the backend.");
      alert(err.message);
    } finally {
      setLoading(false);
    }
  }

  async function handleSave(studentData) {
    try {
      setLoading(true);

      if (selectedStudent) {
        await updateStudent(selectedStudent.id, studentData);
        alert("Student updated successfully! Click Load Students to refresh the list.");
      } else {
        await addStudent(studentData);
        alert("Student added successfully! Click Load Students to view the updated list.");
      }

      setMode("list");
      setSelectedStudent(null);
    } catch (err) {
      alert(err.message);
    } finally {
      setLoading(false);
    }
  }

  async function handleDelete(id) {
    const confirmDelete = window.confirm("Are you sure you want to delete this student?");

    if (!confirmDelete) return;

    try {
      setLoading(true);
      await deleteStudent(id);
      alert("Student deleted successfully! Click Load Students to refresh the list.");
    } catch (err) {
      alert(err.message);
    } finally {
      setLoading(false);
    }
  }

  function handleEdit(student) {
    setSelectedStudent(student);
    setMode("form");
  }

  function handleAdd() {
    setSelectedStudent(null);
    setMode("form");
  }

  function handleCancel() {
    setSelectedStudent(null);
    setMode("list");
  }

  const averageMarks = students.length
    ? (students.reduce((total, student) => total + Number(student.marks), 0) / students.length).toFixed(1)
    : 0;

  const topMarks = students.length
    ? Math.max(...students.map((student) => Number(student.marks)))
    : 0;

  return (
    <div className="app">
      <style>{`
        * { box-sizing: border-box; }
        body { margin: 0; font-family: Arial, sans-serif; background: #f4f6fb; color: #172554; }
        button, input, select { font: inherit; }
        button { cursor: pointer; }
        .layout { min-height: 100vh; display: flex; }
        .sidebar { width: 245px; background: #172554; color: white; padding: 30px 20px; flex-shrink: 0; }
        .brand { font-size: 21px; font-weight: 800; margin-bottom: 45px; line-height: 1.4; }
        .brand span { color: #93c5fd; }
        .side-label { color: #a5b4fc; font-size: 11px; letter-spacing: 2px; margin: 25px 10px 12px; }
        .nav-item { display: block; padding: 13px 15px; border-radius: 9px; color: #dbeafe; margin: 8px 0; cursor: pointer; }
        .nav-item.active, .nav-item:hover { background: #29447e; color: white; }
        .sidebar-note { margin-top: 55px; color: #bfdbfe; font-size: 12px; line-height: 1.7; }
        .main { flex: 1; min-width: 0; padding: 30px 38px; }
        .topbar { display: flex; justify-content: space-between; align-items: center; margin-bottom: 30px; }
        .topbar p { color: #64748b; margin: 5px 0; font-size: 13px; }
        .admin { background: white; padding: 10px 15px; border-radius: 30px; font-weight: 600; font-size: 13px; }
        .page-heading { display: flex; justify-content: space-between; align-items: center; gap: 15px; margin: 25px 0; }
        h1 { font-size: 29px; margin: 5px 0; color: #172554; }
        h2 { margin: 0; font-size: 19px; }
        .eyebrow { color: #6476c5; letter-spacing: 2px; font-weight: 700; font-size: 10px; }
        .subtitle { color: #64748b; margin-top: 8px; font-size: 14px; }
        .stats { display: grid; grid-template-columns: repeat(3, 1fr); gap: 18px; margin-bottom: 27px; }
        .stat-card { background: white; padding: 22px; border-radius: 13px; box-shadow: 0 5px 20px #1725540a; }
        .stat-card span { color: #64748b; font-size: 13px; }
        .stat-card strong { display: block; font-size: 28px; margin-top: 12px; color: #172554; }
        .stat-icon { float: right; font-size: 24px; background: #eff6ff; padding: 10px; border-radius: 10px; }
        .primary-btn, .load-btn { border: 0; border-radius: 8px; padding: 12px 18px; background: #3456bd; color: white; font-weight: 600; }
        .primary-btn:hover, .load-btn:hover { background: #243f94; }
        .toolbar { display: flex; gap: 12px; margin: 20px 0; }
        .search-input { flex: 1; min-width: 100px; padding: 13px 15px; border: 1px solid #dbe2ef; border-radius: 8px; background: white; outline: none; }
        input:focus, select:focus { border-color: #5474d2; box-shadow: 0 0 0 3px #5474d21a; }
        .table-card, .form-card, .details-card { background: white; border-radius: 13px; box-shadow: 0 5px 22px #1725540a; overflow: hidden; }
        .table-heading { padding: 22px; border-bottom: 1px solid #edf0f5; }
        .table-heading p { color: #64748b; margin: 6px 0 0; font-size: 13px; }
        .table-wrapper { overflow-x: auto; }
        table { width: 100%; border-collapse: collapse; min-width: 700px; }
        th, td { text-align: left; padding: 17px 20px; border-bottom: 1px solid #edf0f5; font-size: 13px; }
        th { color: #64748b; font-size: 10px; letter-spacing: 1px; background: #fafbfe; }
        .student-name { display: flex; align-items: center; gap: 10px; }
        .avatar, .large-avatar { display: grid; place-items: center; border-radius: 50%; background: #e0eaff; color: #3456bd; font-weight: 800; }
        .avatar { width: 34px; height: 34px; }
        .section-badge, .grade-badge { padding: 6px 10px; border-radius: 20px; background: #eef2ff; color: #3456bd; font-weight: 700; }
        .grade-badge { background: #dcfce7; color: #15803d; }
        .actions { display: flex; gap: 6px; }
        .actions button { border: 0; border-radius: 6px; padding: 7px 9px; font-size: 11px; font-weight: 700; }
        .view-btn { background: #e0f2fe; color: #0369a1; }
        .edit-btn { background: #fef3c7; color: #92400e; }
        .delete-btn { background: #fee2e2; color: #b91c1c; }
        .empty-state { text-align: center; color: #64748b; padding: 35px; }
        .form-page, .details-page { max-width: 950px; margin: auto; }
        .form-card { padding: 28px; }
        .form-description { color: #64748b; font-size: 13px; margin-bottom: 25px; }
        .form-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 22px; }
        .form-group label { display: block; font-weight: 700; font-size: 13px; margin-bottom: 9px; }
        .form-group input, .form-group select { width: 100%; padding: 13px; border: 1px solid #dbe2ef; border-radius: 8px; outline: none; background: white; }
        .error { color: #dc2626; font-size: 12px; display: block; margin-top: 6px; }
        .form-actions { display: flex; justify-content: flex-end; gap: 10px; margin-top: 30px; }
        .cancel-btn { border: 1px solid #dbe2ef; background: white; color: #334155; padding: 11px 17px; border-radius: 8px; font-weight: 600; }
        .profile-top { display: flex; align-items: center; gap: 18px; padding: 28px; border-bottom: 1px solid #edf0f5; }
        .large-avatar { width: 65px; height: 65px; font-size: 27px; }
        .profile-top p { color: #64748b; }
        .result-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 15px; padding: 28px; }
        .result-box { background: #f8faff; padding: 20px; border-radius: 9px; }
        .result-box span { display: block; color: #64748b; font-size: 10px; letter-spacing: 1px; margin-bottom: 10px; }
        .result-box strong { font-size: 17px; }
        .result-grade { color: #15803d; }
        .result-status { margin: 0 28px 28px; padding: 14px; border-radius: 8px; font-weight: 800; text-align: center; }
        .pass { background: #dcfce7; color: #15803d; }
        .fail { background: #fee2e2; color: #b91c1c; }
        .footer { text-align: center; color: #94a3b8; font-size: 12px; margin-top: 35px; }
        @media(max-width: 850px) { .sidebar { width: 190px; } .main { padding: 22px; } .stats { grid-template-columns: 1fr; } }
        @media(max-width: 600px) { .layout { display: block; } .sidebar { width: 100%; padding: 18px; } .brand { margin-bottom: 15px; } .side-label, .sidebar-note { display: none; } .nav-item { display: inline-block; margin: 5px; } .main { padding: 17px; } .page-heading { align-items: flex-start; flex-direction: column; } .form-grid, .result-grid { grid-template-columns: 1fr; } .toolbar { flex-direction: column; } .topbar { align-items: flex-start; gap: 10px; } }
      `}</style>

      <div className="layout">
        <aside className="sidebar">
          <div className="brand">STUDENT<span>RESULT</span></div>

          <div className="side-label">MAIN MENU</div>

          <div
            className={mode === "list" ? "nav-item active" : "nav-item"}
            onClick={() => setMode("list")}
          >
            ? &nbsp; Dashboard
          </div>

          <div className="nav-item" onClick={handleAdd}>
            + &nbsp; Add Student
          </div>

          <div className="sidebar-note">
            Student Result Management System
            <br />
            Academic Record Dashboard
          </div>
        </aside>

        <main className="main">
          <div className="topbar">
            <div>
              <strong>Student Management Portal</strong>
              <p>Manage student records and academic results</p>
            </div>
            <div className="admin">? Administrator</div>
          </div>

          {mode === "list" && (
            <>
              <div className="stats">
                <div className="stat-card">
                  <span className="stat-icon">?????</span>
                  <span>Total Students</span>
                  <strong>{students.length}</strong>
                </div>
                <div className="stat-card">
                  <span className="stat-icon">??</span>
                  <span>Average Marks</span>
                  <strong>{averageMarks}</strong>
                </div>
                <div className="stat-card">
                  <span className="stat-icon">??</span>
                  <span>Highest Marks</span>
                  <strong>{topMarks}/100</strong>
                </div>
              </div>

              {error && <p className="error">{error}</p>}

              <StudentList
                students={students}
                onLoad={loadStudents}
                onAdd={handleAdd}
                onEdit={handleEdit}
                onDelete={handleDelete}
                onView={(student) => {
                  setSelectedStudent(student);
                  setMode("details");
                }}
                search={search}
                setSearch={setSearch}
                loading={loading}
              />
            </>
          )}

          {mode === "form" && (
            <StudentForm
              selectedStudent={selectedStudent}
              onSave={handleSave}
              onCancel={handleCancel}
              loading={loading}
            />
          )}

          {mode === "details" && (
            <StudentDetails
              student={selectedStudent}
              onBack={() => setMode("list")}
            />
          )}

          <div className="footer">
            Student Result Management System · Built with React and JSON Server
          </div>
        </main>
      </div>
    </div>
  );
}

export default App;
