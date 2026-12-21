console.log("File đã được liên kết thành công.")

// Sử dụng giá trị trước khi khai báo (hosting)
console.log("Giá trị của biến age trước khi khai báo: ", age);

// 1. Khai báo biến (var, let, const)
// 1.1. var
// Khai báo biến
var fullName = "Nguyễn Văn A"
var age = 30

console.log("Giá trị trước khi khai báo lại: ", fullName);
console.log(age);

// Khai báo lại: Lấy kết quả của lần khai báo sau (có)
var fullName = "Lê Văn B"

console.log("Giá trị sau khi khai báo lại: ", fullName);

// Gán lại giá trị (có)
fullName = "Phạm Văn D"
console.log("Giá trị sau khi gán lại: ", fullName);

// Hosting (từ khóa let nhưng nằm trong TDZ)
// console.log("Giá trị của email trước khi khai báo: ", email);

// 1.2. let
// Khai báo biến
let email = "nva@gmail.com"
console.log("Giá trị của email là: ", email);

// Khai báo lại (không có)
// let email = "nvb@gmail.com"

// Gán lại giá trị (Có)
email = "nvb@gmail.com"
console.log("Giá trị của email sau khi gán lại: ", email);

// 1.3. const
const phoneNumber = "0867676541"
console.log("Giá trị của phoneNumber là: ", phoneNumber);

// Khai báo lại (không có)
// const phoneNumber = "0867676542"

// Gán lại giá trị (không có)
// phoneNumber = "0867676542"
// console.log("Giá trị của phoneNumber sau khi gán lại: ", phoneNumber);

// 2. Các kiểu dữ liệu cơ bản trong JS
// 2.1. Kiểu số (number)
let firstNumber = 20 // Số nguyên dương
let secondNumber = 12 // Số nguyên dương
let thirdNumber = -100 // Số nguyên âm
let weight = 45.8 // Số thực

console.log(firstNumber + secondNumber);
console.log(firstNumber - secondNumber);
console.log(firstNumber * secondNumber);
console.log(firstNumber / secondNumber);
console.log(firstNumber % secondNumber);
console.log(firstNumber ** 10);

// Các hàm làm việc với số
console.log(Math.floor(4.9999)); // Làm tròn xuống
console.log(Math.ceil(4.1)); // Làm tròn lên
console.log(Math.round(4.4)); // Làm tròn lên khi phần thập phân >= 5
console.log(Math.sqrt(25));


// 2.2. Kiểu dữ liệu chuỗi
let address = "Thanh Xuân, Hà Nội"
let firstName = 'Nguyễn Văn'
let lastName = `Nam Anh`

// Nối chuỗi
console.log(firstName + " " + lastName);
console.log(`Họ và tên: ${firstName.toUpperCase()} ${lastName.toLowerCase()}`);

// 2.3. Kiểu boolean
let isMarried = true

// 3. Nhập xuất dữ liệu
let fullNameInput = prompt("Vui lòng nhập thông tin họ và tên:")

// Xuất dữ liệu
alert(fullName)
console.log(fullName);
