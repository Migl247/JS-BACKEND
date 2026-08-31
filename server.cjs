const express = require('express');
const app = express();

app.get('/', (req, res) => {
    res.json({ message: 'Página Incial AutoBrilho Car Wash' });
});

app.get('/sobre', (req, res) => {
    res.json({ message: 'Na AutoBrilho Car Wash, utilizamos de produtos ecológicos para evitar a degradação ambiental e além disso realizamos o melhor serviço de enceramento do estado!' });
});

app.get('/Servicos', (req, res) => {
    res.json({ tipo: ['Enceramento', 'Lavagem', 'Polimento'], categoriaCarro: ['Hatchback', 'Sedan', 'SUV', 'Picape'], preco: [125.50, 89.90, 234.75] });
});

    app.listen(3000, () => {
    console.log('Servidor rodando na porta 3000');
});