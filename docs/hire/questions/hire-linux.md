# Linux and scripting: 20 questions

**Waiting for the owner's reading: not in the Library.** Made from `packages/api/src/content/library/` by `scripts/library-pages.mjs`: change them there.

### 1. Permissions (easy)

After `chmod 640 pay.log`, what may a member of the file's group, who is not its owner, do with it?

1. ✅ Read it only
   *The three digits are for the owner, the group and everyone else. The group's is 4: read.*
2. Read it and write to it
   *6 is read and write, and it is the owner's digit.*
3. Read it and run it
   *That would be 5: 4 for reading and 1 for running.*
4. Nothing
   *0 is the last digit, for those who are neither the owner nor in the group.*

<sub>lx-mode-640. Worked out again by a program (bash).</sub>

### 2. Text tools (easy)

A line of `jobs.log` can have the word FAILED more than once. What number does `grep -c FAILED jobs.log` print?

1. How many times the word is in the file
   *`grep -o FAILED jobs.log | wc -l` prints that: it puts each find on a line of its own first.*
2. The number of the first line that has it
   *`grep -n` puts line numbers before the lines it finds.*
3. ✅ How many lines have the word
   *`-c` counts lines that match. A line with the word twice is counted once.*
4. How many lines do not have the word
   *That is `grep -vc`.*

<sub>lx-count-lines. Worked out again by a program (bash).</sub>

### 3. Files (easy)

None of the folders in `2026/12/bills` is there yet. Which one command makes all three?

1. `mkdir 2026/12/bills`
   *It makes only the last one, and stops because `2026/12` is not there to put it in.*
2. `mkdir 2026 12 bills`
   *It makes three folders side by side, not one inside another.*
3. `touch 2026/12/bills`
   *`touch` makes an empty file, not a folder, and it too needs `2026/12` to be there.*
4. ✅ `mkdir -p 2026/12/bills`
   *`-p` makes whichever folders on the way are missing, and does not mind those that are there.*

<sub>lx-folders-in-one-go. Worked out again by a program (bash).</sub>

### 4. Shell (easy)

`notes` does not exist yet. What is in it after these three commands?

```bash
echo one > notes
echo two >> notes
echo three > notes
```

1. one, two and three, each on a line
   *The third command would have to use `>>`.*
2. ✅ three
   *`>` empties the file before it writes. `>>` adds at the end; what it added is gone too.*
3. three, then two
   *`>` does not write at the top and keep the rest: it keeps nothing.*
4. one and two; the third command fails because the file is there
   *It fails only if the shell has been told so, with `set -o noclobber`.*

<sub>lx-over-or-after. Worked out again by a program (bash).</sub>

### 5. Disks (easy)

Which command shows how much space is left on each mounted disk?

1. ✅ `df -h`
   *For each mounted file system: its size, what is used, what is left, and where it is mounted.*
2. `du -sh /`
   *It adds up the size of the files under a folder. It says nothing of what is left.*
3. `free -h`
   *This is about the computer's working memory, not its disks.*
4. `ls -lh /mnt`
   *It lists the names in one folder and their sizes.*

<sub>lx-free-space. Worked out again by a program (bash).</sub>

### 6. Shell (medium)

What does this print?

```bash
shop=Pune
bash -c 'echo "[$shop]"'
```

1. `[Pune]`
   *It would after `export shop`: only exported variables go to the programs a shell starts.*
2. `[$shop]`
   *The outer shell does leave the text in single quotes alone. But the inner one reads it as a command, and there the double quotes let it look `shop` up.*
3. ✅ `[]`
   *The inner bash is a new program and was not given `shop`, so for it the variable is empty.*
4. An error that `shop` is not set
   *Bash takes a variable that is not set as empty. `set -u` makes it an error.*

<sub>lx-not-exported. Worked out again by a program (bash).</sub>

### 7. Scripts (medium)

In a plain bash script, `make_backup` fails with status 3 after writing half of its output, and `gzip` does its part without trouble. What does the last line print?

```bash
make_backup | gzip > backup.gz
echo $?
```

1. `3`
   *It would after `set -o pipefail`, or as `${PIPESTATUS[0]}`.*
2. ✅ `0`
   *The status of a pipeline is that of its last command, and `gzip` succeeded. The half backup looks fine.*
3. `1`
   *Bash does not turn a failure inside a pipeline into a 1 of its own.*
4. Nothing: the script stops at the first line
   *Without `set -e` a script goes on after a failure; and with it alone, this pipeline still counts as a success.*

