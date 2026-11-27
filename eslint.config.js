const js = require("@eslint/js");
const globals = require("globals");

module.exports = [
  js.configs.recommended,
  {
    ignores: ["coverage/"]
  },
  {
    languageOptions: {
      sourceType: "commonjs",
      globals: {
        ...globals.browser,
        ...globals.node,
        ...globals.jest
      }
    },
    rules: {
      eqeqeq: "error",
      "no-var": "error",
      curly: "error"
    }
  },
  {
    files: ["src/app.js"],
    languageOptions: {
      globals: {
        addStudent: "readonly",
        addCourse: "readonly",
        getCourses: "readonly",
        registerStudent: "readonly",
        getStudentCourses: "readonly"
      }
    }
  }
];
