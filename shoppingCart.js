// Shopping Cart Data

const itemShopping = [
    {
        item: {  
            name: "Foundation",
            price: 12,
            quantity: 8
        },
        discount: 10,
        tax: 8
    },

    {
        item: {
            name: "Concealer",
            price: 20,
            quantity: 5
        },
        discount: 0,
        tax: 10
    },

    {
        item: {
            name: "Lipstick",
            price: -10,
            quantity: 100
        },
        discount: 5,
        tax: 8
    }
];


function validateItems(itemShopping) {
    if (typeof itemShopping.name !== "string") throw new Error("Nhap sai ten");
    if (typeof itemShopping.price !== "number") throw new Error("Nhap sai gia tien");
    
    if (itemShopping.price < 0) throw new Error("Gia tien phai lon hon 0");
    
    if (!Number.isInteger(itemShopping.quantity)) throw new Error("So luong phai la so nguyen");
    if (itemShopping.quantity <= 0) throw new Error("So luong phai lon hon 0");
}

function validateRate(rate, name) {

    if (typeof rate !== "number") throw new Error(`${name} phai la 1 so`);

    if (rate < 0 || rate > 100) throw new Error(`${name} phai trong khoang tu 0 den 100`);

}

function calculation(itemShopping, discount, tax) {
    validateItems(itemShopping);
    validateRate(discount,"Discount");
    validateRate(tax, "Tax");

    const giaTienBanDau = itemShopping.price*itemShopping.quantity;
    const giamGia = giaTienBanDau * discount/100;
    const giaSauGiam = giaTienBanDau - giamGia;
    const giaThue = giaSauGiam * tax/100;
    const tongTien = giaSauGiam + giaThue;

    return {
        giaTienBanDau,
        giamGia,
        giaThue,
        tongTien
    };

}

itemShopping.forEach((scenario, index) => {
    console.log(`\n Kich ban ${index + 1}`);

    try {
        const result = calculation(
            scenario.item,
            scenario.discount,
            scenario.tax
        );

        console.log(result);
    } catch (error) {
        console.log("Error:", error.message);
    }
});