School ke Friday quiz me do teams ek hi keyboard par khelti hain. Host question kholta hai, aur jo team apni key pehle dabaye wahi jawab de sakti hai. Page abhi keys nahi sunta. **`quiz-buzzer.jsx` me dono keys se buzz karao.** Baaki files fixed hain. Button aur ids `state` aur `buzzes` waise hi rakho.

- Question khula ho to key `A` Team Lotus ke liye buzz karti hai aur `L` Team Banyan ke liye. Chhote aur bade letters ek hi hain.
- Keys chalti hain **focus chahe jahan ho**.
- Pehla buzz `ringBuzzer()` se buzzer ek baar bajata hai, `Question 1: Team Lotus` jaisi line `#buzzes` me jodta hai, aur question band karta hai: `#state` kehta hai `Question 1 is closed`.
- Koi question khula na ho to keys kuch nahi karti: na line, na awaaz. Baaki keys kabhi kuch nahi karti.
- Host agla question tab bhi khol sakta hai jab kisi ne buzz nahi kiya. Tab buzz naye question ka hota hai.
- **Put the quiz away** component ko page se hata deta hai. Uske baad kisi key se buzzer nahi bajta.

Sabse neeche ki patti har awaaz ginti hai: `Buzzer rang 1 time`.

**Example.** **Open question 1** dabao, phir `A`, phir `L`. Ek hi line hai, `Question 1: Team Lotus`, aur patti kehti hai `Buzzer rang 1 time`.
