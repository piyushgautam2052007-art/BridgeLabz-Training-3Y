const API_URL = "http://localhost:3001/students";

export async function getStudents() {
  const response = await fetch(API_URL);

  if (!response.ok) {
    throw new Error("Unable to load students");
  }

  return await response.json();
}

export async function addStudent(student) {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(student)
  });

  if (!response.ok) {
    throw new Error("Unable to add student");
  }

  return await response.json();
}

export async function updateStudent(id, student) {
  const response = await fetch(API_URL + "/" + id, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(student)
  });

  if (!response.ok) {
    throw new Error("Unable to update student");
  }

  return await response.json();
}

export async function deleteStudent(id) {
  const response = await fetch(API_URL + "/" + id, {
    method: "DELETE"
  });

  if (!response.ok) {
    throw new Error("Unable to delete student");
  }

  return true;
}
