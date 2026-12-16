let num = [10,20,30,40,50];

let max = num[0];
let second = 0;

for(let i = 0; i < num.length; i++)
{
    if(num[i] > max)
    {
        second = max;
        max = num[i];
    }
}

console.log("Second Largest =", second);