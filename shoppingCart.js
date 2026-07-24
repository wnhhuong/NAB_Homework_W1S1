// Shopping Cart Data

const itemShopping = {
    name: "Foundation",
    price: 12,
    quantity: 8
};

const discount = 10;
const tax = 8;

function validateItems(itemShopping) {
    if (typeof itemShopping.name !== "string") throw new Error("Nhap sai ten");
    if (typeof itemShopping.price !== "number") throw new ErrorEvent("Nhap sai gia tien");
    
    if (itemShopping.price < 0) throw new Error("Gia tien phai lon hon 0");
    
    if (!Number.isInteger(itemShopping.quantity)) throw new Error("So luong phai la so nguyen");
    if (itemShopping.quantity <= 0) throw new Error("So luong phai lon hon 0");
}

function validateRate(rate, name) {

    if (typeof rate !== "number") throw new Error(`${name} phai la 1 so`);

    if (rate < 0 || rate > 100) throw new Error(`${name} phai trong khoang tu 0 den 100`);

}

validateItems(itemShopping);
validateRate(discount,"Discount");
validateRate(tax, "Tax");

console.log("Validation OK");