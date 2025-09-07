//new: we are using form init
/**
 * Step1: have Dom content loaded, so everything will be wrapped inside,
 * take the refernce of all of this, so can store that into a variable
 * Step 2: inject local storage
 * Step 3: render this
 * step 4: update total
 * Step 5: add a delete button
 * Step 6: add a eventlistner click listner 
 */

//inject local storage:
document.addEventListener('DOMContentLoaded', () =>{
//starting to take refernce of all
const expenseForm = document.getElementById('expense-form');
const expenseNameInput = document.getElementById('expense-name');
const expenseAmountInput = document.getElementById('expense-amount');
const expenseList = document.getElementById('expense-list');
const totalAmountDisplay = document.getElementById("total-amount");

//forgot to bring back save expenses
let expenses = JSON.parse(localStorage.getItem("expenses")) || [];
// that total amount will be, given back by a method, that method will go into expenses array and will get all the amounts by looping through it
let totalAmount = calculateTotal();

//render expenses
renderExpenses();

expenseForm.addEventListener('submit', (e)=>
{
    e.preventDefault();
    const name = expenseNameInput.value.trim();
    const amount = parseFloat(expenseAmountInput.value.trim()); //this will be in string so have to change it 
    
    if(name !=="" && !isNaN(amount) && amount > 0)
    {
        const newExpense = {
            id: Date.now(),
            name: name,
            amount: amount,
        }
        expenses.push(newExpense)
        saveExpensesToLocal()
        renderExpenses()
        updateTotal()

        //clear input
        expenseNameInput.value = '';
        expenseAmountInput.value = '';

        // Add success feedback
        expenseForm.classList.add('success-flash');
        setTimeout(() => {
            expenseForm.classList.remove('success-flash');
        }, 600);
    }

})
function renderExpenses(){
    expenseList.innerHTML = '';
    
    if (expenses.length === 0) {
        expenseList.innerHTML = `
            <div class="empty-state">
                <div class="empty-state-icon">📝</div>
                <p>No expenses yet. Add your first expense above!</p>
            </div>
        `;
        return;
    }
    
    expenses.forEach((expense)=>{
        const li = document.createElement('li');
        li.innerHTML = `
        <div class="expense-details">
            <div class="expense-name">${expense.name}</div>
            <div class="expense-amount">$${expense.amount.toFixed(2)}</div>
        </div>
        <button class="delete-btn" data-id="${expense.id}">🗑️ Delete</button>
        `;
        li.className = 'expense-item';
        //adding expense list cause it was hanging
        expenseList.appendChild(li)
})
}
function calculateTotal(){

    //Demo Array reduce
//     const array = [1, 2, 3, 4];

// // 0 + 1 + 2 + 3 + 4
// const initialValue = 0;
// const sumWithInitial = array.reduce(
//   (accumulator, currentValue) => accumulator + currentValue,
//   initialValue,
// );

    return expenses.reduce((sum, expense) => sum+ expense.amount, 0)
}

function saveExpensesToLocal(){
    //used to localstorage API
localStorage.setItem('expenses',JSON.stringify(expenses));

}
 function updateTotal()
 {
    totalAmount = calculateTotal()
    //as soon as i have added an item to my array, so my array is updated, calling updateTotal() , total amount will be changed, so now just gotta display it

    totalAmountDisplay.textContent = totalAmount.toFixed(2);
 }

 //adding the delete button
 expenseList.addEventListener('click', (e) =>{
    if(e.target.tagName == 'BUTTON')
    {
        const expenseId = parseInt(e.target.getAttribute('data-id')) //convert it to number

        //looping through the arary to filter out items
        expenses = expenses.filter(expense => expense.id !== expenseId);
        saveExpensesToLocal();
        renderExpenses();
        updateTotal();
    }
 });
});