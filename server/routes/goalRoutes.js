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

let goals = getStorageData('goals');

router.get('/', (req, res) => {
  res.json(goals);
});

router.post('/', (req, res) => {
  const goal = { ...req.body, _id: Date.now().toString(), createdAt: new Date().toISOString() };
  goals = [goal, ...goals];
  saveStorageData('goals', goals);
  res.json(goal);
});

router.put('/:id', (req, res) => {
  goals = goals.map(g => g._id === req.params.id ? { ...g, ...req.body } : g);
  saveStorageData('goals', goals);
  res.json(goals.find(g => g._id === req.params.id));
});

router.delete('/:id', (req, res) => {
  goals = goals.filter(g => g._id !== req.params.id);
  saveStorageData('goals', goals);
  res.json({ message: 'Deleted' });
});

module.exports = router;