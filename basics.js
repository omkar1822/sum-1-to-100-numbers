let numbers = [];
let sum = 0;
for (let i = 1; i <= 100; i++) {
    numbers.push(i);
}
for (let i = 0; i < numbers.length; i++) {
    sum = sum + numbers[i];

}
console.log("1 to 100 sum=" + sum);
