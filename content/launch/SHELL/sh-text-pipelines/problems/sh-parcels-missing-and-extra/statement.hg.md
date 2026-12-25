Post office ke paas din ki do lists hain: jaane ke liye **booked** parcel numbers, aur wo numbers jo delivery staff ne deliver karke **scan** kiye. Dono lists kisi order mein nahi hain, aur scanner aksar ek parcel do baar padh leta hai. Number kitni bhi baar aaye, ek hi baar gina jaata hai.

**Function `check_parcels` likho.** `check_parcels booked_file scanned_file` ko do files ke naam milte hain jinme har line par ek number hai, aur wo print karta hai:

1. har booked number ke liye `MISSING x` jo kabhi scan nahi hua;
2. phir har scanned number ke liye `EXTRA x` jo kabhi book nahi hua;
3. phir ek line `OK k`, jahan `k` un alag numbers ki ginti hai jo dono lists mein hain.

Pehle aur doosre group ke andar numbers chhote se bade order mein print karo. Function ke aas paas ka script dono files khud banata hai.
