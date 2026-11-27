const {
  addStudent,
  addCourse,
  getCourses,
  registerStudent,
  getStudentCourses,
  clearData
} = require("../src/registration.js");

beforeEach(function () {
  clearData();
});

test("add a new student", function () {
  expect(addStudent("1", "Ahmad")).toBe("Student added");
});

test("do not add the same student two times", function () {
  addStudent("1", "Ahmad");
  expect(addStudent("1", "Ahmad")).toBe("Student already exists");
});

test("do not add a student with empty name", function () {
  expect(addStudent("2", "")).toBe("Please enter student ID and name");
});

test("add a new course", function () {
  expect(addCourse("CS101", "Programming 1")).toBe("Course added");
});

test("do not add the same course two times", function () {
  addCourse("CS101", "Programming 1");
  expect(addCourse("CS101", "Programming 1")).toBe("Course already exists");
});

test("do not add a course with empty code", function () {
  expect(addCourse("", "Programming 1")).toBe("Please enter course code and name");
});

test("show available courses", function () {
  addCourse("CS101", "Programming 1");
  addCourse("CS102", "Programming 2");
  expect(getCourses().length).toBe(2);
});

test("register a student in a course", function () {
  addStudent("1", "Ahmad");
  addCourse("CS101", "Programming 1");
  expect(registerStudent("1", "CS101")).toBe("Registered successfully");
});

test("do not register a student that does not exist", function () {
  addCourse("CS101", "Programming 1");
  expect(registerStudent("99", "CS101")).toBe("Student not found");
});

test("do not register in a course that does not exist", function () {
  addStudent("1", "Ahmad");
  expect(registerStudent("1", "XX999")).toBe("Course not found");
});

test("do not register the same course two times", function () {
  addStudent("1", "Ahmad");
  addCourse("CS101", "Programming 1");
  registerStudent("1", "CS101");
  expect(registerStudent("1", "CS101")).toBe("Student already registered in this course");
});

test("show the courses of a student", function () {
  addStudent("1", "Ahmad");
  addCourse("CS101", "Programming 1");
  addCourse("CS102", "Programming 2");
  registerStudent("1", "CS101");
  registerStudent("1", "CS102");
  expect(getStudentCourses("1").length).toBe(2);
});

test("show no courses for a student that does not exist", function () {
  expect(getStudentCourses("99").length).toBe(0);
});
