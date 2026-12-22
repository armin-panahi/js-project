// JS PROJECT

// Database 
const products = [
    {id: 1, title: "macbook pro m5", price: 870_000_000, count: 0},
    {id: 2, title: "macbook air m4", price: 350_000_000, count: 9},
    {id: 3, title: "macbook pro m4", price: 538_000_000, count: 12},
    {id: 4, title: "macbook neo 256gb", price: 220_000_000, count: 1},
    {id: 5, title: "macbook neo 512gb", price: 290_000_000, count: 3},
    {id: 6, title: "macbook air m6", price: 980_000_000, count: 2},
    {id: 7, title: "ipad air m5", price: 236_000_000, count: 5},
    {id: 8, title: "macbook air m5", price: 550_000_000, count: 4},
    {id: 9, title: "iphone 18", price: 400_000_000, count: 3},
    {id: 10, title: "iphone 18 pro", price: 530_000_000, count: 3},
];


// User Basket
const cart = [
    {id: 2, selectId: 1, title: "macbook air m4", price: 350_000_000, count: 2},
    {id: 3, selectId: 2, title: "macbook pro m4", price: 538_000_000, count: 1},
    {id: 5, selectId: 3, title: "macbook neo 512gb", price: 290_000_000, count: 1},
];


// User Status
let isUserHere = true;


// Show Basket Function
function showCart() {
    let result = "";
    cart.forEach((product,index) => {
        result += `Product ${index +1}: ${product.title}    Count: ${product.count}     Price: ${product.price.toLocaleString()}\n`
    });

    return result;
}


// Total Basket Price
function totalCart() {
    let total = 0;
    cart.forEach(product => {
        total += (product.price * product.count);
    })

    total = "Total: " + total.toLocaleString() + " $";
    return total;
}



// Add To Basket Function
function addToCart(product) {
    
}


// User Entry
let userEntry;


// Select Loop
do {
    // User Entry
    userEntry = +prompt(`Select :
0) Exit
1) Show Basket
2) Add To Basket
3) Remove From Basket
4) Payment
5) Support`, 0);

    switch (userEntry) {
        case 0 :
            isUserHere = false;
            break;

        case 1:
            alert(
                `${showCart()}
${totalCart()}`
            );
            break;
    
        case 2:
            addToCart();
            break;

        default:
            break;
    }
}
while (isUserHere);


