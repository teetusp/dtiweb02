//Expression Function
//1.Anonymous Function
const dti01 = function(){
    console.log(`Hi......`)
    console.log(`Hey.....`)
}
dti01()
console.log(dti01(100, 200))

//2.Arrow Function
const dti02 = () => {
    console.log(`Hi......`)
    console.log(`Hey.....`)
};
dti02()

let dti04 = (n1, n2) => {
    return n1 + n2;
}
console.log(dti04(111, 2))