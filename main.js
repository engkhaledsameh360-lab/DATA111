// Definitions
let title = document.getElementById('title');
let price = document.getElementById('price');
let taxes = document.getElementById('taxes');
let service = document.getElementById('service');
let discount = document.getElementById('discount');
let total = document.getElementById('total');
let count = document.getElementById('count');
let category = document.getElementById('category');
let submit = document.getElementById('submit');

// Calculate the total price
function getTotal ()
{
if(price.value != '') {
let result = (+price.value + +taxes.value + +service.value)
- +discount.value;
total.innerHTML = result;
total.style.background= '#040';
} else {
    total.innerHTML='';
    total.style.background='#530879'
}
}

// Create a product
let data;
if(localStorage.product != null) {
    data = JSON.parse(localStorage.product)
} else

 {
    data = [];
}
submit.onclick = function() {
    let datapro = { 
        title : title.value,
        price : price.value,
        taxes : taxes.value,
        service : service.value,
        discount : discount.value,
        total : total.innerHTML,
        count : count.value,
        category : category.value,
    }
   data.push(datapro);
   localStorage.setItem('product',JSON.stringify(data));
   clearData();
}

// Clear inputs
function clearData() {
    title.value = '';
    price.value = '';
    taxes.value = '';
    service.value = '';
    discount.value = '';
    total.innerHTML = '';
    count.value= '';
    category.value = '';
}