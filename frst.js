async function fetchdata() {
    try {
        const res = await fetch('https://fakestoreapi.com/products')
     
        const pro = await res.json()
        console.log(pro);

        str = ``

        pro.map((prct)=>{
               
          str+=`<div class="card"><div id="title">${prct.title}</div>
           
     <img src="${prct.image}" alt="">
     <span class="title">${prct.id}</span>
     <p id="description">${prct.description}</p>
     <div id="price">₹${prct.price}</div> 
     <a href="./details.html?id=${prct.id}"><button>Buy now</button></a>
     </div>`});
    
 document.getElementById('container').innerHTML= str
}catch (error) {
        console.log(error);

    }
}
fetchdata()





