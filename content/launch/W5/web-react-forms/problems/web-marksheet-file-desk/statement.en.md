A college takes marksheets as files, but nobody looks at the file yet. **Make the component `MarksheetForm` in `marksheet-form.jsx` work.** The other files are fixed. Keep the label and the ids. The sample buttons put a file in the field, as if you had chosen it.

- **Right kind:** `type` is `application/pdf` or `image/jpeg`. The name does not count. **Right size:** at most 2 MB (`2 * MB`).
- **A good file:** `#picked` says `marksheet.pdf, 240 KB`. Use `sizeText` from `file-size.js`.
- **A wrong file:** `#problem` says `Choose a PDF or a JPG file` or `The file is larger than 2 MB`.
- A new file, even a wrong one, takes the place of the old one. A wrong file is not kept: the field is empty.
- With no file, `#picked` says `No file chosen yet` and there is no **Remove** button.
- **Remove** empties the field itself, so the same file can be chosen again. The focus goes to the field.
- **Send the marksheet** never loads the page again. `#sent` says `Sent: marksheet.pdf` and the field is empty. Without a file, `#problem` says `Choose your marksheet first`.
- Choosing a file, Remove and Send each clear the old message.

**Example.** Press `letter.txt`: `Choose a PDF or a JPG file`. Press `marksheet.pdf`: now the line says `marksheet.pdf, 240 KB`.
