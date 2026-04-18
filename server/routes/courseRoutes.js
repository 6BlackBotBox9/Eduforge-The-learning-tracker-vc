const express = require('express');
const router = express.Router();

const getStorageData = (key) => {
  try {
    const data = require('fs').readFileSync(`./data/${key}.json`, 'utf8');
    return JSON.parse(data);
  } catch {
    return [];
  }
};

const saveStorageData = (key, data) => {
  try {
    require('fs').mkdirSync('./data', { recursive: true });
    require('fs').writeFileSync(`./data/${key}.json`, JSON.stringify(data, null, 2));
  } catch (e) {
    console.error('Save error:', e);
  }
};

let courses = getStorageData('courses');
let goals = getStorageData('goals');
let roadmaps = getStorageData('roadmaps');

router.get('/', (req, res) => {
  res.json(courses);
});

router.post('/', (req, res) => {
  const course = { ...req.body, _id: Date.now().toString(), createdAt: new Date().toISOString() };
  courses = [course, ...courses];
  saveStorageData('courses', courses);
  res.json(course);
});

router.put('/:id', (req, res) => {
  courses = courses.map(c => c._id === req.params.id ? { ...c, ...req.body } : c);
  saveStorageData('courses', courses);
  res.json(courses.find(c => c._id === req.params.id));
});

router.delete('/:id', (req, res) => {
  courses = courses.filter(c => c._id !== req.params.id);
  saveStorageData('courses', courses);
  res.json({ message: 'Deleted' });
});

module.exports = router;