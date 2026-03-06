// Print Right-Angled Star Triangle

function checkRightTringle(num){
    for(let j=1;j<=num;j++){
    let row =""
    for(let i=1; i<=j;i++){
        row = row +"*"
    }
    console.log(row);
    }
}
checkRightTringle(4)

// Print Inverted Right-Angled Triangle
function invertRightTringle(num){
    for(let j=num;j>=1;j--){
    let row =""
    for(let i=j; i>=1;i--){
        row = row +"*"
    }
    console.log(row);
    }
}
invertRightTringle(4)

//  Print Pyramid Pattern

function pyramidPattern(num){
    for(let i=1;i<=num;i++){
        let row ="";
        for(let j= num-i; j> 0;j--){
            row = row + " ";
        }
        for(let k = 1; k <=(2*i -1);k++){
            row = row + "*"
        }
        console.log(row);
    }
}
pyramidPattern(5)

// Inverted Pyramid

function invertedPyramid(num){
    for(let i = 1; i <= num; i++){
        let row = "";
        for(let j = 1; j <= i - 1; j++){
            row += " ";
        }
        for(let k = 1; k < 2 * (num - i) + 1; k++){
            row += "*";
        }
        console.log(row);
    }
}
invertedPyramid(5);

let n = 5;
for (let i = n; i >= 1; i--) {
    let row = ""
for (let j = n - i; j > 0; j--) {
row +=" ";
}
for (let k = 1; k <= (2 * i - 1); k++) {
 row +="*"
}
console.log(row);
}







// Split Number into Digits
let arr =[];
let num =12345;
 while(num>0){
    let digit = Math.floor(num%10);
    arr.push(digit);
     num = Math.floor(num/10);
 }
 let newArrr = arr.reverse();
console.log(newArrr);


// Remove the Decimal Point Mathematically

let p = 12.34;
function removeDecimalPoints(p) {
    while(p%1 !== 0) {
        p = Number((p*10).toFixed(10));
    }
    return Math.floor(p);
}

console.log(removeDecimalPoints(n));

// Separate Whole and Fractional Parts of a Number

function seperatedByWholeAndFractional(num){
    let whole = Math.floor(num);
    let fractional = Number(num - whole).toFixed(10);
    return {whole, fractional};
}

console.log(seperatedByWholeAndFractional(12.75))

// Count Whole and Fractional Digits Separately

function wholeNumber(n){
    let count = 0;
    while(n!== 0){
        count ++;
        n = Math.floor(n/10);
    }
    return count;
}
console.log(wholeNumber(1234))

function fractionalNum(n){
    let count =0;
    while(n%1 !== 0){
        count ++;
        n = Number(n*10).toFixed(10)
    }
    return count ;
}

console.log(fractionalNum(12.98765))


// Split Number into Digits
let arrr =[];
let nummm =12345;
 while(nummm>0){
    let digit = Math.floor(nummm%10);
    arrr.push(digit);
     nummm = Math.floor(nummm/10);
 }
 let newArr = arrr.reverse();
console.log(newArr);


//  Reverse a Number

function reverseNumber(num){
    let reverseNumber = 0;
    let temp = num;
    while(num >0){
        let digit = Math.floor(num%10);
        reverseNumber = reverseNumber * 10 + digit;
        num = Math.floor(num/10);
    }
    if(reverseNumber ===temp){
        console.log("Number is reverse:", reverseNumber);
    }
    else{
        console.log("Number is not reverse:", reverseNumber);
    
    }
}

console.log(reverseNumber(515))



// Palindrom Number
function armstrongNumber(num){
    let sum = 0;
    let temp = num;
    while(num >0){
        let digit = Math.floor(num%10);
        sum = sum + digit ** 3;
        num = Math.floor(num/10);
    }
    if(sum ===temp){
        console.log("Number is Armstrong:");
    }
    else{
        console.log("Number is not Armstrong:");
    
    }
}
armstrongNumber(153)

console.log(armstrongNumber(153))

// Check if a Number is Prime

function isPrimeNum(num){
    if(num === 1 || num === 0 ){
        return num;
    }
    for(let i=2; i<= Math.sqrt(num); i++){
        if(num%i === 0){
           return false;
        }
    }
    return true;

}

function isAllPrime(n){
    for(let i =2;  i<=n; i++){
        if(isPrimeNum(i)){
        console.log(i)
        }
    }
}
console.log(isAllPrime(100))
console.log(isPrimeNum(25))
console.log(isPrimeNum(5))


// fibonacci series

function fibonacciNumber(n){
    let a = 0;
    let b = 1;
    for(let i = 0; i < n; i++){
        console.log(a)
            let next = a + b;
            a = b;
            b = next;

    }
}
fibonacciNumber(5)


function fibonacciNumber(n){
    if(n == 0 || n == 1){
        return n;
    }
    return fibonacciNumber(n-1) + fibonacciNumber(n-2);
}

for (let i = 0; i < 10; i++) {
  console.log(fibonacciNumber(i));
}


// find vowels count in string

function findCountInVowels(str){
    let count = 0;
    let arr=["a", "e" ,"i", "o", "u"];
    for(let char of str){
        if(arr.includes(char.toLowerCase())){
             count++;   
        }
    }
    return count;
}

console.log(findCountInVowels("Hello ERGO"))



// Custom Map
Array.prototype.customMap = function(callback){
    let res =[];
    for(let i=0;i<this.length;i++){
        res.push(callback(this[i], this));
    }
    return res;
}

let nums = [1,2,3,4,5];
let  doubled= nums.customMap(function(num){
    return num *2;
})
console.log(doubled)

//Custom Filter
Array.prototype.customFilter = function(callback){
    let res =[];
   for(let i=0; i<this.length;i++){
     if(i in this){
        if(callback.call(this.Arg, this[i], i, this)){
            res.push(this[i]);
        }
     }
   }
   return res;
}
let numss =[2,5,7,8,9,80,34]
let eventNums = numss.customFilter(function(num){
    return num%2==0;
})
console.log(eventNums)

