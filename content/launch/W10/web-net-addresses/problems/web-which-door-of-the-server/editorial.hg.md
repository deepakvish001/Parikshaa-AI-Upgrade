## Samasya

**Har address kaunsa port khatkhataata hai wo nikalo, aur host aur port ke alag jode gino.**

```text
Input                            Output
4                                443
https://society.example/notice   8080
http://society.example:8080/     80
http://society.example           443
https://society.example          3
```

Bina port ke `https` ka matlab 443 hai, `http` ka 80, aur 8080 likha hua hai. Aakhri address pehla darwaza dohrata hai, isliye teen hue.

## Samasya samjho

- Likha hua port scheme ke apne port se hamesha jeetta hai.
- `http` aur `ws` ek darwaze par mil sakte hain, kyunki darwaza sirf host aur port hai.

> **Note:** Browser address bar mein scheme ka apna port chhupa deta hai, par connection wahin jaata hai. Network tab mein "Remote Address" mein colon ke baad ek number dikhta hai: aam taur par wahi port hai. Table WHATWG URL standard se hai.

## Hal tak pahuncho

### Example 1: teen visitors

`ws://A.test/x:9` ka host `A.test` hai aur port nahi hai, isliye wo 80 khatkhataata hai. `http://a.test:80` mein 80 likha hai. `https://a.test` 443 par jaata hai. Chhote letters mein darwaze `a.test:80`, `a.test:80`, `a.test:443` hain: do alag.

**Kyun ye example?** Pehle do teen tarah se alag dikhte hain, phir bhi unka darwaza ek hai.

### Brute force

Har darwaze ko pehle ke saare darwazon se milao. 5,000 addresses par ye lagbhag 12.5 million comparisons tak jaata hai. Yahan phir bhi jaldi ho jaata hai, par ye `n` ke square ke saath badhta hai.

### Optimal

Pehle `://` ke baad ke pehle `/`, `?` ya `#` se aage sab kaat do. Bacha host, shayad `:` aur port ke saath. Port nahi hai to scheme se dekho. Phir chhote letters wala host aur port jod kar ek text banao aur set mein daalo. Set ka size hi jawab hai.

## Code likho

Input padho, `gateRegister` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) set operations hai aur extra space O(n) hai.

Aam galti: Poore address mein `:` dhoondhna. Tab rest mein likha time, jaise `10:30`, port samajh liya jaata hai.

**Pehle har address ko ek hi saade roop mein lao, phir milana aasaan hai.**
