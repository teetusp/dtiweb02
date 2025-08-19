//Arrow Function
//กรณีมี 1 parameter
const dtiA = yourname =>{
    console.log(`สวัสดี ${yourname}`);
}

//กรณีคำสั่งการทำงานมีคำสั่งเดียว ไม่มี return ไม่ต้องอยู่ใน ( ) ก็ได้
const dtiB = yourname => console.log(`สวัสดี ${yourname}`);

//กรณีคำสั่งการทำงานมีคำสั่งเดียว และเป็น return 
// ไม่ต้องอยู่ใน ( ) ก็ได้ และต้องเขียน return ลงไป
const dtiC = radius => {
    return 3.14 * radius * radius  
}  

const dtiD = radius => 3.14 * radius * radius