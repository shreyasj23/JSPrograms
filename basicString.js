//  checkVowels
const arr= ["a","e", "i", "o","u"];

function checkVowels(char){
    if(arr.includes(char.toLowerCase())){
        return "vowels"
    }
    return " no vowels"
}

console.log(checkVowels("a"))
console.log(checkVowels("I"))

// Leap YEAR

function isLeapYear(year){
    if(year%400 === 0 ||( year%4 === 0 && year%100 !== 0)){
        return `year is leap: ${year}`;
    }
    return "Not leap Year"
}
console.log(isLeapYear(1997))
console.log(isLeapYear(2000))

// Reverse String

function reverseString(str){
    let reverseStr = "";
    for(let i= str.length-1; i>=0;i--){
        reverseStr+=str[i];
    }
    return reverseStr;
}

console.log(reverseString("abcde"))

// ️ Check if a String is a Palindrome

function checkPalindromeString(str){
    let leftIndex =0;
    let rightIndex = str.length-1;
    while(leftIndex< rightIndex){
        if(str[leftIndex] !== str[rightIndex]) return false;
        leftIndex ++;
        rightIndex --;
    }
    return true;
}

console.log(checkPalindromeString("abcba"))


// Count Frequency of Character

function checkFrequncyChar(str){
    let count =0;
    for(let char of str){
        count ++;
    }
    return count;
}
console.log(checkFrequncyChar("abcdeg"))


// Find the Most Frequent Character in a String

function mostFrequncyChar(str){
    let maxCharCount ={};
    for(let char of str){
        if(maxCharCount[char]){
            maxCharCount[char]++;
        }
        else{
            maxCharCount[char] =1;;
        }
    }
     return maxCharCount;


//Find the character with the highest count
let maxCount =0;
let maxChar =''
for(let char in maxCharCount ){
    if(maxCharCount[char] > maxCount){
        maxCount = maxCharCount[char]++;
        maxChar = char;
    }
}
return maxChar;
}
console.log(mostFrequncyChar("hello ergooooo"))

// find two string are anagrams
// same characters with identical frequencies


function checkAnagaram(str1,str2){
    if(str1.length !==str2.length) return false;
    const charCount ={};
    for(let char of str1){
        charCount[char] = (charCount[char] || 0) +1;
    }
    for(let char of str2){
        if(!charCount[char]){
            return false;
        }
        charCount[char]--;
    }
    return true;
}
console.log(checkAnagaram("helo", "leho"))


//  Find the First Non-Repeating Character

function nonRepeatChar(str){
    let charCount ={};
    for(let char of str){
        charCount[char] = ( charCount[char] || 0 ) + 1;
    }

    for(let char of str){
        if(charCount[char] === 1){
            return char;
        }
    }
    return null;
}

console.log(nonRepeatChar("shreyas"))

// Find if One String Is a Substring of Another 

function checkSubstring(mainStr, str1){
    return mainStr.includes(str1)
}

console.log(checkSubstring("ababababab", "ab"))

function isSubstring(mainStr, subStr){
    for(let i=0; i<= mainStr.length - subStr.length; i++){
        let match = true;
        for(let j =0; j<subStr.length; j++){
            if(mainStr[i+j] !== subStr[j]){
                match = false;
                break;
            }
        }
        if(match) return true; 
    }
    return false;
}
console.log(isSubstring("ababababab", "ab")) //true


// Manual Substring Search (Without Using indexOf)

function checkSubstring(mainStr, subStr){
    for(let i=0; i<= mainStr.length - subStr.length; i++){
        let match =true;
        for(let j =0; j< subStr.length; j++){
            if(mainStr[i+j] !== subStr[j]){
                match = false;
                break;
            }
        }
        if(match) return i;
    }
    return -1;
}

console.log(checkSubstring("abcder", "cdr")) ;

// Rotation
function isRotation(a, b) {
  if (a.length !== b.length) return false;
  a = a + a;

  for (let i = 0; i <= a.length - b.length; i++) {
    let match = true;

    for (let j = 0; j < b.length; j++) {
      if (a[i + j] !== b[j]) {
        match = false;
        break;
      }
    }
    if (match) return true;
  }

  return false;
}

console.log(isRotation("abcde", "cdeab"));




//max and min number

function maxAndminNumber(arrr){
    let min = arr[0];
    let max =arr[0];
    for(let i=0; i<=arr.length; i++){
        if(arr[i]> max){
            max = arr[i]
        }
        if(arr[i]< min){
            min = arr[i]
        }
    }
    return {max, min};
}
 let arrr =[1,2,45,6,7,89,444]
 console.log(maxAndminNumber(arrr))


// Reverse an Array (Manual Method Only)

function reverseArr(arr){
    let leftIndex =0;
    let rightIndex = arr.length -1;
   
        while(leftIndex < rightIndex){
            let temp = arr[leftIndex]
            arr[leftIndex] = arr[rightIndex];
            arr[rightIndex] = temp;
            leftIndex++;
            rightIndex--;
        }
     return arr;
}

console.log(reverseArr([1,2,3,4,5,6]))

let newArrr= [1,2,3,4,5,6];
console.log(newArrr.reverse()) 

// Check if an Array is Sorted (Ascending)

function isArraySorted(arr){
    for(let i=0;i<= arr.length;i++){
        if(arr[i]< arr[i-1]){
            return false;
        }
    }
    return  true;
}

console.log(isArraySorted([1,2,3,4,5,6]))

// Remove All Duplicates From an Array (Use filter method)

 let newArr= [1,2,3,4,5,6,5,6,7,3,3,5,22];
let res = newArr.filter((el, index) => newArr.indexOf(el) ===index);
console.log(res)


// Merge Two Arrays Without Using concat or spread

function mergeTwoArr(arr1,arr2){
    const newArr =[];
    for(let el of arr1){
        newArr.push(el);
    }
     for(let el of arr2){
        newArr.push(el);
    }
return newArr
}
console.log(mergeTwoArr([1,2,3,4,5,6], [3,4,5,7,8,9]))


//  Find Missing Number from Range 1 to N

function findMissingNumber(arr){
    let n= arr.length +1;
    let sum = (n*(n+1))/2;
    let actualSum = arr.reduce((acc, curr) =>  acc+curr, 0);
    return sum -actualSum;
}

console.log(findMissingNumber([1,3,4,5]))

// Move All Zeroes to End (Stable, O(n))


 function moveZeroAtEnd(arr){
    let pos = 0;
    for(let i=0;i<arr.length; i++){
        if(arr[i] !==0){
            arr[pos] = arr[i];
            pos++;
        }
    }
    while(pos < arr.length){
        arr[pos] = 0;
        pos++;
    }
    return arr;
 }

 console.log(moveZeroAtEnd([1,0,2,3,0,0,9,5,0,3,4,0]))