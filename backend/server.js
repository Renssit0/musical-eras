import express from 'express';
import cors from 'cors';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import db from './database.js';

const __dirname = dirname(fileURLToPath(import.meta.url));
const app = express();
const PORT = 3001;

app.use(cors());
app.use('/images', express.static(join(__dirname, '../public/images')));

// GET all composers grouped by era (for timeline)
app.get('/api/composers', (req, res) => {
  const composers = db.prepare(`
    SELECT * FROM composers ORDER BY
      CASE era
        WHEN 'Medieval'    THEN 1
        WHEN 'Renaissance' THEN 2
        WHEN 'Baroque'     THEN 3
        WHEN 'Classical'   THEN 4
        WHEN 'Romantic'    THEN 5
        WHEN 'Modern'      THEN 6
        ELSE 7
      END, birth_year
  `).all();
  res.json(composers);
});

// GET single composer with their pieces
app.get('/api/composers/:id', (req, res) => {
  const composer = db.prepare('SELECT * FROM composers WHERE id = ?').get(req.params.id);
  if (!composer) return res.status(404).json({ error: 'Composer not found' });
  const pieces = db.prepare('SELECT * FROM pieces WHERE composer_id = ? ORDER BY year_composed').all(req.params.id);
  res.json({ ...composer, pieces });
});

app.listen(PORT, () => console.log(`Backend running on http://localhost:${PORT}`));
