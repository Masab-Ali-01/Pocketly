const addBudgetButton = document.querySelector(".addBudgetButton");
const budgetWindow = document.getElementById("budgetWindow");
const closeBudgetWindow = document.getElementById("closeBudgetWindow");
const budgetForm = document.getElementById("budgetForm");

if (addBudgetButton && budgetWindow) {
    addBudgetButton.addEventListener("click", function () {
        budgetWindow.style.display = "flex";
    });
}

if (closeBudgetWindow && budgetWindow) {
    closeBudgetWindow.addEventListener("click", function () {
        budgetWindow.style.display = "none";
    });
}

if (budgetWindow) {
    budgetWindow.addEventListener("click", function (event) {
        if (event.target === budgetWindow) {
            budgetWindow.style.display = "none";
        }
    });
}

// add budget
if (budgetForm) {
    budgetForm.addEventListener("submit", function (event) {

        event.preventDefault();

        let budgetType = document.getElementById("budgetType").value;
        let budgetAmount = Number(document.getElementById("budgetAmount").value);

        let budgets = localStorage.getItem("budgets");
        if (budgets == null) {
            localStorage.setItem("budgets", JSON.stringify([
                { type: "Food", amount: 0 },
                { type: "Travel", amount: 0 },
                { type: "Clothing", amount: 0 },
                { type: "Grocery", amount: 0 },
                { type: "Bills", amount: 0 },
                { type: "Other", amount: 0 },
            ]));
            budgets = JSON.parse(localStorage.getItem("budgets"));
        }
        else {
            budgets = JSON.parse(budgets);
        }
        budgets.forEach(element => {
            let type = element.type;
            if (budgetType == type) {
                element.amount = budgetAmount;
                totalBudget += element.amount;
            }
        });
        localStorage.setItem("budgets", JSON.stringify(budgets));
        budgetForm.reset();
        budgetWindow.style.display = "none";

        window.location.reload();

    });
}

let totalExpense = 0;

// get total expense of current month
function getCategoryExpense() {

    // reset total expense whenever function is called
    totalExpense = 0;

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

                    totalExpense += Number(expense.amount);

                }
            }
        }
    });

    return categoryExpense;
}

getCategoryExpense();


//Get total budget
function getTotalBudget(){
    let budgets = localStorage.getItem("budgets");
    let totalBudget =0;
    if(budgets == null){
        return totalBudget;
    }
    else{
        budgets = JSON.parse(budgets);
    }
    for (let i = 0; i < budgets.length; i++) {
        totalBudget += budgets[i].amount;
    }
    return totalBudget;
}

let totalBudget = getTotalBudget();
//fill the overall progress bar
let overallProgressBarContainer = document.querySelector(".overall-progress-track");
let progressFill = (totalExpense/totalBudget)*100;
if(totalExpense<totalBudget){
    overallProgressBarContainer.innerHTML = `<div class="overall-progress-fill" style="width:${progressFill}%; background-color: #16a36a"></div>`;
}
else{
    overallProgressBarContainer.innerHTML = `<div class="overall-progress-fill" style="width:100%; background-color: #d92020"></div>`;
}

