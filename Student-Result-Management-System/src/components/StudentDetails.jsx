import React from "react";

function StudentDetails({ student, onBack }) {
  if (!student) return null;

  const result = student.marks >= 40 ? "PASS" : "FAIL";

  return (
    <div className="details-page">
      <div className="page-heading">
        <div>
          <p className="eyebrow">ACADEMIC RECORD</p>
          <h1>Student Result Details</h1>
          <p className="subtitle">Complete academic performance information.</p>
        </div>
        <button className="cancel-btn" onClick={onBack}>? Back to Students</button>
      </div>

      <div className="details-card">
        <div className="profile-top">
          <div className="large-avatar">{student.name.charAt(0).toUpperCase()}</div>
          <div>
            <h2>{student.name}</h2>
            <p>Section {student.section}</p>
          </div>
        </div>

        <div className="result-grid">
          <div className="result-box">
            <span>STUDENT NAME</span>
            <strong>{student.name}</strong>
          </div>
          <div className="result-box">
            <span>SECTION</span>
            <strong>{student.section}</strong>
          </div>
          <div className="result-box">
            <span>TOTAL MARKS</span>
            <strong>{student.marks}/100</strong>
          </div>
          <div className="result-box">
            <span>GRADE</span>
            <strong className="result-grade">{student.grade}</strong>
          </div>
        </div>

        <div className={result === "PASS" ? "result-status pass" : "result-status fail"}>
          Result Status: {result}
        </div>
      </div>
    </div>
  );
}

export default StudentDetails;
