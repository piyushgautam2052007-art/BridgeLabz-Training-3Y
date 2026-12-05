import React, { useState } from "react";

function StudentForm({ selectedStudent, onSave, onCancel, loading }) {
  const [formData, setFormData] = useState({
    name: selectedStudent ? selectedStudent.name : "",
    section: selectedStudent ? selectedStudent.section : "",
    marks: selectedStudent ? selectedStudent.marks : "",
    grade: selectedStudent ? selectedStudent.grade : ""
  });

  const [errors, setErrors] = useState({});

  function handleChange(e) {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    setErrors({ ...errors, [name]: "" });
  }

  function calculateGrade(marks) {
    if (marks >= 90) return "A+";
    if (marks >= 80) return "A";
    if (marks >= 70) return "B+";
    if (marks >= 60) return "B";
    if (marks >= 50) return "C";
    if (marks >= 40) return "D";
    return "F";
  }

  function handleSubmit(e) {
    e.preventDefault();

    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Student name is required";
    }

    if (!formData.section.trim()) {
      newErrors.section = "Section is required";
    }

    if (formData.marks === "" || Number(formData.marks) < 0 || Number(formData.marks) > 100) {
      newErrors.marks = "Enter marks between 0 and 100";
    }

    if (!formData.grade.trim()) {
      newErrors.grade = "Grade is required";
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    onSave({
      ...formData,
      marks: Number(formData.marks),
      grade: formData.grade.trim().toUpperCase()
    });
  }

  function handleMarksChange(e) {
    const value = e.target.value;

    setFormData({
      ...formData,
      marks: value,
      grade: value !== "" && Number(value) >= 0 && Number(value) <= 100
        ? calculateGrade(Number(value))
        : formData.grade
    });

    setErrors({ ...errors, marks: "" });
  }

  return (
    <div className="form-page">
      <div className="page-heading">
        <div>
          <p className="eyebrow">STUDENT INFORMATION</p>
          <h1>{selectedStudent ? "Edit Student" : "Add New Student"}</h1>
          <p className="subtitle">Enter the academic information below.</p>
        </div>
      </div>

      <form className="form-card" onSubmit={handleSubmit}>
        <h2>Student Details</h2>
        <p className="form-description">All fields are required.</p>

        <div className="form-grid">
          <div className="form-group">
            <label>Student Name</label>
            <input
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter full name"
            />
            {errors.name && <span className="error">{errors.name}</span>}
          </div>

          <div className="form-group">
            <label>Section</label>
            <select name="section" value={formData.section} onChange={handleChange}>
              <option value="">Select Section</option>
              <option value="A">Section A</option>
              <option value="B">Section B</option>
              <option value="C">Section C</option>
              <option value="D">Section D</option>
            </select>
            {errors.section && <span className="error">{errors.section}</span>}
          </div>

          <div className="form-group">
            <label>Marks (Out of 100)</label>
            <input
              type="number"
              name="marks"
              min="0"
              max="100"
              value={formData.marks}
              onChange={handleMarksChange}
              placeholder="Enter marks"
            />
            {errors.marks && <span className="error">{errors.marks}</span>}
          </div>

          <div className="form-group">
            <label>Grade</label>
            <select name="grade" value={formData.grade} onChange={handleChange}>
              <option value="">Select Grade</option>
              <option value="A+">A+</option>
              <option value="A">A</option>
              <option value="B+">B+</option>
              <option value="B">B</option>
              <option value="C">C</option>
              <option value="D">D</option>
              <option value="F">F</option>
            </select>
            {errors.grade && <span className="error">{errors.grade}</span>}
          </div>
        </div>

        <div className="form-actions">
          <button type="button" className="cancel-btn" onClick={onCancel}>Cancel</button>
          <button type="submit" className="primary-btn" disabled={loading}>
            {loading ? "Saving..." : selectedStudent ? "Update Student" : "Save Student"}
          </button>
        </div>
      </form>
    </div>
  );
}

export default StudentForm;
