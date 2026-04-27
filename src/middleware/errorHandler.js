const errorHandler = (err, req, res, next) => {
  console.error(err.stack);

  // Sequelize validation error
  if (err.name === "SequelizeValidationError") {
    const messages = err.errors.map((e) => e.message);
    return res.status(400).json({ success: false, errors: messages });
  }

  // Sequelize unique constraint error (duplicate key)
  if (err.name === "SequelizeUniqueConstraintError") {
    const fields = err.errors.map((e) => e.path).join(", ");
    return res
      .status(409)
      .json({ success: false, message: `Duplicate value for: ${fields}` });
  }

  // Sequelize database error (e.g. bad query)
  if (err.name === "SequelizeDatabaseError") {
    return res
      .status(400)
      .json({ success: false, message: "Invalid database operation" });
  }

  res
    .status(err.statusCode || 500)
    .json({ success: false, message: err.message || "Internal Server Error" });
};

module.exports = errorHandler;
