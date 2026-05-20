let number = 7
factorial = 1
while(number)
{
    console.log(number)
    factorial *= (number)
    number--
}
console.log(factorial)

number=8

for(i=1; i<=number; i++){
    console.log(" ".repeat(number-i)+"*".repeat(i+(i-1)))
}