function displayCategoryExpense() {
    let categoryExpense = getCategoryExpense();
    let budgetData = getBudgetData();
    let budgetGrid = document.querySelector(".budget-grid");
    let budgetFill = [
        { percentage: 0 , color:" "},
        { percentage: 0 , color:" "},
        { percentage: 0, color:" " },
        { percentage: 0, color:" " },
        { percentage: 0, color:" " },
        { percentage: 0, color:" " },
    ]
    for (let i = 0; i < budgetData.length; i++) {
        if (categoryExpense[i].totalExpense <= budgetData[i].amount) {
            let percentage = (categoryExpense[i].totalExpense/budgetData[i].amount)*100;
            let fill = Object.keys(budgetFill[i])[0];
            budgetFill[i][fill] = percentage;
            let color = Object.keys(budgetFill[i])[1];
            budgetFill[i][color] = "#16a36a";
        }
        else if(categoryExpense[i].totalExpense > budgetData[i].amount){
            let key = Object.keys(budgetFill[i])[0];
            budgetFill[i][key] = 100;
            let color = Object.keys(budgetFill[i])[1];
            budgetFill[i][color] = "#d92020";
        }
    }
    budgetGrid.innerHTML = `
    <div class="budget-card">
            
                    <div class="budget-card-header">
                        <div class="budget-category-info">
                            <i class="fa-solid fa-utensils category-icon"></i>
                            <h3>Food</h3>
                        </div>
                    </div>
            
                    <div class="category-progress-track">
                        <div class="category-progress-fill food-progress" style="width:${budgetFill[0].percentage}%;background-color:${budgetFill[0].color}"></div>
                    </div>
            
                    <div class="budget-details">
                        <div class="budget-item">
                            <span>Total Allocated</span>
                            <strong>Rs. ${budgetData[0].amount}</strong>
                        </div>
            
                        <div class="budget-item">
                            <span>Total Spent</span>
                            <strong>Rs. ${categoryExpense[0].totalExpense}</strong>
                        </div>
                    </div>
            
                </div>
            
            
                <div class="budget-card">
            
                    <div class="budget-card-header">
                        <div class="budget-category-info">
                            <i class="fa-solid fa-bus category-icon"></i>
                            <h3>Travel</h3>
                        </div>
                    </div>
            
                    <div class="category-progress-track">
                        <div class="category-progress-fill travel-progress" style="width:${budgetFill[1].percentage}%;background-color:${budgetFill[1].color}"></div>
                    </div>
            
                    <div class="budget-details">
                        <div class="budget-item">
                            <span>Total Allocated</span>
                            <strong>Rs. ${budgetData[1].amount}</strong>
                        </div>
            
                        <div class="budget-item">
                            <span>Total Spent</span>
                            <strong>Rs. ${categoryExpense[1].totalExpense}</strong>
                        </div>
                    </div>
            
                </div>
            
            
                <div class="budget-card">
            
                    <div class="budget-card-header">
                        <div class="budget-category-info">
                            <i class="fa-solid fa-shirt category-icon"></i>
                            <h3>Clothing</h3>
                        </div>
                    </div>
            
                    <div class="category-progress-track">
                        <div class="category-progress-fill clothing-progress" style="width:${budgetFill[2].percentage}%;background-color:${budgetFill[2].color}"></div>
                    </div>
            
                    <div class="budget-details">
                        <div class="budget-item">
                            <span>Total Allocated</span>
                            <strong>Rs. ${budgetData[2].amount}</strong>
                        </div>
            
                        <div class="budget-item">
                            <span>Total Spent</span>
                            <strong>Rs. ${categoryExpense[2].totalExpense}</strong>
                        </div>
                    </div>
            
                </div>
            
            
                <div class="budget-card">
            
                    <div class="budget-card-header">
                        <div class="budget-category-info">
                            <i class="fa-solid fa-cart-shopping category-icon"></i>
                            <h3>Grocery</h3>
                        </div>
                    </div>
            
                    <div class="category-progress-track">
                        <div class="category-progress-fill grocery-progress" style="width:${budgetFill[3].percentage}%;background-color:${budgetFill[3].color}"></div>
                    </div>
            
                    <div class="budget-details">
                        <div class="budget-item">
                            <span>Total Allocated</span>
                            <strong>Rs. ${budgetData[3].amount}</strong>
                        </div>
            
                        <div class="budget-item">
                            <span>Total Spent</span>
                            <strong>Rs. ${categoryExpense[3].totalExpense}</strong>
                        </div>
                    </div>
            
                </div>
            
            
                <div class="budget-card">
            
                    <div class="budget-card-header">
                        <div class="budget-category-info">
                            <i class="fa-solid fa-file-invoice-dollar category-icon"></i>
                            <h3>Bills</h3>
                        </div>
                    </div>
            
                    <div class="category-progress-track">
                        <div class="category-progress-fill bills-progress" style="width:${budgetFill[4].percentage}%;background-color:${budgetFill[4].color}"></div>
                    </div>
            
                    <div class="budget-details">
                        <div class="budget-item">
                            <span>Total Allocated</span>
                            <strong>Rs. ${budgetData[4].amount}</strong>
                        </div>
            
                        <div class="budget-item">
                            <span>Total Spent</span>
                            <strong>Rs. ${categoryExpense[4].totalExpense}</strong>
                        </div>
                    </div>
            
                </div>
            
            
                <div class="budget-card">
            
                    <div class="budget-card-header">
                        <div class="budget-category-info">
                            <i class="fa-solid fa-ellipsis category-icon"></i>
                            <h3>Other</h3>
                        </div>
                    </div>
            
                    <div class="category-progress-track">
                        <div class="category-progress-fill other-progress" style="width:${budgetFill[5].percentage}%;background-color:${budgetFill[5].color}"></div>
                    </div>
            
                    <div class="budget-details">
                        <div class="budget-item">
                            <span>Total Allocated</span>
                            <strong>Rs. ${budgetData[5].amount}</strong>
                        </div>
            
                        <div class="budget-item">
                            <span>Total Spent</span>
                            <strong>${categoryExpense[5].totalExpense}</strong>
                        </div>
                    </div>
            
                </div>
    `
}

displayCategoryExpense();


// get budget data
function getBudgetData() {

    let budgets = localStorage.getItem("budgets");

    if (budgets == null) {

        budgets = [
            { type: "Food", amount: 0 },
            { type: "Travel", amount: 0 },
            { type: "Clothing", amount: 0 },
            { type: "Grocery", amount: 0 },
            { type: "Bills", amount: 0 },
            { type: "Other", amount: 0 }
        ];

        localStorage.setItem("budgets", JSON.stringify(budgets));

        return budgets;
    }

    return JSON.parse(budgets);
}
