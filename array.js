let arr = [100, 200, 300, 400 ,57]

// console.log(arr.length);
// 
// console.log(arr.join('-')) // array to string
// console.log(arr.keys())
// console.log( arr.toString())
// let str = "satyam"
// console.log(Array.isArray(str))
// console.log(arr.toString())
// console.log(Array.from(str))
// const  str2 = Array.from(str)
// console.log(str2.reverse())
// console.log(typeof  str2)
let newarr = arr.map((n) => {
    return n * 10;
})
console.log(newarr)

1
let even = arr.filter((n) => {
return n %2 === 0;    
})
console.log(even);

// rest operator

function meruser(...user){
  return user.reduce((p , c) => [...p , ...c])
}

console.log(meruser(["ram" , "suta" , 10 ,30]))


function removeduplicate(arr){
  return arr.reduce((acc , curr) =>{
    if(!acc.includes(curr)){
      acc.push(curr);
    }
    return acc;
  } , [])
}

const remove = removeduplicate([1,1,2,3,4,4,4,5]);
console.log(remove);


function palindrom(num){
  if(num < 0) return false;
  let rever = 0;
  let org = num;
  
  while(num > 0){
    let digit = num %10;
   rever = rever * 10 + digit;
    num = num / 10;
  }
  return rever === org
};
console.log(palindrom(121));


function patt( n){
  for(let i =0; i <= n ; i++){
    let row ="";
    for(let j = 0 ; j <= i ; j++){
      row += "* "
    }
    console.log(row)
  }
};
 patt(5);

 function pyramid ( n){
    for(let j = 1 ; j <= n ; j++){
      let row = " ".repeat(n - j);
      row += '* '.repeat(j);
      console.log(row)
    } }

    pyramid(6)


    function palindrom(num){
    let original = num;
    let reverse = 0;

    while(num > 0){
        let digit = num % 10;
        reverse = reverse *10 + digit;
        num = Math.floor(num /10);
    }
    if(reverse === original){
        console.log("number is palindrom")
    }else{
        console.log("number is not palindrom")
    }
}

palindrom(121);


function reverseinteger(num){
    let reverse = 0;
   while(num > 0){
    let digit = num % 10;
    reverse  = reverse * 10 + digit;
    num = Math.floor(num / 10);
   }
   return reverse;
}

let reverseValue = reverseinteger(123);
console.log(reverseValue);
