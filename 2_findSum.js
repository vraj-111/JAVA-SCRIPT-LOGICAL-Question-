// in this Logical Question This all Numbers are increament....

const num = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

const findSum = (num) => {
  let sum = 0;

  for (let i = 0; i < num.length; i++) {
    sum = num[i] + sum;
  }
  console.log(sum);
};

findSum(num);

// using loop method

const increament = (num) => {
  let sum1 = 0;

  for (let i of num) {
    sum1 += i;
  }

  console.log("total", sum1);
};

increament(num);
