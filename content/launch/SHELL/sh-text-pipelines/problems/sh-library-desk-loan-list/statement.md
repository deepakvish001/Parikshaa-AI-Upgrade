A library keeps two files. The **members** file has lines `id name`; every id appears once. The **loans** file has lines `id book`, one for every book that is out. A member may hold many books or none. Some old loan lines carry an id that is no longer in the members file.

**Write the function `loan_list`.** `loan_list members_file loans_file` prints:

- a line `id name book` for every book held by a member;
- a line `id name -` for every member who holds no book;
- nothing for loans of unknown ids.

Order these lines by id as a number; lines of the same id go by book name, in text order. After them print one line `free:` followed by a space and the names of the members with no book, in the same order, joined by commas. If every member holds a book, print `free: none`.
