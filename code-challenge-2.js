let nums = [2, -1, 2, 1, -2, 3];
let k = 3;
let M = 2;

let arraysObj = {};
let arraysIndex = 0;
let index = 0;
let subArray = []

function sum() {
    if (index > nums.length || nums[index] > M) {
        index++;
        return
    };

    if (subArray.reduce((a, b) => a + b, 0) === k) {
        arraysObj[arraysIndex] = subArray;
        arraysIndex++;
        subArray = [];
        index--;
        return;
    };


    subArray.push(nums[index]);
    index++;
    sum();
    subArray.pop();
}

function sumWrapper() {
    if (index < nums.length - 1) {
        sum();
        sumWrapper();
    }

    return arraysObj;
};
    

const lastVersionOfArr = sumWrapper();

Object.values(lastVersionOfArr).forEach(item => console.log(item));
