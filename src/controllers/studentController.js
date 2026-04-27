const { Op } = require("sequelize");
const Student = require("../models/Student");

// @desc    Create a new student
// @route   POST /students
exports.createStudent = async (req, res, next) => {
  try {
    const student = await Student.create(req.body);
    res.status(201).json({ success: true, data: student });
  } catch (error) {
    next(error);
  }
};

// @desc    Fetch all students (with pagination & search)
// @route   GET /students?page=1&limit=10&search=john
exports.getAllStudents = async (req, res, next) => {
  try {
    const page = Math.max(parseInt(req.query.page, 10) || 1, 1);
    const limit = Math.max(parseInt(req.query.limit, 10) || 10, 1);
    const offset = (page - 1) * limit;

    // Build search filter
    const where = {};
    if (req.query.search) {
      where[Op.or] = [
        { name: { [Op.like]: `%${req.query.search}%` } },
        { email: { [Op.like]: `%${req.query.search}%` } },
        { course: { [Op.like]: `%${req.query.search}%` } },
      ];
    }

    const { count: total, rows: students } = await Student.findAndCountAll({
      where,
      order: [["createdAt", "DESC"]],
      offset,
      limit,
    });

    res.json({
      success: true,
      count: students.length,
      total,
      page,
      totalPages: Math.ceil(total / limit),
      data: students,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Fetch a student by ID
// @route   GET /students/:id
exports.getStudentById = async (req, res, next) => {
  try {
    const student = await Student.findByPk(req.params.id);
    if (!student) {
      return res.status(404).json({ success: false, message: "Student not found" });
    }
    res.json({ success: true, data: student });
  } catch (error) {
    next(error);
  }
};

// @desc    Update student details
// @route   PUT /students/:id
exports.updateStudent = async (req, res, next) => {
  try {
    const student = await Student.findByPk(req.params.id);
    if (!student) {
      return res.status(404).json({ success: false, message: "Student not found" });
    }
    await student.update(req.body);
    res.json({ success: true, data: student });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete a student
// @route   DELETE /students/:id
exports.deleteStudent = async (req, res, next) => {
  try {
    const student = await Student.findByPk(req.params.id);
    if (!student) {
      return res.status(404).json({ success: false, message: "Student not found" });
    }
    await student.destroy();
    res.json({ success: true, message: "Student deleted successfully" });
  } catch (error) {
    next(error);
  }
};
