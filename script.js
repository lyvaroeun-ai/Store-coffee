// 1. Create Array
let coffees = [
    {
        id: "C01",
        name: "Espresso",
        category: "Hot Coffee",
        size: "Small",
        price: 2,
        qty: 10
    },

    {
        id: "C02",
        name: "Latte",
        category: "Cold Coffee",
        size: "Medium",
        price: 3,
        qty: 15
    },

    {
        id: "C03",
        name: "Cappuccino",
        category: "Hot Coffee",
        size: "Large",
        price: 3.5,
        qty: 20
    }
];


// 2. Get HTML Elements
let coffeeId = document.getElementById("coffeeId");
let coffeeName = document.getElementById("coffeeName");
let coffeeCategory = document.getElementById("coffeeCategory");
let coffeeSize = document.getElementById("coffeeSize");
let coffeePrice = document.getElementById("coffeePrice");
let coffeeQty = document.getElementById("coffeeQty");
let totalPrice = document.getElementById("totalPrice");

let btnAdd = document.getElementById("btnAdd");
let btnClear = document.getElementById("btnClear");

let tbCoffee = document.getElementById("tbCoffee");


// 3. Edit Index
let editIndex = -1;


// 4. Calculate Total Price
function calculateTotal() {

    let price = Number(coffeePrice.value);
    let qty = Number(coffeeQty.value);

    let total = price * qty;

    totalPrice.value = total.toFixed(2);
}


// Calculate when Price or Quantity changes
coffeePrice.addEventListener("input", calculateTotal);
coffeeQty.addEventListener("input", calculateTotal);


// 5. Display Coffee
function displayCoffees() {

    tbCoffee.innerHTML = "";

    coffees.forEach((coffee, index) => {

        let total = coffee.price * coffee.qty;

        tbCoffee.innerHTML += `
            <tr>
                <td>${coffee.id}</td>
                <td>${coffee.name}</td>
                <td>${coffee.category}</td>
                <td>${coffee.size}</td>
                <td>$${coffee.price.toFixed(2)}</td>
                <td>${coffee.qty}</td>
                <td>$${total.toFixed(2)}</td>

                <td>
                    <button class="btn btn-warning btn-sm"
                        onclick="editCoffee(${index})">
                        Edit
                    </button>

                    <button class="btn btn-danger btn-sm"
                        onclick="deleteCoffee(${index})">
                        Delete
                    </button>
                </td>
            </tr>
        `;

    });

}


// 6. Add and Update Coffee
btnAdd.addEventListener("click", function () {

    let id = coffeeId.value.trim();
    let name = coffeeName.value.trim();
    let category = coffeeCategory.value;
    let size = coffeeSize.value;

    let price = Number(coffeePrice.value);
    let qty = Number(coffeeQty.value);

    // Check Empty
    if (
        id === "" ||
        name === "" ||
        category === "" ||
        size === "" ||
        coffeePrice.value === "" ||
        coffeeQty.value === ""
    ) {
        alert("Please fill in all information!");
        return;
    }

    // Check Price and Quantity
    if (price <= 0 || qty < 0) {
        alert("Price must be greater than 0 and Quantity cannot be negative!");
        return;
    }

    // Check Duplicate ID
    let duplicate = coffees.some((coffee, index) => {

        return coffee.id.toLowerCase() === id.toLowerCase()
            && index !== editIndex;

    });

    if (duplicate) {
        alert("Coffee ID already exists!");
        return;
    }

    // Create Object
    let coffee = {
        id: id,
        name: name,
        category: category,
        size: size,
        price: price,
        qty: qty
    };

    // Add or Update
    if (editIndex === -1) {

        coffees.push(coffee);

        alert("Coffee Added Successfully!");

    } else {

        coffees[editIndex] = coffee;

        alert("Coffee Updated Successfully!");

    }

    // Reset
    displayCoffees();
    clearForm();

});


// 7. Edit Coffee
function editCoffee(index) {

    let coffee = coffees[index];

    coffeeId.value = coffee.id;
    coffeeName.value = coffee.name;
    coffeeCategory.value = coffee.category;
    coffeeSize.value = coffee.size;
    coffeePrice.value = coffee.price;
    coffeeQty.value = coffee.qty;

    // Calculate Total
    calculateTotal();

    editIndex = index;

    btnAdd.innerText = "Update Coffee";
    btnAdd.classList.remove("btn-success");
    btnAdd.classList.add("btn-primary");

}


// 8. Delete Coffee
function deleteCoffee(index) {

    let confirmDelete = confirm("Are you sure you want to delete?");

    if (confirmDelete) {

        coffees.splice(index, 1);

        displayCoffees();

        clearForm();

        alert("Coffee Deleted Successfully!");

    }

}


// 9. Clear Form
function clearForm() {

    coffeeId.value = "";
    coffeeName.value = "";
    coffeeCategory.value = "";
    coffeeSize.value = "";
    coffeePrice.value = "";
    coffeeQty.value = "";
    totalPrice.value = "";

    editIndex = -1;

    btnAdd.innerText = "Add Coffee";

    btnAdd.classList.remove("btn-primary");
    btnAdd.classList.add("btn-success");

}


// 10. Clear Button
btnClear.addEventListener("click", function () {

    clearForm();

});


// 11. Initial Display
displayCoffees();