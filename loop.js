for(i=10;i>=1;i--){
    console.log(i);
    
}

i=10
while(i>=1){
    console.log(i);
    i--;
}


i=10
do{
    console.log(i);
    i--;
}while(i>=1)

    //break stop for the loops

   while(true){
        let num= Number(prompt("enter the number"))
        if(!isNaN(num))
            break; } 

    //continue demo
    for(i=1;i<=10;i++){
        if(i%3==0)
            continue
        console.log(i)
    }