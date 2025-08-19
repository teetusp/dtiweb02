var data1 = 10 //Global
data1 = 20
let data2 = 50 // Local
data2 = 60
const data3 = 100 //Local
//data3 = 200

console.log(data1)
console.log(data2)
console.log(data3)
{
    let data4 = 300
    console.log(data4)
}