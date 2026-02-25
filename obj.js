//let obj={
//    name:"Yash",
//    age: 19,
//    city:"nagpur",
//
//
//}
// for (let key in obj){
//    console.log(key ,obj[key])   
//

//var h1 = document.querySelector("h1");
//h1.innerHTML = "haha";
//
//var box = document.querySelector("#box");
//box.style.color = "lightblue";

var btn = document.querySelector('button');
var box = document.querySelector('#box');

btn.addEventListener('click', function () {
    var c1 = Math.floor(Math.random() * 256);
    var c2 = Math.floor(Math.random() * 256);
    var c3 = Math.floor(Math.random() * 256);

    box.style.backgroundColor = `rgb(${c1}, ${c2}, ${c3})`;
});