let totalCounter = 0;
let nums = [1, 3, 5];


function getNums(sum) {
  if (sum === 28) {
    totalCounter+= 1;
  }
  if (sum > 28) {
    return;
  }

  for (let i = 0; i < nums.length; i++) {
    getNums(sum + nums[i]);
  }

  return totalCounter;
}

console.log(`Max combination is: ${getNums(0)}`);
