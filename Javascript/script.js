/* dummy expense data */

// add dummy data if no expenses exist
function addDummyExpenses() {

    let expenses = localStorage.getItem("expenses");

    if (expenses == null) {

        let dummyExpenses = [];

        let categories = [
            "Food",
            "Travel",
            "Clothing",
            "Grocery",
            "Bills",
            "Other"
        ];

        for (let i = 0; i < 15; i++) {

            let currentDate = new Date();

            currentDate.setDate(currentDate.getDate() - i);

            let formattedDate = currentDate.toLocaleDateString("en-GB");

            let randomCategory = Math.floor(Math.random() * categories.length);

            let randomAmount = Math.floor(Math.random() * 2000) + 100;

            dummyExpenses.push({
                type: categories[randomCategory],
                amount: randomAmount,
                date: formattedDate
            });

        }

        localStorage.setItem("expenses", JSON.stringify(dummyExpenses));

    }

}

addDummyExpenses();

//add dummy budget
let budgets = localStorage.getItem("budgets");

    if (budgets == null) {

        budgets = [
            { type: "Food", amount: 5000 },
            { type: "Travel", amount: 5000 },
            { type: "Clothing", amount: 5000 },
            { type: "Grocery", amount: 5000 },
            { type: "Bills", amount: 5000 },
            { type: "Other", amount: 5000 }
        ];

        localStorage.setItem("budgets", JSON.stringify(budgets));
    }


/* add expense window */

const addExpenseButton = document.querySelector(".addExpenseButton");
const expenseWindow = document.getElementById("expenseWindow");
const closeExpenseWindow = document.getElementById("closeExpenseWindow");
const expenseForm = document.getElementById("expenseForm");

// open expense window
if (addExpenseButton && expenseWindow) {
    addExpenseButton.addEventListener("click", function () {
        expenseWindow.classList.add("active");
    });
}

// close expense window
if (closeExpenseWindow && expenseWindow) {
    closeExpenseWindow.addEventListener("click", function () {
        expenseWindow.classList.remove("active");
    });
}

// close window when clicking outside
if (expenseWindow) {
    expenseWindow.addEventListener("click", function (event) {
        if (event.target === expenseWindow) {
            expenseWindow.classList.remove("active");
        }
    });
}

// close window with Escape key
document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && expenseWindow) {
        expenseWindow.classList.remove("active");
    }
});


/* save expense in local storage */

if (expenseForm && expenseWindow) {

    expenseForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const expenseType = document.getElementById("expenseType").value;
        const expenseAmount = Number(document.getElementById("expenseAmount").value);

        if (!expenseType || !Number.isFinite(expenseAmount) || expenseAmount <= 0) {
            alert("Invalid entry");
            return;
        }

        const currentDate = new Date();
        const formattedDate = currentDate.toLocaleDateString("en-GB");

        const expense = {
            type: expenseType,
            amount: expenseAmount,
            date: formattedDate
        };

        let expenses = localStorage.getItem("expenses");

        if (expenses == null) {
            expenses = [];
        }
        else {
            expenses = JSON.parse(expenses);
        }

        expenses.push(expense);

        localStorage.setItem("expenses", JSON.stringify(expenses));

        expenseForm.reset();
        expenseWindow.classList.remove("active");

        window.location.reload();

    });

}


/* daily expense */

function getDailyExpense() {

    let expenses = localStorage.getItem("expenses");

    if (expenses == null) {
        return [];
    }

    expenses = JSON.parse(expenses);

    let dailyExpenseData = {};
    let dailyExpense = [];

    expenses.forEach(function (expense) {

        let date = expense.date;
        let amount = expense.amount;

        if (dailyExpenseData[date] == undefined) {
            dailyExpenseData[date] = amount;
        }
        else {
            dailyExpenseData[date] += amount;
        }

    });

    for (let date in dailyExpenseData) {

        dailyExpense.push({
            date: date,
            totalExpense: dailyExpenseData[date]
        });

    }
    dailyExpense.reverse();

    return dailyExpense;
}


/* category expense */
/* category expense */

function getCategoryExpense() {

    let expenses = localStorage.getItem("expenses");

    let categoryExpense = [
        { category: "Food", totalExpense: 0 },
        { category: "Travel", totalExpense: 0 },
        { category: "Clothing", totalExpense: 0 },
        { category: "Grocery", totalExpense: 0 },
        { category: "Bills", totalExpense: 0 },
        { category: "Other", totalExpense: 0 }
    ];

    if (expenses == null) {
        return categoryExpense;
    }

    expenses = JSON.parse(expenses);

    let currentDate = new Date();

    let currentMonth = currentDate.getMonth();
    let currentYear = currentDate.getFullYear();

    expenses.forEach(function (expense) {

        let dateParts = expense.date.split("/");

        let expenseMonth = Number(dateParts[1]) - 1;
        let expenseYear = Number(dateParts[2]);

        if (expenseMonth == currentMonth && expenseYear == currentYear) {

            for (let i = 0; i < categoryExpense.length; i++) {

                if (expense.type == categoryExpense[i].category) {

                    categoryExpense[i].totalExpense += Number(expense.amount);

                }
            }
        }
    });

    return categoryExpense;
}


/* daily expense chart */

