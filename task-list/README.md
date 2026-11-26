# Milestone 3: Small task list

**Live:** [https://csaisreeharshini-svg.github.io/edbytes-fsd-internship/task-list/](https://csaisreeharshini-svg.github.io/edbytes-fsd-internship/task-list/)

![Task list](screenshots/desktop.png)

## What I changed
- **Add:** the form trims the text. Blank text is rejected with a message. Other text is pushed to the list, then `save()` and `render()` run and the input is cleared.
- **Delete:** every task has its own Delete button. It removes that task with `splice(index, 1)`, then calls `save()` and `render()`.
- **Undo (stretch):** after a delete, an Undo button puts the task back in the same place.
- Uses the supplied load/save helpers (`localStorage` key `practice-tasks`) after every change. I wrapped `save()` in try/catch, so a full or blocked storage shows a message and does not break the page.
- Task text is set with `textContent`, so typed HTML is shown as plain text.
- Design: a sheet of ruled notebook paper. All rows sit on the same 2.5rem line height, so text and ruling stay aligned. It also has a dark mode.

## Test note
1. Typed only spaces, pressed Add. It showed "Type something first. Blank tasks are not added." Nothing was saved.
2. Added "Buy notebook", "Finish quiz project" and `<b>not bold</b>`. All three showed, and the last one appeared as plain text.
3. Deleted "Finish quiz project". Saved value: `["Buy notebook","<b>not bold</b>"]`.
4. Refreshed the page. The same two tasks came back. `screenshots/after-refresh.png`
5. Deleted "b" from `a, b, c` and pressed Undo. The list was back to `a, b, c`.

## One thing I learned
Each Delete button keeps the index it was created with, so the list has to be re-rendered after every change.
