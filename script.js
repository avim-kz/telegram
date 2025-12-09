const products = [
    {
        id: 1,
        name: "Captain Morgan Tiki Mango & Pineapple 0,7",
        price: 9400,
        img: "https://shop.chinchin.kz/upload/resize_cache/webp/iblock/c73/bpyabmyluxe1tlzv3lyfdfqiljkdntw4/captain_morgan_tiki_mango_pineapple_0_7.webp"
    },
    {
        id: 2,
        name: "Captain Morgan Sliced Apple 0,7",
        price: 9400,
        img: "https://shop.chinchin.kz/upload/resize_cache/webp/iblock/7dd/3fh8cun5j8xh3vigxkw888aqauyihuio/captain_morgan_sliced_apple_0_75.webp"
    },
    {
        id: 3,
        name: "Captain Morgan Spiced Gold 0,5",
        price: 6800,
        img: "https://shop.chinchin.kz/upload/resize_cache/webp/iblock/398/flao3593n1t3g8c5njrau13td1trs6qy/captain_morgan_spiced_gold_0_5.webp"
    }
];

// ищем место для каталога
const body = document.body;

// создаём элементы на странице
products.forEach(product => {
    const card = document.createElement("div");
    card.className = "product";

    card.innerHTML = `
        <img src="${product.img}">
        <div class="product-title">${product.name}</div>
        <div class="product-price">${product.price} ₸</div>
        <button class="btn">Узнать подробнее</button>
    `;

    body.appendChild(card);
});
