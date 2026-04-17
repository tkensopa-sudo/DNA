const dnaPieces = ["A", "C", "G", "T"];
let myDNA = [];

for (let i = 0; i < 24; i++) {
  let letter1 = Math.floor(Math.random() * dnaPieces.length);
  let letter2 = Math.floor(Math.random() * dnaPieces.length);
  let letter3 = Math.floor(Math.random() * dnaPieces.length);
  // * dnaPieces.length = * 4 (ค่าที่ได้คือ 0-4)

  let string = dnaPieces[letter1] + dnaPieces[letter2] + dnaPieces[letter3];
  myDNA.push(string);
}

console.log(myDNA);