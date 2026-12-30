 function checkPrime()
        {
            let n = Number(document.getElementById("num").value);
            let prime = true;

            if(n <= 1)
            {
                prime = false;
            }
            else
            {
                for(let i = 2; i < n; i++)
                {
                    if(n % i == 0)
                    {
                        prime = false;
                        break;
                    }
                }
            }

            if(prime == true)
            {
                document.getElementById("result").style.color = "green";
                document.getElementById("result").innerHTML = "Prime Number";
            }
            else
            {
                document.getElementById("result").style.color = "red";
                document.getElementById("result").innerHTML = "Not Prime Number";
            }
        }
