// 1,2 TASK

const expense1 = {
  title: "nuoma",
  cost: 300,
  id: "pirmas",
};
const expense2 = {
  title: "maistas",
  cost: 100,
  id: "antras",
};
const expense3 = {
  title: "kuras",
  cost: 150,
  id: "trecias",
};

// 3 TASK

console.log(expense1.title);

// 4 TASK

const expenses = [];

// 5 TASK

expenses.push(expense1);
expenses.push(expense2);
expenses.push(expense3);

// 6 TASK

console.log(expenses[1].title);

// 7 TASK

console.log(expenses[expenses.length - 1]);

// 8 TASK

const expenseArrayExample = [];

const functionAddToArray = (ExampleObject) => {
  expenseArrayExample.push(ExampleObject);

  return expenseArrayExample;
};

functionAddToArray({ title: "phone plan", cost: 50, id: "first" });
functionAddToArray({ title: "kitchen utensils", cost: 30, id: "second" });
functionAddToArray({ title: "onlytitle" });
functionAddToArray({ cost: 200 });
functionAddToArray({ cost: 300 });
functionAddToArray({ title: "kitchen utensils", cost: 30, id: "second" });
functionAddToArray({ title: "onlytitle" });
functionAddToArray({ title: "kitchen utensils", cost: 30, id: "second" });

console.log(expenseArrayExample);
console.log(expenseArrayExample[1].title);

// 9 TASK

const arrayLength = (ArrayInQuestion) => {
  return ArrayInQuestion.length;
};

console.log(arrayLength(expenseArrayExample));

// 10 TASK

const arrayLengthPaint = (ArrayInQuestion) => {
  for (let i = 0; i < ArrayInQuestion.length; i++) {
    console.log("#####");
  }
};

arrayLengthPaint(expenseArrayExample);

// 11 TASK

const arrayMiddleMember = (ArrayInQuestion) => {
  if (ArrayInQuestion.length % 2 === 0) {
    console.log("Since there is no middle in the array I will print two middle members:");
    console.log(ArrayInQuestion[ArrayInQuestion.length / 2 - 1]);
    console.log(ArrayInQuestion[ArrayInQuestion.length / 2]);
  } else {
    console.log(ArrayInQuestion[Math.floor(ArrayInQuestion.length / 2)]);
  }
};

arrayMiddleMember(expenseArrayExample);

// 12 TASK

const functionAddToArrayWithValidation = (ExampleObject) => {
  if ("title" in ExampleObject && "cost" in ExampleObject && "id" in ExampleObject) {
    expenseArrayExample.push(ExampleObject);
    return expenseArrayExample;
  } else {
    console.log("ERROR WRONG FORMAT");
  }
};

functionAddToArrayWithValidation({ title: "newTestSubject", cost: 1000000, id: "last" });
console.log(expenseArrayExample);
functionAddToArrayWithValidation({ cost: 300 });
console.log(expenseArrayExample);
