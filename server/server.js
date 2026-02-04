import express from 'express';
import jkt48Api from '@jkt48/core';
import 'dotenv/config';

const app = express();

app.get('/api/members', async (req, res) => {
    try {
        const members = await jkt48Api.members(process.env.JKT48_API_KEY);
        res.json(members);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

app.listen(3000, () => {
    console.log('Backend jalan di http://localhost:3000');
});
