import express from 'express';
import cors from 'cors';
import { getExpenses, deleteExpense, addExpense } from './database.js';

const app = express();
app.use(express.json());
app.use(cors());

app.get('/expenses', async (req, res) => {
    const expenses = await getExpenses();
    res.send(expenses)
})

app.post('/expenses', async (req, res) => {
    const { title, amount, category } = req.body;
    const result = await addExpense(title, amount, category)
    res.status(201).send({ id: result.insertId })
})

app.delete('/expenses/:id', async (req, res) => {
    const { id } = req.params;
    await deleteExpense(id);
    res.status(204).send({message: "Expense deleted successfully"})
})

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).send('Something broke!');
})

app.listen(5000, ()=>{
    console.log("Server listening on port 5000")
})