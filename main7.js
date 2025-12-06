//1.1  push:
let todoListPushArr = [];
todoListPushArr.push('Bob');
todoListPushArr.push(23);
todoListPushArr.push('joi');
todoListPushArr.push('45');

console.log(todoListPushArr);

//1.2 push:
let userArr = [3, 2, 'gap'];

function pushArr(userArr, element){
      userArr.push(element);
       return userArr;
}
 console.log(pushArr([3, 2, 'gap', 5]));

//pop:

let popArray = ["Bob", "yava", 23,"метод:pop"];
popArray.pop();
console.log(popArray);

function funPop(popArray, element){
    popArray.pop();
   return popArray;
}
console.log(funPop(popArray));

//unshift:
let uHift = ["rai", 34, '2'];
uHift.unshift(25);

console.log(uHift);

function hiftArr(uHift, element){
    uHift.unshift(element);
    return uHift;

}
console.log(hiftArr(uHift, 4));*/

//shift:
 let globalMas = [12, 'javaScript', 'user', 2000, ];
 console.log(globalMas);
 //globalMas.shift();
 //console.log(globalMas);
 
 function funShift(globalMas){
    globalMas.shift();
    return globalMas;
 }
console.log(funShift(globalMas));

//isArray
console.log(Array.isArray('String')) 
console.log(Array.isArray('Number'))
console.log(Array.isArray([123]))
//fill:

let fillArey = new Array(12);//.fill(22)
fillArey.fill('java-script');
console.log(fillArey);

function fun_fill(fillArey){
    fillArey.fill('&', 5, 8);
    fillArey.fill('!', 1, 4);
    fillArey.fill('0', 10, 12)
    return fillArey;
}
console.log(fun_fill(fillArey));

//splice:

let spliceArey = new Array(20).splice(0, 15);
//spliceArey.splice(1, 9);
//spliceArey.splice(4, 6)
console.log(spliceArey);

function funSplice(spliceArey){
    spliceArey.splice(3, 7);
    return spliceArey;
}
console.log(funSplice(spliceArey));


//reverse:
let reverseArr = ['java-script', 23, 'Bobi', '17'];
 //reverseArr.reverse();
console.log(reverseArr);

function reverseFunc(reverseArr){
     reverseArr.unshift('amazon');
    reverseArr.reverse();
    return reverseArr;
}
console.log(reverseFunc(reverseArr));*/

//concat:
let firstArr = [12, 3, 5,7];
let secondArr = [10, 4, 6, 8];
 //firstArr = firstArr.concat(secondArr);
 //console.log(firstArr);


 function contCant(fillArey, secondArr){
    fillArey = fillArey.concat(secondArr);
    return fillArey;
 }
 console.log(contCant(firstArr, secondArr));

 //includes:

 let firstIncluden = [12, 'java', 'Bob'];
 //console.log(firstIncluden.includes(22));
 //console.log(firstIncluden.includes('20'));
 //console.log(firstIncluden.includes('java'));


 function includesIncludes(firstIncluden, element){
    firstIncluden.includes(element);
    return firstIncluden.includes(element);
 }
 console.log(includesIncludes(firstIncluden, 'java'));
 console.log(includesIncludes(firstIncluden, '23'));
 console.log(includesIncludes(firstIncluden, 12));

 //filter:

 let  avterArr = [1, 3, 4, 10, 6, 8];
 let filterArr = avterArr.filter(avterArr => avterArr % 2 === 0);
 console.log(filterArr);

 
function fill_Arey(avterArr, element){
    avterArr 

    
}

//map
let numberArr = [2, 4, 6];
console.log(numberArr);
let mapArr = numberArr.map(numberArr => numberArr *= numberArr);
console.log(mapArr);


function stping_map(numberMap, transform){
    return numberMap.map(transform);
}
console.log(stping_map);

let numberMap = [1,4,6];

let stping_map = numberMap.map(numberMap, num => num.toString());

//я не понимаю как с функциями решить "map" "filter"`