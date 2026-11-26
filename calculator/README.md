# Milestone 5: Four-operation calculator

**Live:** [https://csaisreeharshini-svg.github.io/edbytes-fsd-internship/calculator/](https://csaisreeharshini-svg.github.io/edbytes-fsd-internship/calculator/)

![Calculator](screenshots/desktop.png)

## What I changed
- Four explicit functions: `add`, `subtract`, `multiply` and `divide`.
- Reads both inputs. A blank box gives "Enter a number in A." (or B) and moves focus to that box. Non-numeric values give "Numbers only, please." The values are converted with `Number()` and checked with `Number.isFinite()`.
- A `switch` picks the operation. Division by zero gives "Cannot divide by zero." The code never uses `eval`.
- Results are rounded to 10 decimal places, so 0.1 + 0.2 shows 0.3.
- Stretch: keyboard shortcuts (type a number, then press + - * /), Esc to clear, and a paper "tape" that keeps the last 8 results.
- Design: a small desk calculator with a green LCD screen, chunky keys and a printed tape. It has a dark mode.

## Test examples
| A | B | Operation | Result |
|---|---|---|---|
| 12 | 3 | Add | 12 + 3 = 15 |
| 12 | 3 | Subtract | 12 − 3 = 9 |
| 12 | 3 | Multiply | 12 × 3 = 36 |
| 12 | 3 | Divide | 12 ÷ 3 = 4 |
| 7 | 0 | Divide | Cannot divide by zero. (`screenshots/divide-by-zero.png`) |
| (blank) | 5 | Add | Enter a number in A. |
| 0.1 | 0.2 | Add | 0.1 + 0.2 = 0.3 |
| -5 | 2 | Add | -5 + 2 = -3 |

## One thing I learned
A number input returns a string, so `"12" + "3"` would give `"123"`. Converting with `Number()` first fixes that.
