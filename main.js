import lib from "./math.js";

const { dgreeToRadian } = lib;

function main() {
  let a = dgreeToRadian(parseFloat('2.5'));
  console.log(a);
}

main();