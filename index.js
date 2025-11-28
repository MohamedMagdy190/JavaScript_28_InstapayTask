let balance = 0;
let transactions = [];

let span = document.querySelector('span');
let amountInput = document.querySelector('input');
let table = document.querySelector('table tbody');

let showBalance = () => {
  span.innerHTML = balance;
};

showBalance();

let deposit = () => {
  let amount = +amountInput.value;
  // Add This Transaction to Array Transactions

if (!amountInput.value || amount <= 0) {
  Swal.fire({
    icon: "error",
    title: "Error...",
    text: "Please Enter The Amount",
  });
  return;
}


  let newTransactions = {
    beforeBalance: balance,
    amount: amount,
    type: 'deposit',
    afterBalance: balance + amount,
  };

  transactions.push(newTransactions);
  balance += amount;
  showBalance();
  showTransactions();
  amountInput.value = '';
};

let withdraw = () => {
  let amount = +amountInput.value;

   if (!amountInput.value || amount <= 0) {
  Swal.fire({
    icon: "error",
    title: "Error...",
    text: "Please Enter The Amount",
  });
  return;
}

  if (balance >= amount) {
    let newTransactions = {
      beforeBalance: balance,
      amount: amount,
      type: 'withdraw',
      afterBalance: balance - amount,
    };
    transactions.push(newTransactions);
    showTransactions();
    balance = balance - amount;
    showBalance();
    amountInput.value = '';
  } else {
    alert('بس يا حبيبي انت فقير');
  }
};

let showTransactions = () => {
  table.innerHTML = '';
  transactions.forEach((el, index) => {
    table.innerHTML += `
            <tr>
                <td>${index + 1}</td>
                <td>${el.beforeBalance}</td>
                <td>${el.amount}</td>
                <td>${el.type}</td>
                <td>${el.afterBalance}</td>
            </tr>
        `;
  });
};

showTransactions();