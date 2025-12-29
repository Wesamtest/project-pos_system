
var btn_product=document.getElementById("productbtn")

function navegat_product(){
  window.location.assign('test.html');
}
function showAlert() {
  var alertBox = document.getElementById("customAlert");

  alertBox.innerHTML = "Added to cart successfully!";
  alertBox.style.display = "block";

  setTimeout(function () {
    alertBox.style.display = "none";
  }, 3000);
}
function dangeraler() {
  var dangeralert = document.getElementById("customAlert2");
  dangeralert.innerHTML = `Removed Product Successfully`;
  dangeralert.style.display = "block";

  setTimeout(function () {
    dangeralert.style.display = "none";
  }, 3000);
}
function empty() {
  var dangeralert = document.getElementById("customAlert2");
  dangeralert.innerHTML =" Your cart is already empty!";
  dangeralert.style.display = "block";

  setTimeout(function () {
    dangeralert.style.display = "none";
  }, 3000);
}


function btnStock() {
  document.getElementById("stoklist").classList.toggle("hidden");
  // document.getElementById("stockStutas").classList.toggle("stockStutas");
}

function btncatecory() {
  document.getElementById("category").classList.toggle("hidden");
}
// stock list

function inStock(event) {
  event.preventDefault();
  Pos_Stor(products.filter((product) => product.quantaty > 0));
}
function outStock(event) {
  event.preventDefault();
  Pos_Stor(products.filter((product) => product.quantaty === 0));
}

// filter onsale products
var button_Sale = document.getElementById("onsale");
function clicksale() {
  document.getElementById("onsale").classList.toggle("onclickbtn");
}
button_Sale.addEventListener("click", function () {
  var isactive = button_Sale.classList.contains("onclickbtn");
  if (isactive) {
    var filter_Product = products.filter((product) => product.onsale === true);

    Pos_Stor(filter_Product);
  } else {
    Pos_Stor(products);
  }
});
///////////////////////////////////////////////////
// featured products
function featured(event) {
  document.getElementById("featured").classList.toggle("onclickbtn");
  event.preventDefault();
  var feachered_products = products.filter((p) => p.onsale === true);
  Pos_Stor(feachered_products);
}
// filters category products in list
function accessories(event) {
  event.preventDefault();
  var filter_AAcessories = products.filter((product) => {
    return product.category === "Accessories";
  });
  console.log(filter_AAcessories);
  Pos_Stor(filter_AAcessories);
}
function Clothing(event) {
  event.preventDefault();
  var filter_clothes = products.filter(
    (product) => product.category === "Clothing"
  );
  Pos_Stor(filter_clothes);
}
function Decor(event) {
  event.preventDefault();
  var filter_decor = products.filter((p) => p.category === "Decor");
  Pos_Stor(filter_decor);
}
function Hoodies(event) {
  event.preventDefault();
  var filter_Hoodes = products.filter((p) => p.category === "Hoodies");
  Pos_Stor(filter_Hoodes);
}
function Music(event) {
  event.preventDefault();
  var filter_Music = products.filter((p) => p.category === "Music");
  Pos_Stor(filter_Music);
}
function Teshirts(event) {
  event.preventDefault();
  var filter_Teshirts = products.filter((p) => p.category === "Teshirt");
  Pos_Stor(filter_Teshirts);
}
function Uncategorized(event) {
  event.preventDefault();
  var filter_Uncategorized = products.filter(
    (p) => p.category === "Uncategorized"
  );
  Pos_Stor(filter_Uncategorized);
}
///////////////////////////////////////////////////////////////

///////////////////////////////////////////////////////////////

