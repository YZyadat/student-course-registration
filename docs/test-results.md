# Test Results

## How to run

```
npm install
npm test
npm run lint
```

## Jest results

| # | Test | Type | Result |
|---|------|------|--------|
| 1 | add a new student | Success | Passed |
| 2 | do not add the same student two times | Fail case | Passed |
| 3 | do not add a student with empty name | Fail case | Passed |
| 4 | add a new course | Success | Passed |
| 5 | do not add the same course two times | Fail case | Passed |
| 6 | do not add a course with empty code | Fail case | Passed |
| 7 | show available courses | Success | Passed |
| 8 | register a student in a course | Success | Passed |
| 9 | do not register a student that does not exist | Fail case | Passed |
| 10 | do not register in a course that does not exist | Fail case | Passed |
| 11 | do not register the same course two times | Fail case | Passed |
| 12 | show the courses of a student | Success | Passed |
| 13 | show no courses for a student that does not exist | Fail case | Passed |

```
Test Suites: 1 passed, 1 total
Tests:       13 passed, 13 total
```

Coverage (`npx jest --coverage`):

```
File             | % Stmts | % Branch | % Funcs | % Lines
registration.js  |     100 |     92.3 |     100 |     100
```

## ESLint results

First run:

```
src/app.js
   4:20  error  'getCourses' is not defined         no-undef
  19:59  error  'addStudent' is not defined         no-undef
  25:58  error  'addCourse' is not defined          no-undef
  29:60  error  'registerStudent' is not defined    no-undef
  36:19  error  'getStudentCourses' is not defined  no-undef

5 problems (5 errors, 0 warnings)
```

After the fix: **0 problems**.

## Problems we found

| # | Problem | How we found it | How we fixed it |
|---|---------|-----------------|-----------------|
| 1 | The tests shared the same data. A test could pass only because an older test already added a student or a course. | We read the tests again after they passed. | We added a `clearData()` function and call it in `beforeEach`, so every test starts with empty data. |
| 2 | ESLint said 5 functions in `app.js` are "not defined". They are in `registration.js`, and ESLint checks each file alone. | `npm run lint` | We told ESLint about these functions in `eslint.config.js`. |
| 3 | The "Register" button said "already registered" on the first click. The register and show code was put inside the "Add Course" code by mistake, so it ran one more time for every new course. | We tested the page by hand in the browser. Jest and ESLint did not find it, because the code was valid and Jest only tests `registration.js`. | We moved the code out to its right place (branch `fix-buttons`). |
