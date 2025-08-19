//Call Back Function
let aa = function() {
  console.log(`Hi....`);
}

const bb = (n1, n2) => n1 * n2

function dti(a, b, c, d){
    a()
    console.log(`ผลคูณ คือ ${b(10, 20)}`);
    console.log(`สวัสดี คือ ${c}`);
    d(`Wow`, `Woo`, 100)
}

dti(aa(), bb, `สมชาย`, (x, y, z) => console.log(`${x} ${y} ${z}`))