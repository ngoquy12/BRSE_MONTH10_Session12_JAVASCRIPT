
// Vòng lặp biết trước được số lần lặp (for)
// In ra dãy số từ 1 đến 10
for (let index = 1; index <= 10; index++){
    console.log(index);
}

// In ra dãy số từ 5 đến 99
for (let index = 5; index < 100; index++){
    console.log(index);
}

// Tính tổng các số từ 1 đến 10
let total = 0;
for (let index = 1; index <=10; index++){
    // Cứ mỗi lần duyệt qua thì sẽ tiến hành cộng dồn vào trong biến total
    total = total + index
    console.log(`Khi index = ${index} thì total = ${total}`);
}

console.log("Tổng của total là: ", total);

// In ra các số chẵn trong khoảng từ 1 đến 10
for (let index = 2; index <= 10; index += 2){
    console.log(index);
}

// Từ khóa break và continue
// In ra các số từ 1 đến 10, khi gặp số 3 thì sẽ dừng lại
for (let index = 1; index <= 10; index++){
    console.log(index);
    
    if (index === 3){
        // Thoát ra khỏi vòng lặp 1 cách đột ngột
        break
    }
}

// In ra các số từ 1 đến 10, tuy nhiên bỏ qua việc in ra số 5
for (let index = 1; index <= 10; index++){
    
    if (index === 5){
        // Bỏ qua bước in ra giá trị bằng 5
        continue
    }
    
    console.log(index);
}