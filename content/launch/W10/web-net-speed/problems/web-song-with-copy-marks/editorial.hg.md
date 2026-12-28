## Samasya

**Poora gaana kya hai, aur packed wala kitna chhota tha?**

```text
Input            Output
2                o_mehndi_mehndi 3
o_mehndi_(7,6)   abcb -2
abc(2,1)
```

Mark `(7,6)` shabd ko dohrata hai par aakhri `_` ko nahi, kyunki wo sirf 6 characters leta hai.

## Samasya samjho

- `back` us waqt ke text ke ant se gina jaata hai, shuru se nahi.
- Gaana sirf bahut bade `back` se broken hota hai, bade `length` se kabhi nahi.
- Mark ka kharch 3 hai, isliye bahut chhoti copy se kuch nahi bachta.

> **Note:** Browser tools ke Network tab mein page ke saath aksar `Content-Encoding: gzip` dikhta hai. Uski copies RFC 1951, section 3.2.3 mein hain; wahan length 3 se 258 tak aur distance 32768 tak hoti hai.

## Hal tak pahuncho

### Example 1: dhol ki ek taal

`dum(3,5)` lo. Text `dum` hai. Ant se teen peeche `d` hai, phir `u`, phir `m`: `dumdum`. Teen peeche phir `d` hai aur phir `u`: `dumdumdu`. Ye 6 ke kharch par 8 characters hain, yaani 2 bache.

**Kyun ye example?** Mark us se lamba hai jo pehle wahan tha, isliye aakhri do characters copy se hi aate hain.

### Brute force

Lambe text mein ek character jodna use poora copy kar sakta hai. 200000 characters par ye billions of steps ho sakte hain.

### Optimal

Akele characters array mein push karo. Mark par pehle `back` ko array ki lambai se compare karo, phir `text[text.length - back]` ko theek `length` baar push karo. Ant mein ek baar jod do.

## Code likho

Input padho, `unpack` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: Copy ko ek `slice` se lena. Wo wahan khatam hota hai jahan purana text khatam hota hai, isliye bade `length` wala mark kam characters jodta hai.

**Ek ek character copy karo, aur chhota sa tukda lamba gaana bhar deta hai.**