// array products
var products = [
  {
    id: 1,
    image: "./image pos system/teshir light gray.jpg",
    name: "Teshirt",
    color: "gray",
    price: "12.00$",
    quantaty: 8,
    onsale: true,
    taxes: "2.00",
    category: "Teshirt",
  },
  {
    id: 2,
    image: "./image pos system/Hoode gray.jpg",
    name: "Hoodis",
    color: "Gray",
    price: "2000.00$",
    quantaty: 3,
    onsale: true,
    taxes: "10.00",
    category: "Hoodies",
  },
  {
    id: 3,
    image: "./image pos system/Hoodes pink.jpg",
    name: "Hoodis pink",
    color: "pink",
    price: "2000.00$",
    quantaty: 5,
    onsale: false,
    taxes: "10.00",
    category: "Hoodies",
  },
  {
    id: 17,
    image: "./image pos system/download (1).jpeg",
    name: "Hoodis Black",
    color: "Gray",
    price: "2000.00$",
    quantaty: 3,
    onsale: true,
    taxes: "10.00",
    category: "Hoodies",
  },
  {
    id: 18,
    image: "./image pos system/download.jpeg",
    name: "Hoodis blue",
    color: "pink",
    price: "2000.00$",
    quantaty: 5,
    onsale: false,
    taxes: "10.00",
    category: "Hoodies",
  },
  {
    id: 4,
    image: "./image pos system/cap.jpg",
    name: "cap",
    color: "yellow",
    price: "50.00$",
    quantaty: 20,
    onsale: true,
    taxes: "3.00",
    category: "Accessories",
  },
  {
    id: 5,
    image: "./image pos system/decor.jpg",
    name: "Decor",
    price: "300.00$",
    quantaty: 3,
    onsale: false,
    taxes: "7.00",
    category: "Decor",
  },
  {
    id: 6,
    image: "./image pos system/glass.jpg",
    name: "glass",
    color: "Gray",
    price: "20.00$",
    quantaty: 30,
    onsale: false,
    taxes: "3.00",
    category: "Accessories",
  },
  {
    id: 7,
    image: "./image pos system/ice cap pink.jpg",
    name: "Ice Cap pink",
    color: "pink",
    price: "20.00$",
    quantaty: 50,
    onsale: false,
    taxes: "3.00",
    category: "Accessories",
  },
  {
    id: 8,
    image: "./image pos system/ice cap.jpg",
    name: "Ice Cap Blue",
    color: "blue",
    price: "20.00$",
    quantaty: 30,
    onsale: false,
    taxes: "3.00",
    category: "Accessories",
  },
  {
    id: 9,
    image: "./image pos system/teshir light gray.jpg",
    name: "Teshirt",
    color: "light gray",
    price: "120.00$",
    quantaty: 0,
    onsale: false,
    taxes: "8.00",
    category: "Teshirt",
  },
  {
    id: 10,
    image: "./image pos system/teshirt blue.jpg",
    name: "Teshirt Blue",
    color: "Blue",
    price: "120.00$",
    quantaty: 9,
    onsale: false,
    taxes: "8.00",
    category: "Teshirt",
  },
  {
    id: 11,
    image: "./image pos system/teshirt pink.jpg",
    name: "Teshirt Pink",
    color: "pink",
    price: "120.00$",
    quantaty: 5,
    onsale: true,
    taxes: "8.00",
    category: "Teshirt",
  },
  {
    id: 12,
    image: "./image pos system/teshirt1.jpg",
    name: "Teshirt",
    price: "120.00$",
    quantaty: 10,
    onsale: false,
    taxes: "8.00",
    category: "Teshirt",
  },
  {
    id: 13,
    image: "./image pos system/woo.jpg",
    name: "Woo",
    price: "10.00$",
    quantaty: 3,
    onsale: false,
    taxes: "1.00",
    category: "Music",
  },
  {
    id: 14,
    image: "./image pos system/حزام.jpg",
    name: "Belt",
    color: "brown",
    price: "12.00$",
    quantaty: 20,
    onsale: false,
    taxes: "2.00",
    category: "Accessories",
  },
  {
    id: 15,
    image: "./image pos system/colors.png",
    name: "Tinta SPRO branco neve",
    color: "multicolor",
    price: "20.00$",
    quantaty: 20,
    onsale: false,
    taxes: "5.00",
    category: "Uncategorized",
  },
  {
    id: 16,
    image: "./image pos system/clothes.jpg",
    name: "Smile Design Planning",
    color: "",
    price: "18.00$",
    quantaty: 81,
    onsale: false,
    taxes: "5.00",
    category: "Clothing",
  },
];
var search_producs = document.getElementById("searchInput");
function dosearch(products, inputvalue) {
  var inputvalue = inputvalue.toLowerCase();

  return products.filter((product) => {
    return product.name.toLowerCase().includes(inputvalue);
  });
}
search_producs.addEventListener("input", function () {
  var out = document.getElementById("searchInput").value;
  var result = dosearch(products, out);
  console.log(result);
  Pos_Stor(result);
});