<sub>lx-pipe-status. Worked out again by a program (bash).</sub>

### 8. Scripts (medium)

A folder has one file, `April bill.txt`. What does the second line do?

```bash
name="April bill.txt"
rm $name
```

1. It removes the file: the quotes on the first line keep the name whole
   *They keep it whole in the variable. The second line has none, and it is split when it is used.*
2. It asks before removing, because of the space
   *`rm` asks with `-i`, or for a file that is write-protected. A space makes no difference to it.*
3. It removes every file whose name begins with April
   *That would take a star: `rm April*`.*
4. ✅ It looks for two files, `April` and `bill.txt`, and removes nothing
   *Without quotes the shell splits the value at its space. `rm "$name"` removes the file.*

<sub>lx-name-with-space. Worked out again by a program (bash).</sub>

### 9. Text tools (medium)

`cities` has these four lines: Pune, Agra, Agra, Pune. What number does `uniq cities | wc -l` print?

Answer: **3**

`uniq` drops a line only when it is the same as the one just before it. Pune, Agra and Pune are left: **3**.

2 is what `sort cities | uniq | wc -l` prints, since sorting brings the same lines together. 4 is the file as it was.

<sub>lx-uniq-unsorted. Worked out again by a program (bash).</sub>

### 10. Scheduling (medium)

When does this line of a crontab run the report?

```text
30 2 * * 1 /opt/report.sh
```

1. ✅ At 2:30 in the morning, every Monday
   *The five are minute, hour, day of the month, month, and day of the week; 1 is Monday.*
2. At 2:30 in the morning, on the 1st of every month
   *That is `30 2 1 * *`: the day of the month is the third.*
3. At 2:30 in the morning, every day in January
   *That is `30 2 * 1 *`: the month is the fourth.*
4. Every 30 minutes from 2 o'clock, on Mondays
   *Every 30 minutes would be `*/30`. A plain 30 is one minute of the hour.*

<sub>lx-cron-monday. Checked by reading only.</sub>

### 11. Processes (medium)

What does `kill 4321` do to process 4321, with no option given?

1. Ends it at once; it has no say
   *That is `kill -9`, signal KILL, which a program cannot catch.*
2. ✅ Asks it to end; it can tidy up first, or take no notice
   *Plain `kill` sends TERM. A program may handle it, or ignore it.*
3. Pauses it until `kill -CONT`
   *That is `kill -STOP`.*
4. Only checks whether it is running
   *That is `kill -0`, which sends nothing.*

<sub>lx-plain-kill. Worked out again by a program (bash).</sub>

### 12. Files (medium)

What does `find /var/log/shop -name '*.log' -mtime +7` list?

1. Files ending in .log that were changed in the last seven days
   *That is `-mtime -7`.*
2. The seven .log files that were changed last
   *`find` does not count files. `ls -t` with `head` does something like it.*
3. Files ending in .log that are bigger than 7 MB
   *Size is `-size +7M`.*
4. ✅ Files ending in .log that were last changed eight days ago or more
   *`-mtime` counts whole days, and `+7` is more than seven of them, so eight or more.*

<sub>lx-old-logs. Worked out again by a program (bash).</sub>

### 13. Scripts (medium)

What does this bash script print?

```bash
if [[ 10 > 9 ]]; then
  echo more
else
  echo less
fi
```

1. `more`
   *Inside `[[ ]]`, `>` compares text. `[[ 10 -gt 9 ]]` or `(( 10 > 9 ))` compares numbers, and prints this.*
2. Nothing, and it makes a file called 9
   *`[ 10 > 9 ]`, with single brackets, makes that file, since there `>` sends output to it. Inside `[[ ]]` it does not.*
3. ✅ `less`
   *As text, 10 comes before 9, because 1 comes before 9: the condition is false.*
4. An error: a number is expected
   *Bash takes both as text here, and any two texts can be compared.*

<sub>lx-ten-and-nine. Worked out again by a program (bash).</sub>

### 14. Services (medium)

A server uses systemd. The service `shop` works after `systemctl start shop`, but it is not running after the server restarts. What was left out?

1. `systemctl restart shop`
   *It stops and starts the service now. The next time the server comes up it is the same again.*
2. ✅ `systemctl enable shop`
   *`start` is for now. `enable` has it started each time the server comes up.*
3. `systemctl daemon-reload`
   *It reads service files that were changed. It neither starts nor enables one.*
4. `systemctl status shop`
   *It only shows how the service is.*

