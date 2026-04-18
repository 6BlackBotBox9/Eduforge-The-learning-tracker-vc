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

let roadmaps = getStorageData('roadmaps');

router.get('/', (req, res) => {
  res.json(roadmaps);
});

router.post('/', (req, res) => {
  const roadmap = { ...req.body, _id: Date.now().toString(), createdAt: new Date().toISOString() };
  roadmaps = [roadmap, ...roadmaps];
  saveStorageData('roadmaps', roadmaps);
  res.json(roadmap);
});

router.put('/:id', (req, res) => {
  roadmaps = roadmaps.map(r => r._id === req.params.id ? { ...r, ...req.body } : r);
  saveStorageData('roadmaps', roadmaps);
  res.json(roadmaps.find(r => r._id === req.params.id));
});

router.delete('/:id', (req, res) => {
  roadmaps = roadmaps.filter(r => r._id !== req.params.id);
  saveStorageData('roadmaps', roadmaps);
  res.json({ message: 'Deleted' });
});

module.exports = router;