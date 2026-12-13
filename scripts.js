const form = document.querySelector("form");

const amount = document.getElementById("amount");

amount.oninput = () => {
  let value = amount.value.replace(/\D/g, "");

  value = Number(value) / 100;

  amount.value = formatCurrencyBRL(value);
};

function formatCurrencyBRL(value) {
  value = value.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });

  return value;
}

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const expenseName = document.getElementById("expense").value.trim();
  const category = document.getElementById("category").value;
  const amountValue = document.getElementById("amount").value;

  const amount = Number(amountValue.replace(/\D/g, "")) / 100;

  const newExpense = new Expense(expenseName, category, amount);
  newExpense.createExpense();

  Expense.expensesCounter();
  Expense.getTotalExpensesValue();

  form.reset();
});

class Expense {
  static expenses = [];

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

    Expense.expenses.push(this);
  }

  createExpense() {
    const li = document.createElement("li");
    li.classList = "expense";
    li.id = `expense-${crypto.randomUUID()}`;

    const icon = document.createElement("img");
    icon.src = `${this.icons[this.category]}`;

    const expenseInfo = document.createElement("div");
    expenseInfo.classList = "expense-info";

    const title = document.createElement("strong");
    title.textContent = this.name;

    const subtitle = document.createElement("span");
    subtitle.textContent = this.category;

    expenseInfo.append(title, subtitle);

    const expenseAmount = document.createElement("span");
    expenseAmount.classList = "expense-amount";

    const amount = document.createTextNode(formatCurrencyBRL(this.amount));

    expenseAmount.appendChild(amount);

    const remove = document.createElement("img");
    remove.src = "./img/remove.svg";
    remove.classList = "remove-icon";

    remove.addEventListener("click", () => {
      li.remove();
      Expense.expenses = Expense.expenses.filter((expense) => {
        return expense !== this;
      });

      Expense.expensesCounter();
      Expense.getTotalExpensesValue();
    });

    li.append(icon, expenseInfo, expenseAmount, remove);

    const ul = document.querySelector("ul");
    ul.append(li);

    return li;
  }

  static expensesCounter() {
    const counter = document.getElementById("expenses-counter");

    counter.textContent = `${Expense.expenses.length} despesas`;
  }

  static getTotalExpensesValue() {
    const totalExpenses = document.querySelector(".total-expenses");

    const total = this.expenses.reduce((counter, expense) => {
      return (counter += expense.amount);
    }, 0);

    totalExpenses.textContent = "";

    const amount = document.createTextNode(formatCurrencyBRL(total));

    return totalExpenses.append(amount);
  }
}
