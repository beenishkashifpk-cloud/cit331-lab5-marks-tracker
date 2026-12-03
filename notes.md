## Predictions (Task 1)

| Line | My prediction | Actual |
|------|---------------|--------|
| C1 | 101 | 101 |
| C2 | 102 | 102 |
| C3 | 1 | 1 |
| C4 | true | true |
| C5 | false | false |
| Order of D1 to D5 | D1, D2, D3, D5, then D4 one second later | D1, D2, D3, D5, D4 (D4 after one second) |

other() started at 1 while nextId() kept counting because every call of makeCounter creates its own private count variable: nextId's count started at 100 and is remembered between calls by the closure, while other has a separate count that started at 0.

## Hoisting

Error message: `Uncaught ReferenceError: Cannot access 'isPass' before initialization`

A function declaration (percent) is hoisted with its body, so it can be called before the line where it is written; an arrow function stored in a const (isPass) is in the "temporal dead zone" until its line runs, so calling it earlier throws a ReferenceError.

## this

read should be written as a short method (`read() { return this.label; }`) because an arrow function has no this of its own; it takes this from the surrounding code (the global scope), so this.label is undefined instead of "arrow".
