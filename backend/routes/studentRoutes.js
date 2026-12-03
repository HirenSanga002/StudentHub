const express = require('express');
const {
  getStudents,
  getStats,
  getStudent,
  createStudent,
  updateStudent,
  deleteStudent,
} = require('../controllers/studentController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

router.use(protect); // every student route needs a valid JWT

router.get('/stats', getStats); // must stay above '/:id'
router.route('/').get(getStudents).post(createStudent);
router.route('/:id').get(getStudent).put(updateStudent).delete(deleteStudent);

module.exports = router;
