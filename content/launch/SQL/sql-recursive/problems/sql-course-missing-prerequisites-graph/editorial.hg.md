## Samasya

**Har enrol request ke liye har seedha ya ghuma hua prerequisite dikhao jo is student ne pass nahi kiya.**

## Samasya samjho

Prerequisites tree nahi, graph banate hain: do courses ka base course same ho sakta hai. Ek course tak kai raaste ho sakte hain, par list mein woh ek hi baar aaye.

> **Note:** Do kaam alag rakho. Pehle **saare** zaroori courses nikalo, phir pass wale hatao. Walk ke beech filter lagane se pass course ke peechhe wali cheezein chhup jati hain.

**Kyun ye example?** Algebra, Calculus se do kadam neeche hai, to sirf seedhe prerequisites dekhne se chhoot jata.

## Hal tak pahuncho

Anchor har request ko uske seedhe prerequisites se jodta hai, student aur target course saath le kar. Recursive step ek zaroori course leta hai aur jo woh maangta hai use jodta hai.

Yahan `UNION ALL` nahi, `UNION` sahi hai. Shared base course same teen values ke saath do baar aata hai aur ek baar rakha jata hai. Walk kaam dohrati bhi nahi, to bade graph phatte nahi.

Phir `NOT EXISTS`: **is** student ka **is** course ka `score >= 40` wala koi attempt nahi. NULL score is shart par fail hota hai, isliye pending result pass nahi ginta, aur koi purana pass phir bhi ginta hai.

## Code likho

[[code-tabs]]

```sql
WITH RECURSIVE needed(student_id, target_id, course_id) AS (
  SELECT r.student_id, r.course_id, p.prereq_id
  FROM enrol_requests AS r
  JOIN prerequisites AS p ON p.course_id = r.course_id
  UNION
  SELECT n.student_id, n.target_id, p.prereq_id
  FROM needed AS n
  JOIN prerequisites AS p ON p.course_id = n.course_id
)
SELECT n.student_id,
       n.target_id AS course_id,
       n.course_id AS missing_course_id,
       c.title AS missing_title
FROM needed AS n
JOIN courses AS c ON c.course_id = n.course_id
WHERE NOT EXISTS (
  SELECT 1 FROM attempts AS a
  WHERE a.student_id = n.student_id
    AND a.course_id = n.course_id
    AND a.score >= 40
)
ORDER BY n.student_id, n.target_id, n.course_id;
```

## Jaancho aur seekho

Diamond, chain ke beech pass course, 39 aur 40 marks, pending result, pass ke baad fail retake, aur alag history wale do students test karo.

Time complexity: `q` requests, `v` courses aur `e` links par walk zyada se zyada `q * v` rows banata hai aur `q * e` links chalta hai; `UNION` har row par O(log) ka duplicate check jodta hai. `prerequisites` ki primary key lookup sambhalti hai; `attempts(student_id, course_id)` par index `NOT EXISTS` tez karta hai.

Ye list study plan bhi hai: app ise enrol button ke paas dikha kar har missing course ka link de sakta hai.
