
let playerName = "Mario";
let currentLives = 3;
const cointLevel = {
    level1: 25,
    level2: 30,
    level3: 40
};
let coinTotal = 0;
let coinAverage = 0;
let coinRemainder = 0;
let coinLength = (Object.keys(cointLevel).length);

for (let total in cointLevel) {
    coinTotal = coinTotal + cointLevel[total];
}
coinAverage = coinTotal / coinLength;
coinRemainder = coinTotal % coinLength;

console.log("Tổng coin của 3 level là: ", coinTotal);
console.log("Trung bình coin của 3 level là: ", coinAverage);
console.log("Số coin dư là: ", coinRemainder);
