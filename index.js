const mysql = require('mysql2/promise');
const express = require('express');
const cors = require('cors');

const app=express();
app.use(cors());
app.use(express.json());
app.use(express.static("public"));

const connection = mysql.createPool({
    host : 'localhost',
    user : 'root',
    password : 'asd',
    database : 'testdb'

});

app.get("api/expenses", async(req, res)=>{
    try{
        const[rows] = await pool.query(
            "SELECT id, title, amount, created_at FROM expenses ORDER BY id DESC"
        );
        res.json(rows);
    }catch (err){
        console.error(err);
        res.status(500).json({error : "Could not load expenses"});
    }
});

app.post("api/expenses", async(req, res)=>{
    const{title, amount, category} = req.body;
    if (!title || !category || !(Number(amount)>0)){
        return res.status(400).json({error : "Title, category and a positive amount are required"});
    }
    try{
        const [result] = await pool.query(
            "INSERT INTO expenses(title, amount, category) VALUES (?, ?, ?)",
            [title.trim(), Number(amount), category]
        );
        res.status(201).json({id: result.insertedID});
    }catch(err){
        console.error(err);
        res.status(500).json({error: "could not save expense"});
    }

});

app.delete("api/expenses", async(req, res)=>{
    try{
        await pool.query("DELETE FROM expenses WHERE id = ?", [req.params.id]);
        res.json({ok: true});
    }catch(err){
        console.error(err);
        res.status(500).json({})
    }
})