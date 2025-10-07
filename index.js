function removeEven(arr) {
    return arr.filter(function(num) {
        return num % 2 !== 0;
    });
}

let inputArray1 = [1, 2, 4, 5, 10, 6, 3];
let outputarray = removeEven(inputArray1);
console.log(outputarray);

function removeDuplicates(arr) {
    return Array.from(new Set(arr));
}

let inputArray2 = [1, 2, 3, 4, 4, 5];
let outputArray = removeDuplicates(inputArray2);
console.log(outputArray);

function check(arr, num) {
    return arr.includes(num);
}

console.log(check([1, 2, 3, 4, 5], 3));    //true
console.log(check([1, 1, 2, 1, 1], 3));    //false
console.log(check([5, 5, 5, 6], 5));       //true
console.log(check([], 5));                 //false

function numObj(arr) {
    return arr.map(function(num) {
        let obj = {};
        obj[num.toString()] = String.fromCharCode(num);
        return obj;
    });
}

// Test the numObj function with the examples from your assignment
console.log(numObj([118, 117, 120])); // [{'118':'v'}, {'117':'u'}, {'120':'x'}]
console.log(numObj([101, 121, 110, 113, 103])); // [{'101':'e'}, {'121':'y'}, {'110':'n'}, {'113':'q'}, {'103':'g'}]