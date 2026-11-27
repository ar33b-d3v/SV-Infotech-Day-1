import express from 'express';
const app = express();
app.use(express.json());
import { getExpenses, deleteExpense, addExpense } from './database.js';

app.get('/expenses', async (req, res) => {
    const expenses = await getExpenses();
    res.send(expenses)
})

app.post('/expenses', async (req, res) => {
    const { title, amount, category } = req.body;
    const result = await addExpense(title, amount, category)
    res.status(201).send({ id: result.insertId })
})

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).send('Something broke!');
})

app.listen(5000, ()=>{
    console.log("Server listening on port 5000")
})