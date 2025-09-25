let age = 19;

if (age >= 20) {
  console.log("成人です");
} else {
  console.log("未成年です");
}

// 「ある数字が偶数か奇数かを判定」するコードを書く

let num = 9;

if (num % 2 === 0) {
  console.log("偶数");
} else {
  console.log("奇数");
}


// 偶数・奇数判定アプリ
function checkEvenOdd() {
  // 入力値を取得
  let input = document.getElementById("numInput").value;

  // 空欄チェック
  if (input.trim() === "") {
    document.getElementById("result").innerHTML = "数字を入力してください！";
    return; // ここで処理を止める
  }

  // 数値に変換
  let num = Number(input);

  // 数字かどうかを判定
  if (isNaN(num)) {
    document.getElementById("result").innerHTML = "数字を入力してください！";
  } else if (num % 2 === 0) {
    document.getElementById("result").innerHTML = num + " は 偶数 です ✅";
  } else {
    document.getElementById("result").innerHTML = num + " は 奇数 です ✅";
  }
}

// 「点数が80以上なら合格、50以上なら追試、それ未満は不合格」と表示するコードを書く

let score = 50;

if (score >= 80) {
    console.log("合格");
} else if (score >= 50) {
    console.log("追試");
} else {
    console.log("不合格");
}
// if文　1回だけ
for (let i = 1; i <= 5; i++) {
  console.log("こんにちは " + i + "回目");
}
// while文　0になるまで繰り返す
let count = 1;
while (count <= 5) {
  console.log("こんにちは " + count + "回目");
  count++;
}

// 1から10までの数字を出力する
for (let i = 1; i <= 10; i++) {
  console.log(i);
}

// カウンター変数を初期化
let i = 1;

// iが10以下の間、ループを繰り返す
while (i <= 10) {
  // 現在のiの値をコンソールに表示
  console.log(i);
  // iの値を1増やす
  i++; 
}

// 1から100までの偶数の合計を出す
let sum = 0;
for (let i = 1; i <= 100; i++) {
    if (i % 2 === 0) {
        sum += i;
    }
}
console.log(sum);

let sum1 = 0;
let a = 1;
while (a <= 100) {
    if (a % 2 === 0) {
        sum1 += a;
    }
    a++;
}
console.log(sum1);

// じゃんけんアプリ
function play(userChoice) {
  // コンピュータの手をランダムに決める
  const choices = ["グー", "チョキ", "パー"];
  const computerChoice = choices[Math.floor(Math.random() * 3)];

  let result = "あなた: " + userChoice + " / コンピュータ: " + computerChoice + "<br>";

  // 勝敗判定
  if (userChoice === computerChoice) {
    result += "結果: あいこです！";
  } else if (
    (userChoice === "グー" && computerChoice === "チョキ") ||
    (userChoice === "チョキ" && computerChoice === "パー") ||
    (userChoice === "パー" && computerChoice === "グー")
  ) {
    result += "結果: あなたの勝ち！🎉";
  } else {
    result += "結果: コンピュータの勝ち💻";
  }

  // 画面に表示
  document.getElementById("result3").innerHTML = result;
}

