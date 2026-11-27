function showCourses() {
  let list = document.getElementById("courseList");
  list.innerHTML = "";
  let allCourses = getCourses();
  if (allCourses.length === 0) {
    list.innerHTML = "<li>No courses yet</li>";
    return;
  }
  for (let i = 0; i < allCourses.length; i++) {
    let item = document.createElement("li");
    item.textContent = allCourses[i].code + " - " + allCourses[i].name;
    list.appendChild(item);
  }
}

document.getElementById("addStudentBtn").addEventListener("click", function () {
  let id = document.getElementById("studentId").value.trim();
  let name = document.getElementById("studentName").value.trim();
  document.getElementById("studentMessage").textContent = addStudent(id, name);
});

document.getElementById("addCourseBtn").addEventListener("click", function () {
  let code = document.getElementById("courseCode").value.trim();
  let name = document.getElementById("courseName").value.trim();
  document.getElementById("courseMessage").textContent = addCourse(code, name);
  showCourses();
});

document.getElementById("registerBtn").addEventListener("click", function () {
  let studentId = document.getElementById("registerStudentId").value.trim();
  let courseCode = document.getElementById("registerCourseCode").value.trim();
  document.getElementById("registerMessage").textContent = registerStudent(studentId, courseCode);
});

document.getElementById("showBtn").addEventListener("click", function () {
  let studentId = document.getElementById("showStudentId").value.trim();
  let list = document.getElementById("studentCourseList");
  list.innerHTML = "";
  let myCourses = getStudentCourses(studentId);
  if (myCourses.length === 0) {
    list.innerHTML = "<li>No courses found</li>";
    return;
  }
  for (let i = 0; i < myCourses.length; i++) {
    let item = document.createElement("li");
    item.textContent = myCourses[i].code + " - " + myCourses[i].name;
    list.appendChild(item);
  }
});

showCourses();
