//3. no parameter, have return
function showHello(){
    console.log(`Wow Wow wow......`)
    return `Hello..`
}
console.log(showHello())

//4. have parameter, have return
function calSquareArea(widths, lenghts){
    return widths * lenghts
}
console.log(`พื้นที่สี่เหลี่ยมกว้าง 100 ยาว 50 มีพื้นที่เป็น ${calSquareArea(100, 50)}`)