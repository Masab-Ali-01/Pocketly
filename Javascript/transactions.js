let transactionTable = document.querySelector(".transaction-table-body");
let transactions = localStorage.getItem("expenses");

if(transactions == null){
    transactionTable.innerHTML = `
    <tr class="transaction-row">
        <td class="transaction-type">No record Found</td>
    </tr>
    `
}
else{
    transactions = JSON.parse(transactions);
}

for (let i = (transactions.length -1); i >=0 ; i--) {
    const transaction = transactions[i];
    transactionTable.innerHTML += `
    <tr class="transaction-row">
        <td class="transaction-type">${transaction.type}</td>
        <td class="transaction-date">${transaction.date}</td>
        <td class="transaction-amount">Rs. ${transaction.amount}</td>
    </tr>
    `
    
}