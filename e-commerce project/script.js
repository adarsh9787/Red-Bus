async function loadProducts(){

const res = await fetch("https://dummyjson.com/products");
const data = await res.json();
console.log(data);
 const container = document.getElementById("products");

    data.products.forEach(product => {
        container.innerHTML += `
            <div class="card">
                <!-- Use product.thumbnail or product.images[0] -->
                <img src="${product.thumbnail}" width="150">
                <h3>${product.title}</h3> <!-- Changed .name to .title -->
                <p>₹${product.price}</p>
                <button>Add to Cart</button>
            </div>`;
    });

}

loadProducts();