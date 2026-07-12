// ================================
// Personal Finance Tracker
// ================================

// Form Elements
const form = document.getElementById("financeForm");
const title = document.getElementById("title");
const amount = document.getElementById("amount");
const date = document.getElementById("date");
const type = document.getElementById("type");
const category = document.getElementById("category");

// Summary
const balance = document.getElementById("balance");
const income = document.getElementById("income");
const expense = document.getElementById("expense");
const savings = document.getElementById("savings");

// List
const transactionList = document.getElementById("transactionList");

// Search & Filters
const search = document.getElementById("search");
const filterCategory = document.getElementById("filterCategory");
const sort = document.getElementById("sort");

// Theme
const themeToggle = document.getElementById("themeToggle");

// ================================
// Local Storage
// ================================

let transactions = JSON.parse(localStorage.getItem("transactions")) || [];

let pieChart;
let barChart;

// ================================
// Save Data
// ================================

function saveData() {
    localStorage.setItem("transactions", JSON.stringify(transactions));
}

// ================================
// Update Summary Cards
// ================================

function updateSummary() {

    let totalIncome = 0;
    let totalExpense = 0;

    transactions.forEach(transaction => {

        if (transaction.type === "income") {
            totalIncome += transaction.amount;
        } else {
            totalExpense += transaction.amount;
        }

    });

    const currentBalance = totalIncome - totalExpense;

    balance.textContent = "₹" + currentBalance;
    income.textContent = "₹" + totalIncome;
    expense.textContent = "₹" + totalExpense;
    savings.textContent = "₹" + currentBalance;

    updateCharts(totalIncome, totalExpense);

}

// ================================
// Render Transactions
// ================================

function renderTransactions(data = transactions) {

    transactionList.innerHTML = "";

    if (data.length === 0) {

        transactionList.innerHTML = `
            <li style="text-align:center;padding:40px;color:gray;">
                No Transactions Found 📄
            </li>
        `;

        return;

    }

    data.forEach((transaction, index) => {

        const li = document.createElement("li");

        li.className = `transaction ${transaction.type}`;

        li.innerHTML = `

            <div>

                <strong>${transaction.title}</strong><br>

                ${transaction.category}<br>

                <small>${transaction.date}</small>

            </div>

            <div>

                ₹${transaction.amount}

                <button onclick="deleteTransaction(${index})">
                    ❌
                </button>

            </div>

        `;

        transactionList.appendChild(li);

    });

}

// ================================
// Delete Transaction
// ================================

function deleteTransaction(index) {

    transactions.splice(index, 1);

    saveData();

    renderTransactions();

    updateSummary();

}

// ================================
// Add Transaction
// ================================

form.addEventListener("submit", function (e) {

    e.preventDefault();

    if (
        title.value.trim() === "" ||
        amount.value === "" ||
        date.value === ""
    ) {

        alert("Please fill all fields.");

        return;

    }

    const transaction = {

        title: title.value,

        amount: Number(amount.value),

        date: date.value,

        type: type.value,

        category: category.value

    };

    transactions.push(transaction);

    saveData();

    renderTransactions();

    updateSummary();

    form.reset();

});

// ================================
// Search
// ================================

search.addEventListener("keyup", function () {

    const keyword = search.value.toLowerCase();

    const filtered = transactions.filter(transaction =>

        transaction.title.toLowerCase().includes(keyword)

    );

    renderTransactions(filtered);

});

// ================================
// Category Filter
// ================================

filterCategory.addEventListener("change", function () {

    if (filterCategory.value === "all") {

        renderTransactions();

        return;

    }

    const filtered = transactions.filter(transaction =>

        transaction.category === filterCategory.value

    );

    renderTransactions(filtered);

});

// ================================
// Sorting
// ================================

sort.addEventListener("change", function () {

    let sorted = [...transactions];

    if (sort.value === "latest") {

        sorted.reverse();

    }

    renderTransactions(sorted);

});

// ================================
// Dark Mode
// ================================

themeToggle.addEventListener("click", function () {

    document.body.classList.toggle("dark");

    localStorage.setItem(

        "theme",

        document.body.classList.contains("dark")

    );

});

if (localStorage.getItem("theme") === "true") {

    document.body.classList.add("dark");

}

// ================================
// Charts
// ================================

function updateCharts(totalIncome, totalExpense) {

    if (pieChart) {

        pieChart.destroy();

    }

    if (barChart) {

        barChart.destroy();

    }

    pieChart = new Chart(

        document.getElementById("pieChart"),

        {

            type: "pie",

            data: {

                labels: [

                    "Income",

                    "Expense"

                ],

                datasets: [

                    {

                        data: [

                            totalIncome,

                            totalExpense

                        ],

                        backgroundColor: [

                            "#10B981",

                            "#EF4444"

                        ]

                    }

                ]

            },

            options: {

                responsive: true,

                plugins: {

                    legend: {

                        position: "bottom"

                    }

                }

            }

        }

    );

    barChart = new Chart(

        document.getElementById("barChart"),

        {

            type: "bar",

            data: {

                labels: [

                    "Income",

                    "Expense"

                ],

                datasets: [

                    {

                        label: "Amount",

                        data: [

                            totalIncome,

                            totalExpense

                        ],

                        backgroundColor: [

                            "#10B981",

                            "#EF4444"

                        ]

                    }

                ]

            },

            options: {

                responsive: true,

                scales: {

                    y: {

                        beginAtZero: true

                    }

                }

            }

        }

    );

}

// ================================
// Initial Load
// ================================

renderTransactions();

updateSummary();