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

function findCourse(code) {
  for (let i = 0; i < courses.length; i++) {
    if (courses[i].code === code) {
      return courses[i];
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

function addCourse(code, name) {
  if (code === "" || name === "") {
    return "Please enter course code and name";
  }
  if (findCourse(code) !== null) {
    return "Course already exists";
  }
  courses.push({ code: code, name: name });
  return "Course added";
}

function getCourses() {
  return courses;
}

if (typeof module !== "undefined") {
  module.exports = {
    addStudent,
    addCourse,
    getCourses
  };
}
