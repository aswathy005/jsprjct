let url=window.location.href
console.log(url);
let urlparams=new URLSearchParams(url.split(`?`)[1])
console.log(urlparams);
let id=urlparams.get('id')
console.log(id);
let data;

async function det() {
    let res = await fetch(`https://fakestoreapi.com/products/${id}`)
    console.log(res);
    data = await res.json()
    console.log(data);

    const str1=`<div class="card">
    <p id="title">${data.title}</p>
    <img src="${data.image}" alt="">
 <p id="description">${data.description}</p>
     <div id="price">₹${data.price}</div>  

    <button onclick="addtocart()">Add TO Cart</button>
      
    </div>`
    document.getElementById("details").innerHTML=str1
     
}
det()

function addtocart(){
    console.log(data);
    localStorage.setItem(data.id,JSON.stringify(data))
   
    window.location.href="./cart.html"
    
}

