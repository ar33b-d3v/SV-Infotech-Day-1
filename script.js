const API_URL = "http://localhost:5000/expenses";

const form = document.getElementById("expense-form");
const list = document.getElementById("expense-list");
const message = document.getElementById("message");

async function loadExpenses() {
  try {
    const res = await fetch(API_URL);
    const expenses = await res.json();
    showExpenses(expenses);
  } catch (err) {
    message.textContent = "Can't reach the server. Is 'node app.js' running?";
  }
}

// ---------- 2. Put them in the table and update the stats ----------
function showExpenses(expenses) {
  list.innerHTML = "";
  let total = 0;

  expenses.forEach((exp) => {
    total += Number(exp.amount);

    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${exp.title}</td>
      <td>${Number(exp.amount).toFixed(2)}</td>
      <td>${exp.category}</td>
      <td><button onclick="removeExpense(${exp.id})">Delete</button></td>
    `;
    list.appendChild(row);
  });

  const average = expenses.length > 0 ? total / expenses.length : 0;
  document.getElementById("total").textContent = total.toFixed(2);
  document.getElementById("entries").textContent = expenses.length;
  document.getElementById("average").textContent = average.toFixed(2);
}

form.addEventListener("submit", async (e) => {
  e.preventDefault(); // stops the page reloading (a reload cancels the fetch)


  const data = Object.fromEntries(new FormData(form));

  try {
    const res = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });

    if (!res.ok) {
      const result = await res.json();
      message.textContent = "Error: " + result.error;
      return;
    }

    message.textContent = "Expense added!";
    form.reset(); // clear the form
    loadExpenses(); // refresh the table
  } catch (err) {
    message.textContent = "Can't reach the server. Is 'node app.js' running?";
  }
});

async function removeExpense(id) {
  await fetch(`${API_URL}/${id}`, { method: "DELETE" });
  loadExpenses();
}


loadExpenses();