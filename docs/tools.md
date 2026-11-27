# Tools We Used

## Category 1: Version Control and Package Management

### Git and GitHub

**What it is:** Git saves the history of our code. GitHub keeps our Git project online so the whole team can work on it.

**Why we use it:**
- We can go back to an old version if something breaks.
- Every member works on their own branch, so we do not delete each other's work.
- Every commit shows who changed what and when.
- GitHub lets the teacher see our work and our history.

**Commands we used:** `git init`, `git add`, `git commit`, `git checkout -b`, `git merge`, `git push`

**Other choice:** SVN. We chose Git because it is free, it is the most used tool, and every member has a full copy of the project.

### npm

**What it is:** npm is the package manager for JavaScript. It downloads tools (packages) for us and keeps a list of them in `package.json`.

**Why we use it:**
- We installed Jest and ESLint with one command.
- Any member can run `npm install` and get the same tools.
- We run our tools with short commands: `npm test` and `npm run lint`.

**Commands we used:** `npm install --save-dev jest`, `npm install --save-dev eslint`, `npm test`, `npm run lint`

**Other choice:** Yarn. We chose npm because it comes with Node.js, so there is nothing extra to install.

## Category 2: Testing and Code Quality

### Jest

**What it is:** Jest is a testing tool for JavaScript. We write small tests, and Jest runs them and tells us which ones pass or fail.

**Why we use it:**
- It checks that our functions give the right result.
- It is easy to read: `expect(addStudent("1", "Ahmad")).toBe("Student added")`.
- It needs no setup. We only install it and run `npm test`.
- It can show how much of the code is tested (`npx jest --coverage`).

**Other choice:** Mocha. Mocha needs extra tools (like Chai) to check results. Jest has everything in one tool, so we chose Jest.

### ESLint

**What it is:** ESLint reads our code and finds mistakes and bad style before we run the code.

**Why we use it:**
- It finds names that are not defined, variables that are not used, and other mistakes.
- It makes all members write code in the same way.
- We set our own rules in `eslint.config.js`.

**Rules we added:** `eqeqeq` (use `===`), `no-var` (use `let`), `curly` (always use `{ }`)

**Other choice:** JSHint. ESLint has more rules, lets us add our own rules, and is used more today, so we chose ESLint.
