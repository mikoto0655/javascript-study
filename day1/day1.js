// 変数と定数
let name = "清田ももこ";
const birthYear = 1985;
let isStudent = true;

// 年齢を計算
let currentYear = 2025;
let age = currentYear - birthYear;

// 文字列結合
let message = "私は " + name + "、年齢は " + age + " 歳です。";

// ブラウザに表示
// document.getElementById("info").textContent = message;

// // 四則演算の結果も追加表示
// let a = 10;
// let b = 3;
// let calcMessage = "a+b=" + (a+b) + ", a-b=" + (a-b) + ", a*b=" + (a*b) + ", a/b=" + (a/b) + ", a%b=" + (a%b);
// document.getElementById("info").textContent += "\n" + calcMessage;

// 型チェック情報を追加
message += "\n\n【型チェック】";
message += "\nname の型: " + typeof name;
message += "\nbirthYear の型: " + typeof birthYear;
message += "\nisStudent の型: " + typeof isStudent;

// ブラウザに表示（改行を <br> に変換）
document.getElementById("info").innerHTML = message.replace(/\n/g, "<br>");
