//1. lấy một phần tử cần thiết
// import { myVar } from "./named.js";
// console.log(myVar);

//2. lấy một số phần tử cần thiết
// import { myVar, myFunction } from "./named.js";
// console.log(myVar);
// myFunction()

//3. lấy tất cả 
import * as name from "./named.js"
import df2 from "./named.js"
console.log(name.myVar);
name.myFunction()
console.log(name.df2); //undefined  (vì import * không lấy được export default nên cần phải import riêng biến default)

console.log(df2);

//4. import default
// import df from "./default.js";
// console.log(df);

import total from "./default.js";
console.log(total(3, 4));


//5. Đổi tên khi import
//5.1. import default: có thể đặt tên tuỳ ý
import df from "./default.js";
console.log(df(3, 4));

//5.2 import named: đặt tên với as
import { myVar as tenMoi } from "./named.js";
console.log(tenMoi);