<sub>lx-after-restart. Checked by reading only.</sub>

### 15. Permissions (medium)

The folder `reports` has mode 744, and the files in it have 644. What can someone do who is neither its owner nor in its group?

1. ✅ See the names of the files, and nothing else of them
   *4 on a folder lets them read its list of names. Without its `x` they cannot go in, and so cannot reach any file, whatever the file allows.*
2. Read the files, as their own mode says
   *The 644 is never asked about: the way to the files goes through the folder, and it is shut to them.*
3. Open a file if they know its name, but not list the names
   *That is a folder with `x` and without `r`, such as 711.*
4. Nothing at all
   *That would be 740 or 700. The last 4 lets them read the names.*

<sub>lx-folder-no-x. Seen to be so on Linux as another user, by hand (29 Dec 2026).</sub>

### 16. Disks (hard)

`df` says a disk of 100 GB is full. `du`, run as root over the whole of it, finds 40 GB of files. An hour ago someone deleted a log of 60 GB that a running program writes to. Where is the space, and what gives it back?

1. In the wastebasket: empty root's trash folder
   *`rm` has no wastebasket.*
2. In `df`, which is out of date: run `sync`
   *`df` asks the file system each time. `sync` writes out what waits in memory; it frees nothing.*
3. ✅ Still in the log, which the program holds open: restart the program
   *Only the name went. The space is free once no program has the file open. `lsof +L1` lists such files.*
4. In folders `du` cannot see: run it again with `sudo`
   *It was run as root already.*

<sub>lx-lost-space. Worked out again by a program (bash).</sub>

### 17. Scripts (hard)

`app.log` is there and has no line with ERROR. What does this script print?

```bash
set -e
grep -q ERROR app.log
echo "no errors found"
```

1. `no errors found`
   *It never comes to that line. `if ! grep -q ERROR app.log; then echo …; fi` would say it.*
2. `0`, then `no errors found`
   *`-q` makes `grep` print nothing at all; it answers by its status.*
3. An error that ERROR was not found
   *Not finding something is no error to `grep`: it has no message, just the status 1.*
4. ✅ Nothing
   *`grep` ends with status 1 when it finds nothing, and `set -e` stops the script at the first command that does not end with 0.*

<sub>lx-grep-ends-script. Worked out again by a program (bash).</sub>

### 18. Scripts (hard)

`names` has five lines. What does this bash script print?

```bash
count=0
cat names | while read -r line; do
  count=$((count + 1))
done
echo $count
```

1. `5`
   *`while …; done < names`, without the pipe, prints this.*
2. ✅ `0`
   *Each part of a pipeline runs in a shell of its own. The loop counts to 5 in its own `count`, and the script's stays 0.*
3. `1`
   *The count does go up at each line; it is lost when the loop ends.*
4. Nothing: `count` is not set after the loop
   *The script's own `count` was set on the first line, and nothing has touched it.*

<sub>lx-count-in-pipe. Worked out again by a program (bash).</sub>

### 19. Permissions (hard)

The folder `/srv/team` belongs to the group `design`, and its members can all write in it. But each new file belongs to its maker's own group, so the others cannot change it. What makes new files there belong to `design`?

1. ✅ `chmod g+s /srv/team`
   *With this bit on a folder, what is made inside takes the folder's group.*
2. `chmod +t /srv/team`
   *The sticky bit lets people remove only their own files, as in `/tmp`. The group stays as it was.*
3. `chmod -R 777 /srv/team`
   *It opens the files that are there now to everyone on the server. New ones come as before.*
4. `chgrp -R design /srv/team`
   *It sets right the files that are there now, and not those made tomorrow.*

<sub>lx-shared-folder. Seen to be so on Linux as another user, by hand (29 Dec 2026).</sub>

### 20. Processes (hard)

A server with 4 cores answers slowly. Its load average is 16, the processors are 85% idle, and `ps` shows a dozen processes in state `D`. What are they most likely waiting for?

1. For a free processor
   *The processors are nearly idle, and a process that waits for one is in state `R`.*
2. For their parent to collect them
   *Those are zombies, state `Z`. They use nothing and do not count in the load.*
3. ✅ For a disk or a network file system to answer
   *`D` is a sleep that cannot be interrupted, nearly always for reading or writing. Linux counts it in the load, so the load is high while the processors rest.*
4. For someone to type
   *A process that waits for a key sleeps in state `S`, and does not count in the load.*

<sub>lx-load-waiting. Checked by reading only.</sub>
