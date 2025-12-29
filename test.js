function navegit_Pos(){
  window.location.assign('test.html');
}
var products=[
    {   
        id:1,
        image:"./image pos system/teshir light gray.jpg",
        name:"Teshirt",
        color:"gray",
        price:"12.00$",
        quantaty:8,
        onsale:true,
        taxes:"2.00",
        category:"Teshirt",
        discount:"10%",
        newprice:"10.80$"
    },
    {
        id:2,
        image:"./image pos system/Hoode gray.jpg",
        name:"Hoodis",
        color:"Gray",
        price:"2000.00$",
        quantaty:3,
        onsale:true,
        taxes:"10.00",
        category:"Hoodies",
        discount:"5%",
        newprice:"1900.00$"
    }, 
    {
        id:3,
        image:"./image pos system/Hoodes pink.jpg",
        name:"Hoodis pink",
        color:"pink",
        price:"2000.00$",
        quantaty:5,
        onsale:false,
        taxes:"10.00",
        category:"Hoodies",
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
    name: "Hoodis Blue",
    color: "pink",
    price: "2000.00$",
    quantaty: 5,
    onsale: false,
    taxes: "10.00",
    category: "Hoodies",
  },
    {
        id:4,
        image:"./image pos system/cap.jpg",
        name:"cap",
        color:"yellow",
        price:"50.00$",
        quantaty:20,
        onsale:true,
        taxes:"3.00",
        category:"Accessories",
        discount:"10%",
        newprice:"45.00$"
    },
    {
        id:5,
        image:"./image pos system/decor.jpg",
        name:"Decor",
        price:"300.00$",
        quantaty:3,
        onsale:false,
        taxes:"7.00",
        category:"Decor",
        
    },
    {
        id:6,
        image:"./image pos system/glass.jpg",
        name:"glass",
        color:"Gray",
        price:"20.00$",
        quantaty:30,
        onsale:false,
        taxes:"3.00",
        category:"Accessories",
    },
    {
        id:7,
        image:"./image pos system/ice cap pink.jpg",
        name:"Ice Cap pink",
        color:"pink",
        price:"20.00$",
        quantaty:50,
        onsale:false,
        taxes:"3.00",
        category:"Accessories",
    },
    {
        id:8,
        image:"./image pos system/ice cap.jpg",
        name:"Ice Cap Blue",
        color:"blue",
        price:"20.00$",
        quantaty:30,
        onsale:false,
        taxes:"3.00",
        category:"Accessories",
    },
    {
        id:9,
        image:"./image pos system/teshir light gray.jpg",
        name:"Teshirt",
        color:"light gray",
        price:"120.00$",
        quantaty:0,
        onsale:false,
        taxes:"8.00",
        category:"Teshirt",
    },
    {
        id:10,
        image:"./image pos system/teshirt blue.jpg",
        name:"Teshirt Blue",
        color:"Blue",
        price:"120.00$",
        quantaty:9,
        onsale:false,
        taxes:"8.00",
        category:"Teshirt",
    },
    {
        id:11,
        image:"./image pos system/teshirt pink.jpg",
        name:"Teshirt Pink",
        color:"pink",
        price:"120.00$",
        quantaty:5,
        onsale:true,
        taxes:"8.00",
        category:"Teshirt",
        discount:"15%",
        newprice:"102.00$"
    },
    {
        id:12,
        image:"./image pos system/teshirt1.jpg",
        name:"Teshirt",
        price:"120.00$",
        quantaty:10,
        onsale:false,
        taxes:"8.00",
        category:"Teshirt",
        discount:"20%",
        newprice:"96.00$"
    },
    {
        id:13,
        image:"./image pos system/woo.jpg",
        name:"Woo",
        price:"10.00$",
        quantaty:3,
        onsale:false,
        taxes:"1.00",
        category:"Music",
    },
    {
        id:14,
        image:"./image pos system/حزام.jpg",
        name:"Belt",
        color:"brown",
        price:"12.00$",
        quantaty:20,
        onsale:false,
        taxes:"2.00",
        category:"Accessories",
    }
    ,{
        id:15,
        image:"./image pos system/colors.png",
        name:"Tinta SPRO branco neve",
        color:"multicolor",
        price:"20.00$",
        quantaty:20,
        onsale:false,
        taxes:"5.00",
        category:"Uncategorized",
    }
    ,{
        id:16,
        image:"./image pos system/clothes.jpg",
        name:"Smile Design Planning",
        color:"",
        price:"18.00$",
        quantaty:81,
        onsale:false,
        taxes:"5.00",
        category:"Clothing",
    }
];

// Targeting The Table Body As A Variable
const tableBody = document.querySelector("tbody");

// Clearing The First Row
tableBody.innerHTML = "";

products.forEach(product => {

    const stockStatus = product.quantaty >0 ? "In Stock" : "Out Of Stock";
    const stockClass = product.quantaty >0 ? "stockStatus-cell" : "stockStatus-cell out";

    const row = document.createElement("tr");

    row.innerHTML = `
        <td>
            <div class="style-product">
                <img src="${product.image}" class="style-image">
                <div class="meta">
                    <textarea class="product-name">${product.name}</textarea>
                    ${product.color ? `<br><span>Color: <button class="meta-button">${product.color}</button></span>` : ""}
                    <br><button class="meta-button">Expand</button>
                </div>
            </div>
        </td>
        <td>
            <input class="stock-cell" value="${product.quantaty}" type="text" inputmode="numeric">
            <br>
        </td>
        <td>
            <button class="${stockClass}">${stockStatus}</button>
        </td>
        <td>
            <button class="category-cell">${product.category}</button>
        </td>
        <td>
            <div class="price-cell">
                <p>${product.price}</p>
            </div>
        </td>
        <td>
            <div class="regularprice-cell">
                <p>${product.price}</p>
            </div>
        </td>
        <td>
            <div class="saleprice-cell">
                <p>0.00$</p>
            </div>
        </td>
        <br>
    `;

    tableBody.appendChild(row);
});


// ========================
// Dropdown: Stock Status
// ========================
const stockBtn = document.getElementById("stockStatusBtn");
const stockMenu = document.getElementById("stockStatusMenu");

// لما أضغط على الزرار
stockBtn.addEventListener("click", function (e) {
  e.stopPropagation(); // علشان ميتقفلش لو دوست جواه
  stockBtn.parentElement.classList.toggle("show"); // نفتح أو نقفل القائمة
});

// لما أضغط في أي مكان برة القائمة تتقفل
document.addEventListener("click", function () {
    stockBtn.parentElement.classList.remove("show");
});


stockMenu.querySelectorAll("p").forEach(option => {
    option.addEventListener("click", () => {
    const selectedStatus = option.textContent.trim();

    // نغيّر نص الزرار
    stockBtn.textContent = selectedStatus;

    // نقفل المينيو
    stockBtn.parentElement.classList.remove("show");

    // نعمل الفلترة
    const filtered = products.filter(p => p.stockStatus === selectedStatus);

    // نعيد عرض الجدول
    renderTable(filtered);
    });
});











