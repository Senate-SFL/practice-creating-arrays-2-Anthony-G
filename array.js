let myArray = Array(7).fill("Hello");
console.log(myArray);

let myNewArray = myArray.fill("Hi", 2, 5);
console.log(myNewArray);

let forArray = Array(5);
for (let i = 0; i < forArray.length; i++) {
    forArray[i] = i * 10;
}

console.log(forArray);
