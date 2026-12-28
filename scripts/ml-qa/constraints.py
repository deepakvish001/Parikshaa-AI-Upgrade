"""Constraints with English sentences inside code marks: the words go outside, and the Hinglish side gets them in Hinglish.
  python3 scripts/ml-qa/constraints.py [--show] [--write] <chapter or problem folder>...
Without --write it only counts; --show prints the new lines; MISS names lines no rule covers (add them to T, or leave them when they hold no English)."""
import json,re,sys
from pathlib import Path
W=set('the of is are at most least every each from with and or numbers number decimals decimal integers whole one over all cases together never same than not has more in values between its case a an no to'.split())
c=lambda s:'`'+s.strip()+'`'
N={'every number':'har number','every other number':'baaki har number','every coordinate':'har coordinate','every weight':'har weight','every score':'har score','every word number and weight':'har word number aur weight',
 'every number in X':'`X` ka har number','coordinate of a stall':'stall ka har coordinate','coordinate of a depot':'depot ka har coordinate','number of a shopper':'shopper ka har number','words in a message':'message mein words','letters in a name':'naam mein letters','number of words in each list':'har list mein words','length of marks':'marks ki lambai',
 'every number of X, W, U and b':'`X`, `W`, `U` aur `b` ka har number','every number of V and c':'`V` aur `c` ka har number','every number of X, W1, b1, W2 and b2':'`X`, `W1`, `b1`, `W2` aur `b2` ka har number','numbers of A and B':'`A` aur `B` ke number','numbers of E':'`E` ke number','numbers of E and q':'`E` aur `q` ke number','every number on the way and every slope':'raaste ka har number aur har slope'}
