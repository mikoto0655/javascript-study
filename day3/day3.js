// 1〜100までの和を計算する
let sum = 0;

for (let i = 1; i <= 100; i++) {
    sum += i;
}

console.log("1〜100までの和は " + sum + " です");

// for文　1から10まで
for (let i = 1; i <= 10; i++) {
  console.log(i);
}

// while文　aが10になるまで
let a = 1;
while (a <= 10) {
  console.log(a);
  a++;
}

// 偶数だけ出力

// 3の倍数のときに「Fizz」と表示

for (let i = 1; i <= 20; i++) {
  if (i % 3 === 0) {
    console.log("Fizz");
  } else {
    console.log(i);
  }
}

// 1から100までの奇数の合計を求める
let suma = 0;
for (let i = 1; i <= 100; i += 2) { // 奇数だけループ
  suma += i;
}
console.log(suma); // 2500

let sumb = 0;
for(let i = 1; i <= 100; i++) {
  if (i % 2 === 1) {
    sumb += i;
  }
}
console.log("1から100までの奇数の合計は " + sumb + " です");

// 1から50までの数で「偶数のときは偶数！、奇数のときは奇数！」と表示する

for (let i = 1; i <= 50; i++) {
  if (i % 2 === 0) {
    console.log("偶数！");
  } else {
    console.log("奇数！");
  }
}

// 九九（1〜9×1〜9）をfor文で出力する

for (let i = 1; i <= 9; i++) {
  for (let j = 1; j <= 9; j++) {
    console.log(i + " × " + j + " = " + (i * j));
  }
}