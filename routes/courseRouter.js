const express = require('express');
const Course = require('../models/Course');

const router = express.Router();

const notFound = (res) => res.status(404).json({ message: 'Course not found' });

router.post('/', async (req, res) => {
  const course = await Course.create(req.body ?? {});
  res.status(201).json(course);
});

router.get('/', async (req, res) => {
  const filter = req.query.category ? { category: String(req.query.category) } : {};
  const courses = await Course.find(filter);
  res.json(courses);
});

router.get('/:id', async (req, res) => {
  const course = await Course.findById(req.params.id);
  if (!course) return notFound(res);
  res.json(course);
});

router.put('/:id', async (req, res) => {
  const course = await Course.findByIdAndUpdate(req.params.id, req.body ?? {}, {
    returnDocument: 'after',
    runValidators: true
  });
  if (!course) return notFound(res);
  res.json(course);
});

router.delete('/:id', async (req, res) => {
  const course = await Course.findByIdAndDelete(req.params.id);
  if (!course) return notFound(res);
  res.json({ message: 'Course deleted successfully', course });
});

module.exports = router;
