## Samasya

**Canteen ke teen sabse saste items ka naam aur daam dikhao, sabse sasta pehle.**

## Samasya samjho

Humein sirf teen rows chahiye, par jab tak items daam ke order mein na lagein, pata nahi chalega kaunsi teen. To kaam do step ka hai: sort, phir kaato.

> **Note:** Akela `LIMIT` matlab "koi bhi teen rows". "Sabse achhi teen" matlab tabhi banta hai jab pehle `ORDER BY` ho.

Do items ka daam barabar ho to? Task kehta hai naam decide karega, A se Z.

## Hal tak pahuncho

Socho daam ki list parchiyon par likhi hai. Parchiyan saste se mehenge lagao, phir upar ki teen uthao.

Maan lo tea 10 ki hai, aur Samosa, Banana aur Vada teeno 15 ke. **Kyun ye example?** 15 wale teen items mein se sirf do fit hote hain. Sirf daam se sort karna nahi batata kaunse do, par `price` aur phir `name` se sort karna har baar Banana aur Samosa chunta hai.

`ORDER BY price, name` poori list banata hai, aur `LIMIT 3` uski pehli teen rows rakhta hai. Table mein sirf do items hon to do hi milte hain.

## Code likho

`name` aur `price` chuno, dono rules se sort karo, aur teen par kaat do.

[[code-tabs]]

## Jaancho aur seekho

Sample par sorted daam 8, 10, 20, 30, 45 hain, to Bun, Chai aur Idli aate hain.

**Time complexity:** database saari `n` rows padhta hai. `LIMIT` ke saath use sirf best teen yaad rakhni hoti hain, to sort lagbhag `O(n log 3)` hai, jo `O(n)` ke kareeb hai. (`price`, `name`) par index ho to woh teen rows ke baad ruk sakta hai.

**Common mistakes:** doosra sort column chhod dena, barabari `item_id` se todna, ya `name` ko pehle likhna.