//diaplay products
function Pos_Stor(data) {
  var cartona = document.getElementById("items");
  var contenair = "";
  for (var i = 0; i < data.length; i++) {
    contenair += `
             <tr class="columbody">
            
                <td scope="row">
                    <div class="leftsideproduct" style="display: flex; gap: 10px; align-items: center; margin-left: 10px;">
                        <div class="image">
                            <img src="${data[i].image}"
                                style="width: 90px; height: 80px; border-radius: 5px;" alt="${data[i].name}">
                        </div>
                        <div class="dataofproduct" style="display: flex; flex-direction: column; gap: 5px;">
                            <h3 style="font-size: 16px; margin: 0;">${data[i].name}</h3>
                            <p style="color: teal; font-size: 13px; margin: 0;">${data[i].quantaty} in stock</p>
                            <button style="background-color: #EEF2F7; border: 1px solid #ddd; border-radius: 5px; padding: 3px 8px; font-size: 13px;"">${data[i].name}</button>
                        </div>
                    </div>
                </td>
            
                <td > 
                    <div class="rightsideproduct" style="display: flex; justify-content: space-between; align-items: center;gap:20px">
                    <p style="margin: 0;">${data[i].price}</p>
                    <button onclick="addToCart(${data[i].id})" style="width: 30px; height: 30px; border-radius: 50%; background-color: rgb(48, 85, 48); color: beige; border: none; text-align: center;" class="cartTableBody">
                        <i class="fa-solid fa-plus"></i>
                    </button>
                    </div>
                </td>
            </tr>
        `;
  }
  cartona.innerHTML = contenair;
}

Pos_Stor(products);

//start right side

var cart = [];
// add to cart function
function addToCart(id) {
  var selectedProduct = products.find((product) => product.id === id);
  var quantityInput = document.getElementById("qty" + id);
  var quantity = parseInt(quantityInput?.value) || 1;
  if (selectedProduct) {
    var existingProduct = cart.find((item) => item.id === selectedProduct.id);

    if (existingProduct) {
      existingProduct.quantity += 1;
    } else {
      selectedProduct.quantity = quantity;

      cart.push(selectedProduct);
    }
    localStorage.setItem("product_Cart", JSON.stringify(cart));
    product_in_cart(cart);
    showAlert();
  }
  // document.getElementById("totalCart").innerText = cart.length;
}

function product_in_cart(items) {
  var outreset = document.getElementById("reset");
  var btncheckout = document.getElementById("checkout");
  var product_Cart = document.getElementById("cartTableBody");
  var cartona_Cart = "";

  for (var i = 0; i < items.length; i++) {
    var total =
      (parseFloat(items[i].price) || 0) * (parseInt(items[i].quantity) || 1);
    cartona_Cart += `
      <tr>
        <th scope="row">
          <input type="text" value="${items[i].quantity || 1}" id="qty${
      items[i].id
    }" style="width: 30px; text-align: center;">
        </th>
        <td>
          <input type="text" value="${
            items[i].name
          }" id="name_Product" style="width: 90px; text-align: center;">
        </td>
        <td>
          <input type="text" value="${
            items[i].price
          }" id="price" style="width: 90px; text-align: center;">
        </td>
        <td id="total">${total}$</td>
        <td onclick="removefromcart(${
          items[i].id
        })" style="cursor: pointer; text-align: center;">
          <i class="fa-solid fa-circle-xmark" style="color: #d20f0f; font-size: 25px;"></i>
        </td>
      </tr>
    `;
  }

  product_Cart.innerHTML = cartona_Cart;
  var subtotal = 0;
  var taxe = 0;
  var totalamount = 0;
  for (var j = 0; j < items.length; j++) {
    subtotal +=
      (parseFloat(items[j].price) || 0) * (parseInt(items[j].quantity) || 1);
    taxe += parseFloat(items[j].taxes) || 0;
    totalamount = subtotal + taxe;
  }

  outreset.innerHTML = `
           

        <div class="d-flex justify-content-between" style="font-size: 14px;">
            <p>Subtotal:</p>
            <p>$${subtotal}</p>
        </div>
        <div class="Addfee d-flex justify-content-between" style="font-size: 14px;color: #031f3d;">
            <p>Taxes:</p>
            <p>$${taxe}</p>
            
        </div>
        <div class="totalamount d-flex justify-content-between" style="font-size: 14px;">
            <p>Total Amount:</p>
            <p>$${totalamount}</p>
        </div>
  `;

  btncheckout.innerHTML = `
        <button type="button" class="btn btn-danger p-2" style="width: 30%" onclick="clearcar()">Clear Cart</button>
        <button type="button" class=" btn btn-success p-2" style="width: 67% ;margin-right: 4px;"onclick="openPopup()">Check Out ${totalamount}$</button>      
  
  `;
}
// remove from cart
function removefromcart(id) {
  var existingproduct = cart.find((item) => item.id === id);
  if (existingproduct) {
    if (existingproduct.quantity > 1) {
      existingproduct.quantity -= 1;
    } else {
      cart = cart.filter((item) => item.id !== id); 
       
    }
  }
  dangeraler();
  localStorage.setItem("product_Cart", JSON.stringify(cart));
  product_in_cart(cart);
}
//clear cart