function createDailyExpenseChart() {

    const ctx = document.getElementById("monthlyExpensesChart");

    if (!ctx) {
        return;
    }

    let dailyExpenses = getDailyExpense();

    let dates = [];
    let amounts = [];

    dailyExpenses.forEach(function (expense) {
        dates.push(expense.date);
        amounts.push(expense.totalExpense);
    });

    new Chart(ctx, {

        type: "bar",

        data: {
            labels: dates,

            datasets: [{
                label: "Daily Expenses",
                data: amounts,

                backgroundColor: "rgba(22, 163, 106, 0.75)",
                borderColor: "#16a36a",
                borderWidth: 1,
                borderRadius: 6,
                barThickness: 25
            }]
        },

        options: {
            responsive: true,
            maintainAspectRatio: false,

            plugins: {
                legend: {
                    display: false
                }
            },

            scales: {
                y: {
                    beginAtZero: true,

                    ticks: {
                        callback: function (value) {
                            return "Rs. " + value;
                        }
                    }
                }
            }

        }

    });

}

/* category expense chart */

function createCategoryExpenseChart() {

    const ctx = document.getElementById("expenseCategoriesChart");

    if (!ctx) {
        return;
    }

    let categoryExpenses = getCategoryExpense();

    let categories = [];
    let amounts = [];

    categoryExpenses.forEach(function (expense) {
        categories.push(expense.category);
        amounts.push(expense.totalExpense);
    });

    new Chart(ctx, {

        type: "pie",

        data: {
            labels: categories,

            datasets: [{
                data: amounts,

                backgroundColor: [
                    "#16a36a",
                    "#3b82f6",
                    "#f59e0b",
                    "#ef4444",
                    "#8b5cf6",
                    "#64748b"
                ],

                borderWidth: 2,
                borderColor: "#ffffff"
            }]
        },

        options: {
            responsive: true,
            maintainAspectRatio: false,

            plugins: {
                legend: {
                    display: false
                }
            }

        }

    });

}



// create dashboard charts
createDailyExpenseChart();
createCategoryExpenseChart();


//update the amont displayed
function displayCategoryExpense() {

  let categoryExpenseDisplay = document.querySelectorAll(".categoryTotalExpense");
  let categoryExpenseAmount = getCategoryExpense();

  categoryExpenseDisplay.forEach(function (element) {

      let categoryName = element.classList[2];
      let total = 0;

      categoryExpenseAmount.forEach(function (expense) {

          if (expense.category.toLowerCase() === categoryName) {
              total = expense.totalExpense;
          }

      });

      element.textContent = "Rs. " + total.toLocaleString("en-PK");

  });

}

displayCategoryExpense();

//Display recent transactions

function getRecentTransactions(){
    let expenses = localStorage.getItem("expenses");

    if (expenses == null) {
        return [];
    }

    let recentTransactions = [];

    expenses = JSON.parse(expenses);
    let length = expenses.length;
    for (let i = length-1; i >=0; i--) {
        const element = expenses[i];
        if(recentTransactions.length<5){
            recentTransactions.push(element);
        }
        else{
            break;
        }
    }
    return recentTransactions;
}

//display the recent transaction data
function displayRecentTransactions(){
    let recentTransactionSection = document.querySelector(".recent-transactions");
    let recentTransactions = getRecentTransactions();

    recentTransactions.forEach(transaction=>{
        recentTransactionSection.innerHTML += `<div class="transaction-record">
        <div class="transaction-information">
            <h3>${transaction.type}</h3>
            <p>${transaction.date}</p>
        </div>
        <strong class="transaction-amount">- Rs. ${transaction.amount}</strong>
    </div>`
    })
}

displayRecentTransactions();

/* budget overview */

// get budget data
function getDashboardBudgetData() {

    let budgets = localStorage.getItem("budgets");

    if (budgets == null) {
        return [];
    }

    return JSON.parse(budgets);

}



// display budget overview
function displayBudgetOverview() {

    let budgetOverview = document.querySelector(".budget-overview-list");

    if (budgetOverview == null) {
        return;
    }

    let categoryExpense = getCategoryExpense();
    let budgetData = getDashboardBudgetData();

    if (budgetData == null || budgetData.length < 6) {
        return;
    }

    let budgetFill = [
        { percentage: 0, color: "#16a36a" },
        { percentage: 0, color: "#16a36a" },
        { percentage: 0, color: "#16a36a" },
        { percentage: 0, color: "#16a36a" },
        { percentage: 0, color: "#16a36a" },
        { percentage: 0, color: "#16a36a" }
    ];

    for (let i = 0; i < budgetData.length; i++) {

        let spent = categoryExpense[i].totalExpense;
        let budget = Number(budgetData[i].amount);

        if (budget > 0) {

            let percentage = (spent / budget) * 100;

            if (percentage > 100) {
                percentage = 100;
            }

            budgetFill[i].percentage = percentage;
        }

        if (spent > budget) {
            budgetFill[i].color = "#d92020";
        }
    }

    let budgetHTML = "";

    for (let i = 0; i < 6; i++) {

        budgetHTML += `
            <div class="budget-progress-item">

                <div class="budget-progress-details">
                    <span>${budgetData[i].type}</span>
                </div>

                <div class="budget-progress-track">
                    <div class="budget-progress-fill"
                        style="width: ${budgetFill[i].percentage}%; background-color: ${budgetFill[i].color}">
                    </div>
                </div>

            </div>
        `;
    }

    budgetOverview.innerHTML = budgetHTML;
}
displayBudgetOverview();