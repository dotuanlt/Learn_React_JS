//Cách 1: khai báo hàm, biến, class rồi export
// const myVar = 1000;
 
// function myFunction() {
//     console.log("Xin chào đây là hàm");
// }

// export {myVar, myFunction};

//Cách 2: Export tại nơi khai báo
export const myVar = 1000;
 
export function myFunction() {
    console.log("Xin chào đây là hàm");
}

let df2 = "Đây là export default 2 trong named.js"
export default df2;