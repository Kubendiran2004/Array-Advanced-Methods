//map-used to change a array value into new array value
let priceUSD = [10,20,30]
let priceINR = priceUSD.map(X => X*80)
console.log(priceINR);

let bikeprice = [102,202,302]
let totalprice = bikeprice.map(X => X*10)
console.log(totalprice);


//map-changing a array of object value into another array of object value 
const input = [
    {name:"kubea",age:21},
    {name:"abi",age:22},
    {name:"srinath",age:21},
    {name:"mani",age:22},
    {name:"s.mani",age:21},
]
const ages = input.map(X => X.age)
console.log(ages);

//filter-returns new value of array by checking each value of OG array using call back fn
let cost = [20,102,200,300,450,12,15]
let less100 = cost.filter(X => X<100)
console.log(less100);

//reduce-executes reducer callback and returns accumlated results
cost = [20,102,200,300,450,12,15]
let total = cost.reduce((total,el)=>total+el)
console.log(total);

//find
const number = [10,11,20,22,30,33]

let value = number.find(val=>val>10)
console.log(value);

//includes-case sensitive
const intstr = [1,"Hello","WORLD",2]
console.log(intstr.includes(1));
console.log(intstr.includes("hello"));

