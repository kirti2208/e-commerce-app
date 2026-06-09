let cart = JSON.parse(localStorage.getItem("cart")) || [];

function addToCart(name, price){

cart.push({
name:name,
price:price
});

localStorage.setItem("cart",JSON.stringify(cart));

alert("Product Added To Cart");
}

if(document.getElementById("cartItems")){

let total=0;

cart.forEach((item,index)=>{

let li=document.createElement("li");

li.innerHTML=
`${item.name} - ₹${item.price}
<button onclick="removeItem(${index})">
Remove
</button>`;

document.getElementById("cartItems")
.appendChild(li);

total += item.price;

});

document.getElementById("total")
.innerText="Total = ₹"+total;
}

function removeItem(index){

cart.splice(index,1);

localStorage.setItem(
"cart",
JSON.stringify(cart)
);

location.reload();
}