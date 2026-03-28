const readline = require("readline");
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

function ask(question) {
  return new Promise(function (resolve) {
    rl.question(question, function (answer) {
      resolve(answer);
    });
  });
}

// Câu 1: Khai báo constructor function Product
function Product(id, name, price, quantity, category, isAvailable) {
  this.id = id;
  this.name = name;
  this.price = price;
  this.quantity = quantity;
  this.category = category;
  this.isAvailable = isAvailable;
}

// Câu 2: Khởi tạo mảng products bằng cách nhập từ bàn phím
async function main() {
  const products = [];
  const n = parseInt(await ask("Nhập số lượng sản phẩm: "));

  for (let i = 1; i <= n; i++) {
    console.log("\n--- Sản phẩm " + i + " ---");
    const name = await ask("Tên sản phẩm: ");
    const price = parseInt(await ask("Giá sản phẩm: "));
    const quantity = parseInt(await ask("Số lượng tồn kho: "));
    const category = await ask("Danh mục: ");
    const isAvailable = (await ask("Đang bán (true/false): ")) === "true";
    products.push(new Product(i, name, price, quantity, category, isAvailable));
  }

  console.log("\n====== KẾT QUẢ ======");

  // Câu 3: Tạo mảng mới chỉ chứa name, price của mỗi sản phẩm
  const nameAndPrice = products.map(function (p) {
    return { name: p.name, price: p.price };
  });
  console.log("\nCâu 3 - Mảng name & price:");
  console.log(nameAndPrice);

  // Câu 4: Lọc ra các sản phẩm còn hàng trong kho (quantity > 0)
  const inStock = products.filter(function (p) {
    return p.quantity > 0;
  });
  console.log("\nCâu 4 - Sản phẩm còn hàng trong kho:");
  console.log(inStock);

  // Câu 5: Kiểm tra có ít nhất một sản phẩm có giá trên 30.000.000 hay không
  const hasExpensive = products.some(function (p) {
    return p.price > 30000000;
  });
  console.log("\nCâu 5 - Có sản phẩm giá trên 30.000.000:", hasExpensive);

  // Câu 6: Kiểm tra tất cả sản phẩm thuộc danh mục "Accessories" có đang được bán hay không
  const allAccessoriesAvailable = products
    .filter(function (p) {
      return p.category === "Accessories";
    })
    .every(function (p) {
      return p.isAvailable === true;
    });
  console.log(
    "\nCâu 6 - Tất cả Accessories đều đang bán:",
    allAccessoriesAvailable
  );

  // Câu 7: Tính tổng giá trị kho hàng (price × quantity)
  const totalInventoryValue = products.reduce(function (total, p) {
    return total + p.price * p.quantity;
  }, 0);
  console.log("\nCâu 7 - Tổng giá trị kho hàng:", totalInventoryValue.toLocaleString("vi-VN"), "VND");

  // Câu 8: Dùng for...of duyệt mảng products và in ra: Tên sản phẩm – Danh mục – Trạng thái
  console.log("\nCâu 8 - Duyệt bằng for...of:");
  for (const p of products) {
    const trangThai = p.isAvailable ? "Đang bán" : "Ngừng bán";
    console.log(p.name + " - " + p.category + " - " + trangThai);
  }

  // Câu 9: Dùng for...in để in ra tên thuộc tính và giá trị tương ứng
  console.log("\nCâu 9 - Duyệt bằng for...in (sản phẩm đầu tiên):");
  for (const key in products[0]) {
    console.log(key + ": " + products[0][key]);
  }

  // Câu 10: Lấy danh sách tên các sản phẩm đang bán và còn hàng
  const availableNames = products
    .filter(function (p) {
      return p.isAvailable === true && p.quantity > 0;
    })
    .map(function (p) {
      return p.name;
    });
  console.log("\nCâu 10 - Sản phẩm đang bán và còn hàng:");
  console.log(availableNames);

  rl.close();
}

main();
