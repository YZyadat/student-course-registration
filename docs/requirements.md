# Requirements Document

## 1. About the system

The Student Course Registration System is a small web page. It lets an admin add students and courses, and lets a student register in courses and see the courses they registered in.

## 2. Users

| User | What they do |
|------|--------------|
| Admin | Adds students and adds courses |
| Student | Sees the courses, registers in a course, sees their own courses |

## 3. Functional requirements

| ID | Requirement | Rules |
|----|-------------|-------|
| FR1 | Add a student | The student needs an ID and a name. Two students can not have the same ID. |
| FR2 | Add a course | The course needs a code and a name. Two courses can not have the same code. |
| FR3 | Display available courses | The page shows all courses. If there are no courses it shows "No courses yet". |
| FR4 | Register a student in a course | The student must exist. The course must exist. The student can not register in the same course two times. |
| FR5 | Display a student's registered courses | The page shows the courses of the student. If there are none it shows "No courses found". |

## 4. Non-functional requirements

| ID | Requirement |
|----|-------------|
| NFR1 | The system runs in any web browser without a server. |
| NFR2 | The page is simple and easy to use. |
| NFR3 | Every action shows a clear message to the user. |
| NFR4 | The main functions are tested with Jest. |
| NFR5 | The code passes ESLint with no errors. |

## 5. Limits

- The data is kept in memory only. When the page is refreshed, the data is gone.
- There is no login.

## 6. Use case diagram

![Use case diagram](use-case-diagram.png)

The source of the diagram is in [use-case-diagram.puml](use-case-diagram.puml). It can be opened in PlantUML.
