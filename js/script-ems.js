// CREATE AN ARRAY OF EMPLOYEES
let employees = [
    ["id", "ZAK", 1234, "zak@company.com", "Sales"],
    ["id", "JESSICA", 1234, "jessica@company.com", "Sales"],
    ["id", "MARK", 5678, "mark@company.com", "Marketing"],
    ["id", "FRED", 9012, "fred@company.com", "IT"],
    ["id", "SALLY", 3456, "sally@company.com", "HR"]
];
    

// CHECK TO SEE IF STORAGE OBJECT EXISTS WHEN THE PAGE LOADS
window.addEventListener("load", () => {
    if (storageAvailable("localStorage")) {
        if(!localStorage.getItem('key') === null) {
        employees = JSON.parse(localStorage.getItem('key'));
}
// IF DOES, RETURN STORAGE OBJECT INTO ARRAY INSTEAD OF POPULATED ARRAY
//else {
    //localStorage.setItem('key', JSON.stringify(employees));
}});


// GET DOM ELEMENTS
let tbody = document.querySelector('tbody');
let empCount = document.getElementById('empCount');
let form = document.getElementById('addForm');
let textbox = document.getElementById('id');
let empTable = document.getElementById('empTable');

let count = 0;
let output = document.getElementById("empCount");

// ADD EMPLOYEE
function addEmployee(employees) {
let submit = document.getElementsByClassName("btn btn-dark")[0];
submit.addEventListener("click", () => {
 
    // PREVENT FORM SUBMISSION
document.querySelector('form').addEventListener('submit', (e) => {
    e.preventDefault();

    // GET THE VALUES FROM THE TEXT BOXES
let cellId = document.getElementById('id').value;
let cellName = document.getElementById('name').value;
let cellExtension = document.getElementById('extension').value;
let cellEmail = document.getElementById('email').value;
let cellDepartment = document.getElementById('department').value;

// ADD THE NEW EMPLOYEE TO A NEW ARRAY OBJECT
let newEmployee = [cellId, cellName, cellExtension, cellEmail, cellDepartment];

    // PUSH THE NEW ARRAY TO THE *EXISTING* EMPLOYEES ARRAY
employees.push(newEmployee);
count ++;
output.textContent = count;
localStorage.setItem('key', JSON.stringify(employees));

// BUILD THE GRID
buildGrid();

// RESET THE FORM
form.reset();

// SET FOCUS BACK TO THE ID TEXT BOX
textbox.focus();
})})};

// DELETE EMPLOYEE
function deleteEmployee(employees) {
let btnDel = document.getElementsByClassName('btnDel')[0];
btnDel.addEventListener('click', (e) => {
 
    // CONFIRM THE DELETE
if (confirm('Are you sure you want to delete this employee?')) {
 
    // GET THE SELECTED ROWINDEX FOR THE TR (PARENTNODE.PARENTNODE)
    let rowIndex = e.target.parentNode.parentNode.rowIndex;
 
    // REMOVE EMPLOYEE FROM ARRAY
    employees.splice(rowIndex - 1, 1);
    count --;
    output.textContent = count;
    localStorage.setItem('key', JSON.stringify(employees));

    // BUILD THE GRID
buildGrid();

}})};

// BUILD THE EMPLOYEES GRID
function buildGrid() {

// REMOVE THE EXISTING SET OF ROWS BY REMOVING THE ENTIRE TBODY SECTION
empTable.removeChild(tbody);

// REBUILD THE TBODY FROM SCRATCH
let tbody = document.querySelector('tbody');
 
// LOOP THROUGH THE ARRAY OF EMPLOYEES
for (row of empTable) {
    let employeeRow = document.createElement('tr');    

    // REBUILDING THE ROW STRUCTURE
    for (cell of row) {
        let employeeCell = document.createElement('td');
        employeeCell.textContent = cell;
        employeeRow.appendChild(employeeCell);
        let btnDel = document.createElement('td');
        btnDel.innerHTML = '<button class="btnDel">X</button>';
        employeeRow.appendChild(btnDel);

        // BIND THE TBODY TO THE EMPLOYEE TABLE
        empTable.innerHTML = tbody.appendChild(employeeRow);

    // UPDATE EMPLOYEE COUNT
count ++;
output.textContent = count;
}
 
// STORE THE ARRAY IN STORAGE
localStorage.setItem('key', JSON.stringify(employees));
};

}


