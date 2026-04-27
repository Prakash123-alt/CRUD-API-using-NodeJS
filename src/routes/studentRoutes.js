const express = require("express");
const router = express.Router();
const {
  createStudent,
  getAllStudents,
  getStudentById,
  updateStudent,
  deleteStudent,
} = require("../controllers/studentController");
const {
  validateStudent,
  validateStudentUpdate,
} = require("../validators/studentValidator");

router.route("/").post(validateStudent, createStudent).get(getAllStudents);

router
  .route("/:id")
  .get(getStudentById)
  .put(validateStudentUpdate, updateStudent)
  .delete(deleteStudent);

module.exports = router;
