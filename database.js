import mysql from "mysql2";
import "dotenv/config";
const pool = mysql.createPool({
    host : process.env.DB_HOST,
    user : process.env.DB_USER,
    password : process.env.DB_PASSWORD,
    database : process.env.DB_NAME
}).promise();

export async function getExpenses(){
    const [rows] = await pool.query("SELECT id, title, amount, category, created_at FROM expenses ORDER BY id DESC")
    return rows
}

export async function addExpense(title, amount, category){
    const [result] = await pool.query("INSERT INTO expenses(title, amount, category) VALUES (?, ?, ?)", [title.trim(), Number(amount), category]);
    return result
}

export async function deleteExpense(id){
    const [result] = await pool.query("DELETE FROM expenses WHERE id = ?", [id]);
    return result
}