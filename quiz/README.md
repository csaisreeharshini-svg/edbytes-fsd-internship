# Milestone 4: Three-question quiz

**Live:** [https://csaisreeharshini-svg.github.io/edbytes-fsd-internship/quiz/](https://csaisreeharshini-svg.github.io/edbytes-fsd-internship/quiz/)

![Quiz](screenshots/desktop.png)

## What I changed
- `render()` reads the supplied `questions` array and shows one question with a big "01 / 03" counter and one button per choice.
- An answer is accepted once only (the `answered` flag, and the buttons are then disabled), so no question can be counted twice.
- Feedback shows text and a symbol, not just colour. The right answer gets "✓ Right answer", and a wrong pick gets "✗ Your pick".
- Next will not move on without an answer. After question 3 a score screen shows "X/3" and a review of every answer.
- Stretch: a Play again button, a 3-step progress bar, and keyboard play (keys 1 to 3 to answer, Enter for next).
- Design: a poster style with yellow stock, black ink and condensed numbers. It has a dark mode and respects reduced motion.

## Results
| Run | Answers | Feedback | Score |
|---|---|---|---|
| Correct | h1, CSS, 7 | Correct, Correct, Correct | **3/3** (`screenshots/correct-run.png`) |
| Mixed | h1, SQL, 5 | Correct, Incorrect, Incorrect | **1/3** (`screenshots/mixed-run.png`) |
| Boundary: Next with no answer | none | "Pick an answer first." It stays on the same question. | none |
| Boundary: right answer clicked twice on Q1, then two wrong | h1 ×2, C++, 5 | counted once | **1/3** |
| Keyboard only | 1, 1, 2 with Enter | Correct ×3 | **3/3** |

## One thing I learned
Disabling buttons alone is not enough, because a script or a key press can still call the handler. The `answered` flag in the code is what really stops double counting.