ENN={'every number in X':'every number in `X`','every number of X, W, U and b':'every number of `X`, `W`, `U` and `b`','every number of V and c':'every number of `V` and `c`','every number of X, W1, b1, W2 and b2':'every number of `X`, `W1`, `b1`, `W2` and `b2`','coordinate of a stall':'every coordinate of a stall','coordinate of a depot':'every coordinate of a depot','number of a shopper':'every number of a shopper','words in a message':'the words in a message','letters in a name':'the letters in a name','number of words in each list':'the number of words in each list','length of marks':'the length of `marks`','numbers of A and B':'the numbers of `A` and `B`','numbers of E':'the numbers of `E`','numbers of E and q':'the numbers of `E` and `q`'}
T={ # whole lines that no rule covers
'0 ≤ lengths[i] ≤ T; T may be larger than every length':('`0 ≤ lengths[i] ≤ T`; `T` may be larger than every length','`0 ≤ lengths[i] ≤ T`; `T` har length se bada bhi ho sakta hai'),
'|x| ≤ 1000, every weight from -10 to 10':('`|x| ≤ 1000`, every weight is from `-10` to `10`','`|x| ≤ 1000`, har weight `-10` se `10` tak'),
'the sum of all lengths over all cases ≤ 40000':('the sum of all lengths over all cases is at most `40000`','sab cases milakar saari lengths ka jod zyada se zyada `40000`'),
'a piece is 1 to 8 letters a-z or digits, with ## in front if it is glued':('a piece is `1` to `8` letters a-z or digits, with `##` in front if it is glued','ek tukda `1` se `8` letters a-z ya digits ka hai; pichhle se chipka ho to aage `##` hota hai'),
'the first piece of a label never has ##':('the first piece of a label never has `##`','label ke pehle tukde mein kabhi `##` nahi hota'),
'a word is 1 to 10 letters a-z; words are equal only if every letter is equal':('a word is `1` to `10` letters a-z; words are equal only if every letter is equal','ek word `1` se `10` letters a-z ka hai; words tabhi barabar hain jab har letter barabar ho'),
'0 ≤ start ≤ end ≤ total ≤ 10000, at most 2 decimals; a heard word never starts before the one before it ends':('`0 ≤ start ≤ end ≤ total ≤ 10000`, at most `2` decimals; a heard word never starts before the one before it ends','`0 ≤ start ≤ end ≤ total ≤ 10000`, zyada se zyada `2` decimals; suna hua word pichhle word ke khatam hone se pehle kabhi shuru nahi hota'),
'a text has 1 to 400 plain keyboard characters and is not only spaces':('a text has `1` to `400` plain keyboard characters and is not only spaces','ek text mein `1` se `400` saade keyboard characters hain, aur wo sirf spaces nahi hota'),
'all texts of a test together have at most 800000 characters':('all texts of a test together have at most `800000` characters','ek test ke saare texts milakar zyada se zyada `800000` characters'),
'every case has at least one word in its training SMS':('every case has at least one word in its training SMS','har case ke training SMS mein kam se kam ek word hai'),
'0 ≤ prior ≤ 1, at most 4 decimals, the priors of a case add to 1':('`0 ≤ prior ≤ 1`, at most `4` decimals, the priors of a case add up to `1`','`0 ≤ prior ≤ 1`, zyada se zyada `4` decimals, ek case ke priors ka jod `1` hai'),
'a chance is 0, or from 1e-300 to 1':('a chance is `0`, or from `1e-300` to `1`','chance ya to `0` hai, ya `1e-300` se `1` tak'),
'the sum of n over all cases ≤ 20000, the sum of m ≤ 1000':('over all cases the sum of `n` is at most `20000` and the sum of `m` at most `1000`','sab cases milakar `n` ka jod zyada se zyada `20000` aur `m` ka jod zyada se zyada `1000`'),
'the sum of n over all cases ≤ 40000, the sum of h ≤ 5000':('over all cases the sum of `n` is at most `40000` and the sum of `h` at most `5000`','sab cases milakar `n` ka jod zyada se zyada `40000` aur `h` ka jod zyada se zyada `5000`'),
'0 ≤ count ≤ 1000, whole numbers, also in the centres':('`0 ≤ count ≤ 1000`, whole numbers, also in the centres','`0 ≤ count ≤ 1000`, poore number, centres mein bhi'),
'0 ≤ radius ≤ 3000, whole numbers; bundles are numbered from 0':('`0 ≤ radius ≤ 3000`, whole numbers; bundles are numbered from `0`','`0 ≤ radius ≤ 3000`, poore number; bundles ki ginti `0` se shuru hoti hai'),
'0 ≤ count ≤ 99, 0 ≤ importance ≤ 100, whole numbers':('`0 ≤ count ≤ 99`, `0 ≤ importance ≤ 100`, whole numbers','`0 ≤ count ≤ 99`, `0 ≤ importance ≤ 100`, poore number'),
'every row of chances adds up to 1':('every row of chances adds up to `1`','chances ki har row ka jod `1` hai'),
'0 ≤ share ≤ 1, 2 decimals, each row adds up to 1':('`0 ≤ share ≤ 1`, `2` decimals, each row adds up to `1`','`0 ≤ share ≤ 1`, `2` decimals, har row ka jod `1` hai'),
'in a right program every group keeps a size (sum of shares) of at least 1 and a determinant of at least 0.01':('in a right program every group keeps a size (sum of shares) of at least `1` and a determinant of at least `0.01`','sahi program mein har group ka size (shares ka jod) kam se kam `1` aur determinant kam se kam `0.01` rehta hai'),
'0.05 ≤ a, b, q ≤ 0.95, and a and b differ by at least 0.05':('`0.05 ≤ a, b, q ≤ 0.95`, and `a` and `b` differ by at least `0.05`','`0.05 ≤ a, b, q ≤ 0.95`, aur `a` aur `b` mein kam se kam `0.05` ka farq hai'),
'0 ≤ weight ≤ 1, the weights of a case add up to 1':('`0 ≤ weight ≤ 1`, the weights of a case add up to `1`','`0 ≤ weight ≤ 1`, ek case ke weights ka jod `1` hai'),
'1 ≤ table[i][j] ≤ 1000000 for i ≠ j, whole numbers':('`1 ≤ table[i][j] ≤ 1000000` for `i ≠ j`, whole numbers','`i ≠ j` ho to `1 ≤ table[i][j] ≤ 1000000`, poore number'),
'at most 300 different labels in each grouping of a case':('at most `300` different labels in each grouping of a case','ek case ke har batware mein zyada se zyada `300` alag labels'),
'0 ≤ b ≤ 2000, and b ≥ 1 on the first day':('`0 ≤ b ≤ 2000`, and `b ≥ 1` on the first day','`0 ≤ b ≤ 2000`, aur pehle din `b ≥ 1`'),
'the sum of b * d over all days and cases ≤ 60000':('the sum of `b * d` over all days and cases is at most `60000`','sab din aur cases milakar `b * d` ka jod zyada se zyada `60000`'),
'on every day on which the rows so far are not all equal, share ≥ 0.6, so the direction is never in doubt':('on every day on which the rows so far are not all equal, `share ≥ 0.6`, so the direction is never in doubt','jis din ab tak ki rows sab barabar nahi hain, us din `share ≥ 0.6` hai, isliye direction par kabhi shak nahi'),
'every film has fewer than perplexity - 0.1 films tied as its nearest, so the width always exists':('every film has fewer than `perplexity - 0.1` films tied as its nearest, so the width always exists','har film ki sabse nazdeeki barabar doori wali films `perplexity - 0.1` se kam hain, isliye width hamesha milti hai'),
'0 ≤ s ≤ 1000, whole numbers, never rising':('`0 ≤ s ≤ 1000`, whole numbers, never rising','`0 ≤ s ≤ 1000`, poore number, kabhi badhte nahi'),
'all of these have at most 2 decimals':('all of these have at most `2` decimals','in sab mein zyada se zyada `2` decimals'),
'0 ≤ length of marks ≤ 20, all different, no letter, digit, space or double quote':('the length of `marks` is from `0` to `20`, all different, no letter, digit, space or double quote','`marks` ki lambai `0` se `20` tak, sab alag; koi letter, digit, space ya double quote nahi'),
'0 ≤ k ≤ 50, a short form has 1 to 10 letters a-z, all different':('`0 ≤ k ≤ 50`, a short form has `1` to `10` letters a-z, all different','`0 ≤ k ≤ 50`, ek short form mein `1` se `10` letters a-z hain, sab alag'),
'all text lines together have at most 300000 characters':('all text lines together have at most `300000` characters','saari text lines milakar zyada se zyada `300000` characters'),
"a text holds a-z A-Z 0-9 , ; : ( ) - ' the end marks and single spaces, with no space at its ends":("a text holds `a-z A-Z 0-9 , ; : ( ) - '`, the end marks and single spaces, with no space at its ends","text mein `a-z A-Z 0-9 , ; : ( ) - '`, end marks aur ek ek space hote hain; shuru ya aakhir mein space nahi"),
'the sum of all list lengths over all cases ≤ 60000':('the sum of all list lengths over all cases is at most `60000`','sab cases milakar saari lists ki lambai ka jod zyada se zyada `60000`'),
'a word has 1 to 12 plain letters, a to z or A to Z':('a word has `1` to `12` plain letters, a to z or A to Z','ek word mein `1` se `12` saade letters hain, a se z ya A se Z'),
'the words of all lines together ≤ 100000':('all lines together have at most `100000` words','saari lines milakar zyada se zyada `100000` words'),
'0 ≤ k ≤ 1000, the words to keep are all different':('`0 ≤ k ≤ 1000`, the words to keep are all different','`0 ≤ k ≤ 1000`, bachane wale words sab alag hain'),
'0 ≤ r ≤ 1000, the table words are all different':('`0 ≤ r ≤ 1000`, the table words are all different','`0 ≤ r ≤ 1000`, table ke words sab alag hain'),
'0 ≤ q ≤ 100, the suffixes are all different':('`0 ≤ q ≤ 100`, the suffixes are all different','`0 ≤ q ≤ 100`, suffixes sab alag hain'),
'a word or root has 1 to 20 letters a-z, a suffix 1 to 8':('a word or root has `1` to `20` letters a-z, a suffix `1` to `8`','word ya root mein `1` se `20` letters a-z hain, suffix mein `1` se `8`'),
'all chats of all cases together hold at most 50000 words':('all chats of all cases together hold at most `50000` words','sab cases ki saari chats milakar zyada se zyada `50000` words'),
'a word has 1 to 12 letters, a to z and 0 to 9':('a word has `1` to `12` letters, a to z and 0 to 9','ek word mein `1` se `12` letters hain, a se z aur 0 se 9'),
'all reviews of a test together have at most 100000 characters, none is empty':('all reviews of a test together have at most `100000` characters, none is empty','ek test ke saare reviews milakar zyada se zyada `100000` characters, koi khaali nahi'),
'all recipes of all cases together hold at most 100000 words':('all recipes of all cases together hold at most `100000` words','sab cases ki saari recipes milakar zyada se zyada `100000` words'),
'all pages of a test together have at most 100000 words; a page may be empty':('all pages of a test together have at most `100000` words; a page may be empty','ek test ke saare pages milakar zyada se zyada `100000` words; page khaali bhi ho sakta hai'),
'0 ≤ C, u ≤ 1000000, whole numbers, at least one u is not 0':('`0 ≤ C, u ≤ 1000000`, whole numbers, at least one `u` is not `0`','`0 ≤ C, u ≤ 1000000`, poore number, kam se kam ek `u` `0` nahi hai'),
'0 ≤ words in a message, the sum over all cases ≤ 100000':('a message may have `0` words; all messages of all cases together have at most `100000` words','message mein `0` words bhi ho sakte hain; sab cases ke saare messages milakar zyada se zyada `100000` words'),
'0 ≤ P ≤ 1, at most 6 decimals, each row adds up to 1 but for rounding':('`0 ≤ P ≤ 1`, at most `6` decimals, each row adds up to `1` but for rounding','`0 ≤ P ≤ 1`, zyada se zyada `6` decimals, har row ka jod `1` hai, bas rounding ka farq'),
'0 ≤ u < 1, u is a multiple of 1/256':('`0 ≤ u < 1`, `u` is a multiple of `1/256`','`0 ≤ u < 1`, `u` `1/256` ka multiple hai'),
'P = 0 or 0.0001 ≤ P ≤ 1, at most 6 decimals':('`P = 0` or `0.0001 ≤ P ≤ 1`, at most `6` decimals','`P = 0` ya `0.0001 ≤ P ≤ 1`, zyada se zyada `6` decimals'),
'0.01 ≤ start, the 3 values add up to 1, at most 4 decimals':('`0.01 ≤ start`, the `3` values add up to `1`, at most `4` decimals','`0.01 ≤ start`, teeno (`3`) values ka jod `1` hai, zyada se zyada `4` decimals'),
'0 ≤ m and 1 ≤ d, the sum of m + d over all cases ≤ 40000':('`0 ≤ m` and `1 ≤ d`, the sum of `m + d` over all cases is at most `40000`','`0 ≤ m` aur `1 ≤ d`, sab cases milakar `m + d` ka jod zyada se zyada `40000`'),
'1 ≤ letters in a name ≤ 12, only a to z, the names of vocab are different':('a name has `1` to `12` letters, only a to z, the names of `vocab` are different','ek naam mein `1` se `12` letters hain, sirf a se z; `vocab` ke naam alag alag hain'),
'0 ≤ step ≤ 1000 and 0 ≤ slip ≤ 1000, whole numbers':('`0 ≤ step ≤ 1000` and `0 ≤ slip ≤ 1000`, whole numbers','`0 ≤ step ≤ 1000` aur `0 ≤ slip ≤ 1000`, poore number'),
'V · d over all cases ≤ 6000, n · L over all cases ≤ 40000':('over all cases the sum of `V · d` is at most `6000` and the sum of `n · L` at most `40000`','sab cases milakar `V · d` ka jod zyada se zyada `6000` aur `n · L` ka jod zyada se zyada `40000`'),
'V · d over all cases ≤ 60000, m over all cases ≤ 2000':('over all cases the sum of `V · d` is at most `60000` and the sum of `m` at most `2000`','sab cases milakar `V · d` ka jod zyada se zyada `60000` aur `m` ka jod zyada se zyada `2000`'),
'V · d, n · L and n · d, each summed over all cases ≤ 50000':('`V · d`, `n · L` and `n · d`, each summed over all cases, are at most `50000`','`V · d`, `n · L` aur `n · d`: sab cases milakar har ek ka jod zyada se zyada `50000`'),
'the number of words over all cases ≤ 8000':('all cases together have at most `8000` words','sab cases milakar zyada se zyada `8000` words'),
'W · K over all cases ≤ 60000':('the sum of `W · K` over all cases is at most `60000`','sab cases milakar `W · K` ka jod zyada se zyada `60000`'),
'0 ≤ u < 1, and u is never closer than 0.000000001 to p(x)':('`0 ≤ u < 1`, and `u` is never closer than `0.000000001` to `p(x)`','`0 ≤ u < 1`, aur `u` kabhi `p(x)` ke `0.000000001` se zyada kareeb nahi hota'),
'1 ≤ n, L and the sum of n * L over all cases ≤ 40000':('`1 ≤ n, L`, and the sum of `n * L` over all cases is at most `40000`','`1 ≤ n, L`, aur sab cases milakar `n * L` ka jod zyada se zyada `40000`'),
'0 ≤ coordinate of a stall ≤ 100, 0 ≤ coordinate of a depot ≤ 200, whole numbers':('every coordinate of a stall is from `0` to `100` and of a depot from `0` to `200`, whole numbers','stall ka har coordinate `0` se `100` tak aur depot ka `0` se `200` tak, poore number'),
"a type is 1 to 6 capital letters":("a type is `1` to `6` capital letters","ek type `1` se `6` capital letters ka hai"),
"-100 ≤ score ≤ 100, a multiple of 0.25":("`-100 ≤ score ≤ 100`, a multiple of `0.25`","`-100 ≤ score ≤ 100`, `0.25` ka multiple"),
"0 ≤ length of text ≤ 2000":("the length of `text` is from `0` to `2000`","`text` ki lambai `0` se `2000` tak"),
"text holds only plain keyboard characters (codes 32 to 126) and no double quote":("`text` holds only plain keyboard characters (codes `32` to `126`) and no double quote","`text` mein sirf saade keyboard characters hain (codes `32` se `126`), double quote nahi"),
"257 ≤ p ≤ 2147483647, p is prime":("`257 ≤ p ≤ 2147483647`, `p` is prime","`257 ≤ p ≤ 2147483647`, `p` prime hai"),
"l + b ≥ 1 before every update":("`l + b ≥ 1` before every update","har update se pehle `l + b ≥ 1`"),
"-1000000 ≤ log-likelihood ≤ 1000000, 2 decimals":("`-1000000 ≤ log-likelihood ≤ 1000000`, `2` decimals","`-1000000 ≤ log-likelihood ≤ 1000000`, `2` decimals"),
"-1000 ≤ number ≤ 1000, at most 4 decimals":("`-1000 ≤ number ≤ 1000`, at most `4` decimals","`-1000 ≤ number ≤ 1000`, zyada se zyada `4` decimals"),
"1 ≤ length of a text line":("a text line has at least `1` character","ek text line mein kam se kam `1` character hai"),
"1 ≤ needed words of a question ≤ 10":("a question needs `1` to `10` words","ek sawaal ko `1` se `10` words chahiye"),
"1 ≤ q ≤ 50, a query has 1 to 8 words":("`1 ≤ q ≤ 50`, a query has `1` to `8` words","`1 ≤ q ≤ 50`, ek query mein `1` se `8` words hain"),
"-100 ≤ x ≤ 100, 2 decimals":("`-100 ≤ x ≤ 100`, `2` decimals","`-100 ≤ x ≤ 100`, `2` decimals"),
"a word has 1 to 12 letters a-z":("a word has `1` to `12` letters a-z","ek word mein `1` se `12` letters a-z hain"),
"-100 ≤ x, mean ≤ 100, 2 decimals":("`-100 ≤ x, mean ≤ 100`, `2` decimals","`-100 ≤ x, mean ≤ 100`, `2` decimals"),
"1 ≤ k ≤ 200; k may be larger than T":("`1 ≤ k ≤ 200`; `k` may be larger than `T`","`1 ≤ k ≤ 200`; `k` `T` se bada bhi ho sakta hai"),
"0 ≤ start, end < V and start ≠ end":("`0 ≤ start, end < V` and `start ≠ end`","`0 ≤ start, end < V` aur `start ≠ end`"),
"-100 ≤ every coordinate ≤ 100, 0.1 ≤ width ≤ 100, at most 2 decimals":("every coordinate is from `-100` to `100`, `0.1 ≤ width ≤ 100`, at most `2` decimals","har coordinate `-100` se `100` tak, `0.1 ≤ width ≤ 100`, zyada se zyada `2` decimals"),
}
words=lambda s:[w for w in re.findall(r'[a-z]+',s.lower()) if w in W]
def clause(s):
    s=s.strip(); lead=('','')
    if s.startswith('and '): s=s[4:]; lead=('and ','aur ')
    m=re.fullmatch(r'(?:the )?sum of (.+?) over all (cases|images|songs of all cases) ≤ (\d+)',s)
    if m:
        k={'cases':'sab cases','images':'sab images','songs of all cases':'sab cases ke saare gaane'}[m[2]]
        return lead[0]+f'the sum of {c(m[1])} over all {m[2]} is at most {c(m[3])}', lead[1]+f'{k} milakar {c(m[1])} ka jod zyada se zyada {c(m[3])}'
    m=re.fullmatch(r'at most (\d+) decimals?',s)
    if m: d='decimal' if m[1]=='1' else 'decimals'; return f'at most {c(m[1])} {d}',f'zyada se zyada {c(m[1])} {d}'
    if s=='whole numbers': return s,'poore number'
    if s=='a whole number': return s,'poora number'
    m=re.fullmatch(r'(-?[\d.]+) ≤ (.+) ≤ (-?[\d.]+)',s)
    if m and m[2] in N: v='are' if m[2].startswith(('words','letters','numbers')) else 'is'; return f'{ENN.get(m[2],m[2])} {v} from {c(m[1])} to {c(m[3])}',f'{N[m[2]]} {c(m[1])} se {c(m[3])} tak'
    m=re.fullmatch(r'(.+?) (?:lies )?from (-?\d+) to (-?\d+)',s)
    if m and m[1] in N: return f'{ENN.get(m[1],m[1])} is from {c(m[2])} to {c(m[3])}',f'{N[m[1]]} {c(m[2])} se {c(m[3])} tak'
    if '≤' in s and not words(re.sub(r'\ba\b','',s)): return lead[0]+c(s),lead[1]+c(s)
    return None
