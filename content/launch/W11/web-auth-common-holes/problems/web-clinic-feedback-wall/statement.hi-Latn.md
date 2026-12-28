Patients do-chaar achhe words likhte hain, aur clinic ka page unhe sabko dikhata hai. Phir ek patient ne `Tom & Jerry <3 "good"` likha, aur page toot gaya. Log jo bhi likhte hain wo **page ka hi hissa** ban jaata hai, aur ye ek tooti line se zyada khatarnaak hai.

**`wall.js` theek karo**; baaki files di hui hain. Markup waisa hi rakho, sirf usme text daalne ka tareeka badlo.

**1. Text, text hi rahe.** Insaan ke likhe har text me (naam, words, web page, search), page par wo jahan bhi ho, ye paanch characters code me likho:

| Likha gaya | `&` | `<` | `>` | `"` | `'` |
|---|---|---|---|---|---|
| HTML me | `&amp;` | `&lt;` | `&gt;` | `&quot;` | `&#39;` |

Browser in codes ko wapas badal deta hai, isliye padhne wale ko wahi dikhta hai jo likha gaya tha.

**2. Link sirf web address ka.** Field `site` me kuch bhi ho sakta hai.

- `http` ya `https` wala poora address: link, jaise abhi.
- Baaki kuch bhi, jaise `leela-sweets.example` ya `javascript:void(0)`: wahi text, bina `<a>` ke.

**Example.** Upar wale words HTML me aise hone chahiye:

```html
<p>Tom &amp; Jerry &lt;3 &quot;good&quot;</p>
```

`GET /` wall dikhata hai, `GET /?q=knee` usme dhoondhta hai, aur `POST /words` usme jodta hai. Store words ko jaisa likha waisa hi rakhta hai. Aap `express` use kar sakte hain. Server `process.env.PORT` par sunta hai.
