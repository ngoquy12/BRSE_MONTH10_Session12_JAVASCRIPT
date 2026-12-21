// Toán tử so sánh
let firstNumber = 10
let secondNumber = 20
let thirdNumber = "10"

console.log(firstNumber > secondNumber);
console.log(firstNumber < secondNumber);
console.log(firstNumber >= secondNumber);
console.log(firstNumber <= secondNumber);
console.log(firstNumber <= thirdNumber);
console.log(firstNumber == thirdNumber); // Dùng 2 dấu bằng (==) thì chỉ so sánh giá trị
console.log(firstNumber === thirdNumber); // Dùng 3 dấu bằng (===) so sánh giá trị và kiểu dữ liệu
console.log(firstNumber != secondNumber);
console.log(firstNumber != thirdNumber); // false
console.log(firstNumber !== thirdNumber); // true
console.log(!false);

// Toán tử logic (AND và OR)
// Trong JS, có 6 giá trị mặc định nhận là giá trị false: 0, "", null, NaN, undefined, false
console.log(1 && 2 && null && 3);

console.log(0 || "" || null || undefined);

// Câu lệnh điều kiện rẽ nhánh
// 1. if : Sử dụng trong trường hợp có 1 điều kiện duy nhất
// if (điều_kiện){
//     // Xử lý logic nghiệp vụ cho điều kiện đúng 
// }
let myAge = 18
if (myAge > 18){
    console.log("Đủ điều kiện thi bằng lái xe"); 
}

// 2. if - else: 
// if (điều_kiện_đúng){
//     // Xử lý logic cho điều kiện đúng
// } else {
//     // Xử lý logic cho điều kiện sai
// }
if (myAge > 18){
    console.log("Đủ điều kiện thi bằng lái xe"); 
} else {
    console.log("Không đủ điều kiện thi bằng lái xe");
}

// Kiểm tra số chẵn và số lẻ
const myNumber = 15
if (myNumber % 2 === 0){
    console.log(`${myNumber} là số chẵn`);
} else {
    console.log(`${myNumber} là số lẻ`);
}

// if - else if - else: Chương trình có từ 2 điều kiện trở lên và điều kiện nằm trong khoảng
// if (điều_kiện_đúng_1){
//     // Xử lý logic đúng
// } else if (điều_kiện_đúng_2){
//     // Xử lý logic đúng
// } else if (điều_kiện_đúng_3){
//     // Xử lý logic đúng
// } else {
//     // Xử lý logic sai
// }

// Dựa vào điểm trung bình để xét học lực
// 9.0 -> 10 : Xuất sắc
// 8.0 -> 8.9: Giỏi
// 6.5 -> 7.9: Khá
// 5.0 -> 6.4: Trung bình
// 0 -> 4.9: Yếu
const avgScore = 6.8

if (avgScore < 0 || avgScore > 10){
    console.log("Điểm không hợp lệ");
} else if (avgScore >=9 && avgScore <= 10){
    console.log("Học lực xuất sắc");   
} else if (avgScore >=8 && avgScore <= 8.9){
    console.log("Học lực giỏi");
} else if (avgScore >= 6.5 && avgScore <= 7.9){
    console.log("Học lực khá");
} else if (avgScore >= 5 && avgScore <= 6.4){
    console.log("Học lực trung bình");
} else {
    console.log("Học lực yếu");  
}

// witch - case: Dùng khi có từ 2 điều kiện trở lên, và điều kiện là 1 giá trị cụ thể
// Cho số tháng, từ số hãy in ra tháng đó. Ví dụ cho month = 10 thì in ra "Đây là tháng 10"
let month = "12"
switch (month) {
    case 1:
        console.log("Đây là tháng 1"); 
        break;
    case 2:
        console.log("Đây là tháng 2"); 
        break;
    case 3:
        console.log("Đây là tháng 3"); 
        break;
    case 4:
        console.log("Đây là tháng 4"); 
        break;
    case 5:
        console.log("Đây là tháng 5"); 
        break;
    case 6:
        console.log("Đây là tháng 6"); 
        break;
    case 7:
        console.log("Đây là tháng 7"); 
        break;
    case 8:
        console.log("Đây là tháng 8"); 
        break;
    case 9:
        console.log("Đây là tháng 9"); 
        break;
    case 10:
        console.log("Đây là tháng 10"); 
        break;
    case 11:
        console.log("Đây là tháng 11"); 
        break;
    case 12:
        console.log("Đây là tháng 12"); 
        break;

    default:
        console.log("Tháng nhập vào không hợp lệ"); 
        break;
}

// Cho mã trạng đơn hàng, hãy dựa vào đó để in ra giá trị
// PENDING => Chờ xác nhận
// CONFIMDED => Đã xác nhận
// IN_TRANSIT => Đang vận chuyển
// DELIVERED => Đã giao hàng
let statusCode = "PENDING"
switch (statusCode) {
    case "PENDING":
        console.log("Chờ xác nhận");     
        break;
    case "CONFIMDED":
        console.log("Đã xác nhận");
        break;
    case "IN_TRANSIT":
        console.log("Đang vận chuyển");
        break;
    case "DELIVERED":
        console.log("Đã giao hàng");
        break;
    default:
        console.log("Trạng thái không hợp lệ");     
        break;
}