def line(l):
    m=re.fullmatch(r'- `all reviews of a test together have at most (\d+) characters, none is empty`',l)
    if m: return f'- all reviews of a test together have at most `{m[1]}` characters, none is empty',f'- ek test ke saare reviews milakar zyada se zyada `{m[1]}` characters, koi khaali nahi'
    m=re.fullmatch(r'- `([^`]*)`(, whole numbers)?',l)
    if not m: return None
    s=m[1]+(m[2] or '')
    if s in T: return tuple('- '+x for x in T[s])
    for parts in ([s],re.split(r', (?=and the|the sum|at most|whole|a whole)',s)):
        r=[clause(p) for p in parts]
        if all(r): return '- '+', '.join(x[0] for x in r),'- '+', '.join(x[1] for x in r)
    return None
if __name__=='__main__':
    write='--write' in sys.argv; miss=set(); n=0; show=0
    for d in sorted({str(f.parent) for a in sys.argv[1:] if not a.startswith('--') for f in Path(a).rglob('item.json')}):
        p=d+'/item.json'; raw=open(p,encoding='utf-8').read(); it=json.loads(raw); hg=it['translations']['hi-Latn']
        en=it['constraints'].split('\n'); h=hg['constraints'].split('\n'); ch=False
        if len(en)!=len(h): print('LINES DIFFER',d.split('/')[-1]); continue
        for i,(a,b) in enumerate(zip(en,h)):
            if a!=b or len(words(re.sub(r'\ba, |\ba ≤|≤ a\b|\ba\[','',a)))<1 : continue
            r=line(a)
            if r is None: miss.add((d.split('/')[-1],a)); continue
            if r[0]==a and r[1]==b: continue
            en[i],h[i]=r; ch=True
            if '--show' in sys.argv: print(r[0],'\n   ',r[1])
        if ch:
            n+=1
            if write:
                a=json.dumps(it['constraints'],ensure_ascii=False); b=json.dumps(hg['constraints'],ensure_ascii=False)
                k=raw.index('"constraints": '+a); raw=raw[:k]+'"constraints": '+json.dumps('\n'.join(en),ensure_ascii=False)+raw[k+15+len(a):]
                k=raw.rindex('"constraints": '+b); raw=raw[:k]+'"constraints": '+json.dumps('\n'.join(h),ensure_ascii=False)+raw[k+15+len(b):]
                q=json.loads(raw); assert q['constraints']=='\n'.join(en) and q['translations']['hi-Latn']['constraints']=='\n'.join(h)
                open(p,'w',encoding='utf-8').write(raw)
    print(n,'problems'); [print('MISS',*x) for x in sorted(miss)]
