let arr = ['apple','orange','banana','grapes']

for(i=0;i<arr.length;i++){
console.log(arr[i].toUpperCase());

}

//for...of
for(let fruit of arr)
    console.log(fruit);

//for...in
item = {
    Name : "iphone",
    quantity : 1,
    price : 25000
}
for(let key in item){
    console.log(item[key])
}
    
let cities = ["chennai","covai","tiruppur"]
let numberplate = ["Tn39","Tn42","Tn99"]
console.log(cities.length);

console.log(cities[cities.length-1]);

console.log(numberplate[1]);


//mix of int,string and arr
let array = [6,7,8,"a",[3,4]]
console.log(array);

//two dimensional array
let matrix = [[2,3,4,],[5,6,7],[8,9,10]]
console.log(matrix[0][2]);

//arr methods
let aura = ['a','b','c','d','e']

//push-add elements to the end
aura.push('f')
console.log(aura);

//pop used to remove end of the array
//returns removed value
console.log(aura.pop());

//shift-removes element from start of the array
//returns removed value
console.log(aura.shift());

//unshift-to add element on the start of the array
//returns new length
console.log(aura.unshift('a'));
console.log(aura);


//delete
// delete aura[2]
// console.log(aura[2])

//splice-remove and transform array
aura.splice(2,1)
console.log(aura);

//splice-replace another
aura.splice(2,1,'m')
console.log(aura);

//splice-add
aura.splice(2,0,"c")
console.log(aura);

//slice-starting index and ending index
//ending index not excluded
console.log(aura.slice(1,2));

//reverse
aura.reverse()
console.log(aura);


//join-converts array into string
let str = aura.join()
console.log(str);

//split-to converts string into array
let str1 = "g,t,a"
let arr1 = str1.split(',')
console.log(arr1);

//concat
let firstarr = [1,2,3]
let secondarr = [4,5,6]

joinedarr=firstarr.concat(secondarr)
console.log(joinedarr);

//spread operator
let joined=[...firstarr,...secondarr]
console.log(joined);





