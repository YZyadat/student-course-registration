let students = [];
let courses = [];

function findStudent(id) {
  for (let i = 0; i < students.length; i++) {
    if (students[i].id === id) {
      return students[i];
    }
  }
  return null;
}

function addStudent(id, name) {
  if (id === "" || name === "") {
    return "Please enter student ID and name";
  }
  if (findStudent(id) !== null) {
    return "Student already exists";
  }
  students.push({ id: id, name: name, courses: [] });
  return "Student added";
}

if (typeof module !== "undefined") {
  module.exports = {
    addStudent
  };
}
