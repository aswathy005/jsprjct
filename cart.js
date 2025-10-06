let value
function cart() {
  console.log(localStorage.length);
  str = ``
  let subtotal=0
  for (i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i)
    console.log(i);
    const value = JSON.parse(localStorage.getItem(key))
    console.log(value);
    str += `<div class="cart">
    <span class="title">${value.id}</span>
    <img src="${value.image}" alt="">
    
     <div id="price">₹${value.price}</div>
  <button onclick="removeFromCart(${value.id})">remove from cart</button>
    </div>`
    subtotal=subtotal+value.price

     document.getElementById('total').innerHTML="Subtotal: ₹"+subtotal
    document.getElementById('carts').innerHTML = str
   
  }
}
cart()
 
function removeFromCart(id) {
  localStorage.removeItem(id)
  cart()
}





