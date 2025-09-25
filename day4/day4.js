// 関数の宣言
function greet() {
  console.log("こんにちは！");
}

// 関数の呼び出し
greet(); // => こんにちは！

function greet(name) {
  console.log("こんにちは " + name + "さん");
}

greet("石田"); // => こんにちは 石田さん

// function add(a, b) {
//   return a + b;
// }

// let sum = add(5, 3);
// console.log(sum); // => 8

// 関数式
const add = function(a, b) {
  return a + b;
};

// アロー関数
const addArrow = (a, b) => {
  return a + b;
};

console.log(addArrow(2, 3)); // => 5

// 2つの数字を受け取り、掛け算の結果を返す関数
// const multiply = (a, b) => {
//     return a * b;
// }

// console.log(multiply(2, 3));
const multiply = (a, b) => a * b;

console.log(multiply(2, 3)); // 6

// 名前を受け取り「こんにちは〇〇さん！」と返す関数
// const hello = (name) => {
//     return "こんにちは " + name + "さん";
// }
// console.log(hello("田中"));
// テンプレートリテラル
const hello = (name) => {
  return `こんにちは ${name}さん`;
}

console.log(hello("田中")); // こんにちは 田中さん

// 身長(cm)と体重(kg)を受け取り、BMIを返す関数

// BMI計算式：体重 / (身長/100 * 身長/100)

const bmi = (height, weight) => {
    return weight / (height / 100 * height / 100);
}

console.log(bmi(164, 52));

// 小数点を丸める（小数第2位まで表示)
console.log(bmi(164, 52).toFixed(2));

// テンプレートリテラルで文章にする
console.log(`BMIは${bmi(164, 52).toFixed(2)}です`);

// ① 足し算・引き算・掛け算・割り算をまとめた関数
const calc = (a, b) => {
  return {
    sum: a + b,
    sub: a - b,
    mul: a * b,
    div: a / b
  };
};

console.log(calc(10, 2));
// ② 税込み価格を計算する関数
const withTax = (price) => {
  return price * 1.1;
};

console.log(withTax(1000)); // 1100

// ③ 最小値・最大値を返す関数
const getMinMax = (arr) => {
  return {
    min: Math.min(...arr),
    max: Math.max(...arr)
  };
};

console.log(getMinMax([5, 8, 2, 10, 3]));
// { min: 2, max: 10 }


// ④ 点数判定の関数
const getScore = (score) => {
  if (score >= 80) {
    return "合格";
  } else if (score >= 50) {
    return "追試";
  } else {
    return "不合格";
  }
};

console.log(getScore(70));

// 総合課題：カフェの会計関数

// 引数で 商品価格の配列 を受け取る

// 合計金額を計算

// 税込金額（10%）を返す
// const checkout = (items) => {
//   let total = 0;
//   for (let i = 0; i < items.length; i++) {
//     total += items[i];
//   }
//   return total * 1.1;
// };

// console.log(checkout([500, 800, 1200])); // 2750

// const checkout = (items) => {
//   let total = 0;
//   for (const price of items) {
//     total += price;
//   }
//   return total * 1.1;
// };

// console.log(checkout([500, 800, 1200])); // 2750

// const checkout = (items) => {
//   const total = items.reduce((sum, price) => sum + price, 0);
//   return total * 1.1;
// };

// console.log(checkout([500, 800, 1200])); // 2750

// 500円以上の商品だけ合計 したい場合：
const items = [400, 800, 1200];
const total = items.reduce((sum, price) => {
  if (price >= 500) return sum + price;
  return sum;
}, 0);

console.log(total);




