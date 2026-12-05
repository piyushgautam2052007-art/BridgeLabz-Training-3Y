import React from "react";

function StudentList({ students, onLoad, onAdd, onEdit, onDelete, onView, search, setSearch, loading }) {
  const filteredStudents = students.filter((student) =>
    student.name.toLowerCase().includes(search.toLowerCase()) ||
    student.section.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <div className="page-heading">
        <div>
          <p className="eyebrow">ACADEMIC MANAGEMENT</p>
          <h1>Student Records</h1>
          <p className="subtitle">Manage and monitor student academic performance.</p>
        </div>

        <button className="primary-btn" onClick={onAdd}>+ Add Student</button>
      </div>

      <div className="toolbar">
        <input
          className="search-input"
          type="text"
          placeholder="Search by student name or section..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <button className="load-btn" onClick={onLoad} disabled={loading}>
          {loading ? "Loading..." : "? Load Students"}
        </button>
      </div>

      <div className="table-card">
        <div className="table-heading">
          <div>
            <h2>All Students</h2>
            <p>{filteredStudents.length} students found</p>
          </div>
        </div>

        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>STUDENT</th>
                <th>SECTION</th>
                <th>MARKS</th>
                <th>GRADE</th>
                <th>ACTIONS</th>
              </tr>
            </thead>

            <tbody>
              {filteredStudents.length > 0 ? (
                filteredStudents.map((student) => (
                  <tr key={student.id}>
                    <td>
                      <div className="student-name">
                        <div className="avatar">
                          {student.name.charAt(0).toUpperCase()}
                        </div>
                        <strong>{student.name}</strong>
                      </div>
                    </td>
                    <td><span className="section-badge">{student.section}</span></td>
                    <td><strong>{student.marks}/100</strong></td>
                    <td><span className="grade-badge">{student.grade}</span></td>
                    <td>
                      <div className="actions">
                        <button className="view-btn" onClick={() => onView(student)}>View</button>
                        <button className="edit-btn" onClick={() => onEdit(student)}>Edit</button>
                        <button className="delete-btn" onClick={() => onDelete(student.id)}>Delete</button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5" className="empty-state">
                    No students found. Click Load Students or Add Student.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default StudentList;
