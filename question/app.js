//Q1
let age = 28;
let nickname ="あい";
let greet = '私のニックネームは' + nickname + 'です。年齢は' + age + 'です。';
console.log(greet)

//Q2
let language = [
  'JavaScript',
  'PHP',
  'Ruby',
  'Python',
  'Go'
];
console.log(`私の好きな言語は${language[0]}です。次は${language[1]}を勉強してみたいです。`)


//Q3
let user = {
  name: 'John',
  age: 26,
  bloodType: 'A',
  favorite: 'card',
};

console.log(user.age);


//Q4
let playerList = [
  {
    name: 'John',
    age: 26,
    favorites: ['Card Game', 'Basket Ball', 'Programming'],
  },
  {
    name: 'Bob',
    age: 33,
    favorites: ['Tinder', 'The Legend of Zelda'],
  },
  {
    name: 'Michael',
    age: 22,
    favorites: ['Football', 'Smash Bros.'],
  },
];


console.log(playerList[1].favorites[1]);

//Q5
let total = 26 + 33 + 22;
let average = total / playerList.length;
console.log(average)


//Q6
function sayHello() {
  console.log('Hello');
}
sayHello();

let sayWorld = function() {
  console.log('World');
};

sayWorld();

//Q7
user.birthday = '2000-09-27';
console.log(user.birthday);


user.sayHello = function() {
  console.log('Hello！');
};
user.sayHello();


//Q8
let calc = {};

calc.add = function(x, y) {
  console.log(x + y);
};
calc.add(3, 4);


calc.subtract = function(x, y) {
  console.log(x - y);
};
calc.subtract(15, 5);

calc.multiply = function(x, y) {
  console.log(x * y);
};
calc.multiply(7, 7);


calc.divide = function(x, y) {
  console.log(x / y);
};
calc.divide(25, 5);

//Q9
function remainder(x, y) {// 仮引数
  return x % y;
}

let a = 5;
let b = 3;

console.log(a + ' を ' + b + ' で割った余りは ' + remainder(a, b) + ' です。');// 実引数



//Q10

// xは関数fooの中で宣言されたため、外ではxに参照することができないからです
// xはfooのスコープ内でのみ有効です。


//Q1
let random = Math.random()*10;
console.log(Math.floor(random));

//Q2
setTimeout(function() {
  console.log('Hello World');
}, 3000);

//Q2-2
function printName(firstName, func) {
  console.log(func(firstName));
}

// const addIntro = (name) => '私の名前は' + name + 'です。';

function addIntro (name) {
  return '私の名前は' + name + 'です。';
};

printName('愛', addIntro); // コールバック関数

// printName('愛', addIntro()); // かえりち（string）

//Q3
let num = 6;

if (num > 0) {
  console.log('num is greater than 0');
} else if (num < 0) {
  console.log('num is less than 0');
} else {
  console.log('num is 0');
}


//Q4
let numbers = [];

for (let i = 0; i < 100; i++) {
  numbers.push(i);
}

console.log(numbers);


//Q5
let mixed = [4, '2', 5, '8', '9', 0, 1];

for (let i = 0; i < mixed.length; i++) {
  let value = mixed[i];

  if (typeof value === 'number') {
    if (value % 2 === 0) {
      console.log(value + ' => even');
    } else {
      console.log(value + ' => odd');
    }
  } else {
    console.log(value + ' => not number');
  }
}
