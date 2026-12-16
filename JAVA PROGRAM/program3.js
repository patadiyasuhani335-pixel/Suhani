let n = 121, temp = n, reverse = 0;

while (n > 0)
{
    reverse = reverse * 10 + (n % 10);
    n = (n - (n % 10)) / 10;
}

if (temp == reverse)
    console.log("Palindrome");
else
    console.log("Not Palindrome");