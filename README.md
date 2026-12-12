# Pocketly – Personal Expense Tracker

Pocketly is a simple, responsive, web-based personal expense tracker designed to help users manage their monthly income, track daily expenses, monitor budgets, and understand their spending habits.

The application provides an interactive dashboard that displays income, total expenses, remaining savings, recent transactions, and visual spending statistics.

## Features

- **Income Management:** Set your monthly salary to keep track of available income.
- **Expense Tracking:** Add daily transactions with a title, amount, category, and date.
- **Dashboard Overview:** View total income, total expenses, and remaining savings at a glance.
- **Expense Categories:** Organize spending into Food, Grocery, Outing, Bills, and Other.
- **Budget Management:** Set spending limits for individual expense categories.
- **Recent Transactions:** View your latest transactions and delete entries when needed.
- **Spending Analytics:** Visualize expense distribution and savings through interactive charts.
- **Monthly Spending Analysis:** Analyze spending patterns using monthly charts.
- **Data Persistence:** Automatically save transactions and settings using browser localStorage.
- **Responsive Design:** Access the application on desktop, tablet, and mobile devices.

## Technologies Used

| Technology | Purpose |
|---|---|
| HTML5 | Structuring the application |
| CSS3 | Styling, layouts, and responsive design |
| JavaScript | Application logic, calculations, and interactivity |
| Chart.js | Creating interactive expense and budget charts |
| localStorage | Storing transactions and user settings in the browser |
| Git & GitHub | Version control and project hosting |
| GitHub Pages | Deploying the application |

## Dashboard

The Pocketly dashboard provides a centralized view of personal finances, including:

- Monthly income
- Total expenses
- Remaining savings
- Recent transactions
- Expense category breakdown
- Monthly spending statistics
- Category-wise budget utilization

## Getting Started

Follow these steps to run Pocketly locally.

### 1. Clone the Repository

```bash
git clone https://github.com/Masab-Ali-01/Pocketly.git
```

### 2. Navigate to the Project Directory

```bash
cd Pocketly
```

### 3. Run the Application

Open the `index.html` file in your browser.

Alternatively, use the **Live Server** extension in Visual Studio Code for a local development environment.

## Data Storage

Pocketly uses the browser's `localStorage` API to save application data.

- Transactions and settings are stored locally in the browser.
- Data remains available after refreshing or reopening the application.
- JSON serialization is used to save and retrieve structured data.
- No backend server or database is required.

**Note:** Data is stored in the browser on the device being used. Clearing browser storage or site data may remove saved information.

##  Charts and Visualization

Pocketly uses Chart.js to present financial information visually.

- **Doughnut Chart:** Displays expense distribution across categories, including savings.
- **Bar/Line Chart:** Presents monthly spending statistics.

Charts update when transactions are added or deleted, helping users understand their spending patterns.

## Project Objectives

The main objectives of Pocketly are:

- Apply fundamental web development concepts using HTML, CSS, and JavaScript.
- Develop a practical solution to everyday expense-tracking problems.
- Understand JavaScript functions, arrays, loops, and calculations.
- Implement browser-based data storage using localStorage.
- Learn how to integrate Chart.js for data visualization.
- Build a responsive and user-friendly web application.

## Technical Considerations

The project addresses several important implementation challenges:

- **Data Management:** Converting JavaScript objects into JSON strings for localStorage and retrieving them when the application loads.
- **Financial Calculations:** Calculating total expenses, category-wise spending, and remaining savings accurately.
- **Chart Updates:** Updating or destroying existing chart instances to prevent duplicate charts.
- **Input Validation:** Handling empty, negative, and invalid input values.
- **Responsive Layout:** Maintaining a usable interface across different screen sizes.

## Deployment
-The project in deployed on github pages.

## References

- [Chart.js Documentation](https://www.chartjs.org/docs/latest/)
- [MDN Web Docs – Web Storage API](https://developer.mozilla.org/en-US/docs/Web/API/Web_Storage_API)

---

**Pocketly – Track Your Expenses. Manage Your Budget. Understand Your Spending.**
