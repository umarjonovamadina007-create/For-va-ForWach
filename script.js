// console.log("salaom");
// console.log("salaom");
// console.log("salaom");
// console.log("salaom");
// console.log("salaom");


// for (let i = 0; i <= 6; i++) {
//     console.log(i);
// }

// let cars = ["captiva", "mers", "BMW", "malibu", "BYD"]

// for (let i =0; i < cars.length; i++) {
//     console.log(cars[i] + `${i + 1} - mashina`);
// }

// // console.log(cars[0]);

// console.log(cars[1]);
// console.log(cars[2]);
// console.log(cars[3]);
// console.log(cars[4]);
// console.log(cars[5]);


// let numbers = [10, 20, 15, 13, 17, 101, 100]; // [100, 400, 225, 169,]
// let number = []


//  for( let i = 0; i < numbers.length; i++) {
//  number.push(numbers[i] ** 2);
//  }

//  console.log(number);

//     if (numbers[i] % 2 === 0) {
//         console.log(numbers[i] + " - juft son"); 
//     } else {
//         console.log(numbers[i] + " - toq son");
//     }
// }

// let ismlar = ["Ziyod", "Firdavs", "Xurshid", "Gulchapchap"];
// console.log(ismlar)

// let yangiIsmlar =[]

// for (let i = 0; i < ismlar.length; i++) {
//   yangiIsmlar.push(ismlar[i] + "jon")
// }

// console.log(yangiIsmlar)



let odamlar = [
  { firstname: "Ali", age: 20 
    
  },
  { firstname: "Salim", age: 18 

  },
  { firstname: "Toshmat", age: 22 

  },
  { firstname: "Vali", age: 17 

  },
  { firstname: "G'ani", age: 15 

  }
];

let kattalar = odamlar.filter(o => o.age >= 18);
let kichiklar = odamlar.filter(o => o.age < 18);

console.log("18 va kattalar:", kattalar);
console.log("18 dan kichiklar:", kichiklar);