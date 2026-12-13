const form = document.querySelector("form");

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const input = document.getElementById("expense");
  const expenseName = input.value;

  const categoryField = document.getElementById("category");
  const category = categoryField.value;

  const amountField = document.getElementById("amount");
  const amount = amountField.value;

  const newExpense = new Expense(expenseName, category, amount);
  newExpense.createExpense()
  console.log(newExpense);
});

class Expense {
  constructor(name, category, amount) {
    this.name = name;
    this.category = category;
    this.amount = amount;
    this.icons = {
      food: "./img/food.svg",
      transport: "./img/transport.svg",
      accommodation: "./img/accommodation.svg",
      services: "./img/services.svg",
      others: "./img/others.svg",
    };
  }

  createExpense() {
    const li = document.createElement("li");
    li.classList = "expense";

    const icon = document.createElement("img");
    icon.src = `${this.icons[this.category]}`;

    const expenseInfo = document.createElement("div");
    expenseInfo.classList = "expense-info";

    const title = document.createElement("strong");
    title.textContent = this.name;

    const subtitle = document.createElement("span");
    subtitle.textContent = this.category;

    expenseInfo.appendChild(title, subtitle);

    const expenseAmount = document.createElement("span");
    expenseAmount.classList = "expense-amount";
    
    const currency = document.createElement('small');
    currency.textContent = 'R$';
    
    const amount = document.createTextNode(this.amount)
    expenseAmount.appendChild(currency);
    expenseAmount.appendChild(amount);
    

    const remove =  document.createElement('img');
    remove.src = './img/remove.svg'
    remove.classList = 'remove-icon'

    
    li.append( icon, expenseInfo, expenseAmount, remove)

    const ul = document.querySelector('ul')
    ul.append(li);

    return li
  }
}
