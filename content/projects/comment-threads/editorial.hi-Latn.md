## Page ek jagah se shuru hota hai, ginti se nahi

"10 chhodo, 10 do" pehla khayal hai. Ye upar se ginta hai, aur upar wala hissa hilta hai. Do naye comment aaye, sab do neeche khisak gaye, aur page 2 un do comment se shuru hota hai jo aap abhi padh chuke. Do hat gaye to aap do ko chhod doge.

Isliye ye mat bolo ki kitne padhe. Bolo ki aap **kahan** ho. Naya pehle ho to wo jagah aakhri mile comment ki id hai, aur agla page hai "is id se chhota". Upar aane wale naye use nahi chhoote. Database ko bhi ye pasand hai: index ho to wo seedha us jagah koodta hai, ginte hue nahi jaata.

Sabse zyada like pehle ho to sirf like jagah nahi bata sakte, kyunki bahut se comment ke 0 hain. Id jodo, taaki do comment ki jagah kabhi ek na ho. Aur dono value cursor ke **andar** rakho. Sirf id rakhi aur like baad me dekhe, to koi usi comment par like daba deta hai, jagah upar chali jaati hai, aur padhne wale ko purane page phir milte hain.

## Ek zyada maango

Kya aage kuch hai? Doosri query bata sakti hai. Aasaan ye hai ki `size` + 1 row maango, `size` dikhao, aur aakhri ko sirf is sawaal ka jawab maano.

## Delete matlab gayab nahi

Row chali gayi to uske reply hawa me latak jaate hain. Kuch site poori shaakh hata deti hain, aur ek naaraz student apne saath 40 jawab le jaata hai. Row rakho aur jo us insaan ne kaha use nikaalo: naam aur text database se jaate hain, sirf page se nahi. Baatcheet me jagah bani rehti hai.

## Kuch number rakhte hain, kuch ginte hain

Ek comment ke neeche har gehrai par kitne reply hain? Page ke das comment ke liye ye ginna dheema hai, aur har ek ke liye alag query usse bhi dheemi. Comment likhe kam aur padhe bahut zyada jaate hain, isliye yahan number ko comment ke saath rakhna faayde ka hai. Naya reply apne upar ke sab me 1 jodta hai, yaani utni row jitna thread gehra hai.

Par rakha hua number sach ki doosri copy hai. Wo **usi** transaction me badalna chahiye jisme wo row badli jise wo ginta hai, aur tabhi jab row sach me badli ho. Ek student ke do like ek row jodte hain, isliye 1 hi judta hai. "Number padho, ek jodo, waapas likho" do logon ke ek saath dabate hi like kho deta hai.
