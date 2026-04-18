require('dotenv').config();
const express = require('express');
const cors = require('cors');

const courseRoutes = require('./routes/courseRoutes');
const goalRoutes = require('./routes/goalRoutes');
const roadmapRoutes = require('./routes/roadmapRoutes');
const careerRoutes = require('./routes/careerRoutes');

const app = express();

app.use(cors());
app.use(express.json());

app.use('/api/courses', courseRoutes);
app.use('/api/goals', goalRoutes);
app.use('/api/roadmaps', roadmapRoutes);
app.use('/api/careers', careerRoutes);

app.get('/', (req, res) => {
  res.json({ message: 'EduForge API running', mode: 'demo' });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => console.log(`EduForge Server running on port ${PORT}`));