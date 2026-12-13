const form = document.querySelector('form')

form.addEventListener('submit', (event) => {
    event.preventDefault()
   
    const input = document.getElementById('expense');
    const expenseName = input.value;

    const categoryField = document.getElementById('category');
    const category = categoryField.value;

    const amountField = document.getElementById('amount')  
    const amount =  amountField.value
    
    const newExpense = new Expense(expenseName, category, amount)
    console.log(newExpense);
    
    
    
})

class Expense{
    constructor(name, category, amount){
        this.name = name;
        this.category = category;
        this.amount = amount;
    }
}