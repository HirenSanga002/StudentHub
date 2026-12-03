const mongoose = require('mongoose');
const Student = require('../models/Student');

// Only these fields can be set from the request body
const pickFields = (body) => ({
  name: body.name,
  rollNumber: body.rollNumber,
  email: body.email,
  phone: body.phone,
  course: body.course,
  semester: body.semester,
});

// Turns Mongoose / MongoDB errors into the right HTTP status
const handleError = (error, res) => {
  if (error.code === 11000) {
    return res.status(409).json({ message: 'Roll number already exists' });
  }
  if (error.name === 'ValidationError') {
    const first = Object.values(error.errors)[0];
    const message = first.name === 'CastError' ? `Invalid value for ${first.path}` : first.message;
    return res.status(400).json({ message });
  }
  if (error.name === 'CastError') {
    return res.status(400).json({ message: `Invalid value for ${error.path}` });
  }
  console.error(error);
  return res.status(500).json({ message: 'Server error. Please try again.' });
};

const notFound = (res) => res.status(404).json({ message: 'Student not found' });

// GET /api/students?search=text  (matches name, roll number or email)
const getStudents = async (req, res) => {
  try {
    const search = String(req.query.search || '').trim();
    let filter = {};
    if (search) {
      const escaped = search.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); // treat input as plain text
      const regex = new RegExp(escaped, 'i');
      filter = { $or: [{ name: regex }, { rollNumber: regex }, { email: regex }] };
    }
    const students = await Student.find(filter).sort({ createdAt: -1 });
    res.json(students);
  } catch (error) {
    handleError(error, res);
  }
};

// GET /api/students/stats
const getStats = async (req, res) => {
  try {
    const [total, recent] = await Promise.all([
      Student.countDocuments(),
      Student.find().sort({ createdAt: -1 }).limit(5),
    ]);
    res.json({ total, recent });
  } catch (error) {
    handleError(error, res);
  }
};

// GET /api/students/:id
const getStudent = async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) return notFound(res);
    const student = await Student.findById(req.params.id);
    if (!student) return notFound(res);
    res.json(student);
  } catch (error) {
    handleError(error, res);
  }
};

// POST /api/students
const createStudent = async (req, res) => {
  try {
    const student = await Student.create(pickFields(req.body));
    res.status(201).json(student);
  } catch (error) {
    handleError(error, res);
  }
};

// PUT /api/students/:id
const updateStudent = async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) return notFound(res);
    const student = await Student.findById(req.params.id);
    if (!student) return notFound(res);

    student.set(pickFields(req.body));
    await student.save(); // runs all schema validators
    res.json(student);
  } catch (error) {
    handleError(error, res);
  }
};

// DELETE /api/students/:id
const deleteStudent = async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) return notFound(res);
    const student = await Student.findByIdAndDelete(req.params.id);
    if (!student) return notFound(res);
    res.json({ message: 'Student deleted' });
  } catch (error) {
    handleError(error, res);
  }
};

module.exports = { getStudents, getStats, getStudent, createStudent, updateStudent, deleteStudent };