console.log(cart);
function clearcar() {
  if(cart.length===0){
    empty()
  }else{
    cart = [];
  localStorage.setItem("product_Cart", JSON.stringify(cart));
  product_in_cart(cart);
   dangeraler();
  }
  
}

var cart = JSON.parse(localStorage.getItem("product_Cart")) || [];
window.addEventListener("load", function () {
  product_in_cart(cart);
});

////////////////checkout popup//////////////////////

function openPopup() {
    if(cart.length===0){
        empty();
        return;
    }
    else{
        document.getElementById("checkoutPopup").classList.remove("hidden");

  let cart = JSON.parse(localStorage.getItem("product_Cart")) || [];
  const checkoutBody = document.getElementById("checkoutBody");
  const checkoutSubTotal = document.getElementById("checkoutSubTotal");
  const checkoutTaxes = document.getElementById("checkoutTaxes");
  const checkoutTotal = document.getElementById("checkoutTotal");
  const showtotal=document.getElementById("idtotal")
  let content = "";
  let tableContent = "";
  let allInfo = "";
  let subtotal = 0;
  let taxe = 0;
  let total = 0;
  cart.forEach((item) => {
    const price = parseFloat(item.price.replace(/[^0-9.]/g, "")) || 0;
    const qty = parseInt(item.quantity) || 1;
    const itemTotal = price * qty;
    subtotal += itemTotal;
    const taxes = parseFloat(item.taxes) || 0;
    taxe += taxes;
    total = subtotal + taxe;
    // const taxe = parseFloat(item.taxes) || 0;
    // total += taxes;

    content += `
      <tr>
        <td>${item.name}</td>
        <td>${qty}</td>
        <td>$${price.toFixed(2)}</td>
        <td>$${itemTotal.toFixed(2)}</td>
      </tr>
    `;
    tableContent += `
  <tr>
                  <td>${item.name}</td>
                  <td class="text-center">${qty}</td>
                  <td class="text-center">$${price}</td>
                  <td class="text-end">$${itemTotal}</td>
                </tr>
  `;
  });
  allInfo += `
            <p class="mb-1"><strong>Subtotal:</strong> $${subtotal.toFixed(
              2
            )}</p>
            <p class="mb-1"><strong>Taxes:</strong> $${taxe.toFixed(2)}</p>
            <p class="mb-1"><strong>Total:</strong> $${total.toFixed(2)}</p>

    `;

  checkoutBody.innerHTML =
    content ||
    `<tr><td colspan="4" style="text-align:center;">No items in cart</td></tr>`;
  checkoutSubTotal.textContent = `$${subtotal.toFixed(2)}`;
  checkoutTaxes.textContent = `$${taxe.toFixed(2)}`;
  checkoutTotal.textContent = `$${total.toFixed(2)}`;
  document.getElementById("processItems").innerHTML = tableContent;
  document.getElementById("allInfo").innerHTML = allInfo;
  // Handle payment
  document.getElementById("processPayment").onclick = function () {
    const cash = parseFloat(document.getElementById("cashAmount").value);
    if (isNaN(cash) || cash < total) {
      alert("The cash amount is less than the total due!");
      return;
    }
    const change = cash - total;
    document.getElementById(
      "changeText"
    ).textContent = `Change: $${change.toFixed(2)}`;
      showProcessingPopup();
  };
  showtotal.textContent=`Total:${total}$`

    }

  
}

function closePopup() {
  document.getElementById("checkoutPopup").classList.add("hidden");
}

function confirmCheckout() {
  alert("Checkout completed successfully!");
  localStorage.removeItem("product_Cart");
  cart = [];
  product_in_cart(cart);
  closePopup();
}
function closeProcessingPopup() {
  document.getElementById("processingPopup").classList.add("hidden");
  closePopup();
}
document.getElementById("closeProcessingPopup").onclick = function () {
  closeProcessingPopup();
};
function showProcessingPopup() {
 
    document.getElementById("loader").classList.remove("hidden");

    setTimeout(() => {
      document.getElementById("loader").classList.add("hidden");
      document.getElementById("processingPopup").classList.remove("hidden");
    }, 1000);
}
let processDateTime = new Date();
document.getElementById("processDateTime").textContent =
  processDateTime.toLocaleString();
