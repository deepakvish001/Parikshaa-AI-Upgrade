**Write the function `loan_list`** that joins a members file with a loans file.

`loan_list members_file loans_file`: the **members** file has lines `id name`, every id once. The **loans** file has lines `id book`, one for every book that is out. A member may hold many books or none. Some loan lines carry an id that is not in the members file.

Print:

- a line `id name book` for every book held by a member;
- a line `id name -` for every member who holds no book;
- nothing for loans of unknown ids.

Order these lines by id as a number; lines of the same id go by book name, in text order. After them print one line `free:` followed by a space and the names of the members with no book, in the same order, joined by commas. If every member holds a book, print `free: none`.
