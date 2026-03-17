const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

const plannerRoutes = require('./routes/planner');
app.use('/api/planner', plannerRoutes);

app.get('/health', (req, res) => {
  res.json({ status: 'Aura Server is serene and active.' });
});

app.listen(PORT, () => {
  console.log(`Server flowing on port ${PORT}`);
});
