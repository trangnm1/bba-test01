function findPairsDivisibleBy17(){
let total = 0;
let count = 0
for(let i =0; i<=100; i++){
for(j=0;j<=100;j++){
    total = i + j;
    if (total %17 ==0){
        console.log("("+i,j+")" + "="+ total);
        count = count + 1;
    }
}
}
console.log("Tổng cộng: ",count + " " + "cặp")

}

findPairsDivisibleBy17();

//cho vào 1 mảng
//thêm 1 mảng đảo ngược
//nếu value mang1 != value mang 2 && key == value => count