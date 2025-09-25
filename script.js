///////////////////////
// 変数の宣言・代入
//////////////////////
let name = "石田";
const birthYear = 1985;

console.log(name);        // 石田
console.log(birthYear);   // 1985

name = "文子";             // 再代入OK
// birthYear = 1986;       // constは再代入NG → エラー確認

console.log(name);        // 文子
console.log(birthYear);   // 1985

//////////////////////
// 四則演算の練習
//////////////////////
let a = 10;
let b = 3;

console.log(a + b);  // 13
console.log(a - b);  // 7
console.log(a * b);  // 30
console.log(a / b);  // 3.3333...
console.log(a % b);  // 余りなので「１」

//////////////////////
// 文字列操作
//////////////////////
let firstName = "Ishida";
let lastName = "Fumiko";
console.log(firstName + " " + lastName);  // Ishida Fumiko
console.log(firstName + lastName);  // IshidaFumiko

//////////////////////
// 型の確認
//////////////////////
console.log(typeof a);         // number
console.log(typeof firstName); // string
console.log(typeof true);      // boolean

// 課題1：自分の名前と生年を変数に入れて、コンソールに「私は〇〇、年齢は〇〇歳です」と表示
let myName = "石田";
const myBirthYear = 1984;
let myAge = 2025 - myBirthYear;
console.log("私は" + myName + "、年齢は" + myAge + "歳です");

// 課題2：2つの数値を変数に入れ、合計・差・積・商を計算して表示
let num1 = 2;
let num2 = 3;
console.log(num1 + num2);
console.log(num1 - num2);
console.log(num1 * num2);
console.log(num1 / num2);
