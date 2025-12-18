const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.json());
app.use((req, res, next) => {
  console.log(req.method, req.url);
  next();
});

// ⚠️ ВАЖНО: let, а не const, и данные внутри файла
let animals = [
  { id: 1, name: "Лев", species: "Кошачьи", habitat: "Саванна", image_url: "https://via.placeholder.com/150?text=Лев", description: "Царь зверей." },
  { id: 2, name: "Панда", species: "Медвежьи", habitat: "Горы Китая", image_url: "https://via.placeholder.com/150?text=Панда", description: "Ест бамбук." }
];

// GET все
app.get('/api/animals', (req, res) => {
  res.json(animals);
});

// POST добавить
app.post('/api/animals', (req, res) => {
  const { name, species, habitat, image_url, description } = req.body;
  if (!name || !species || !habitat || !image_url || !description) {
    return res.status(400).json({ error: "Все поля обязательны" });
  }
  const newId = animals.length > 0 ? Math.max(...animals.map(a => a.id)) + 1 : 1;
  const newAnimal = { id: newId, name, species, habitat, image_url, description };
  animals.push(newAnimal); // ✅ Теперь работает!
  res.status(201).json(newAnimal);
});

app.get('/', (req, res) => {
  res.send('<h1>Работает</h1><p>Проверь /api/animals после POST</p>');
});

app.listen(PORT, () => {
  console.log('Сервер запущен на порту', PORT);
});
