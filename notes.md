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

## Objects and JSON (Task 2)

1. G2 and G3 look similar. Why did only G3 change the original object?
   G2 used spread (`{ ...record }`), which builds a new object, so changing the copy left record alone. In G3, `same = record` only copied the reference, so same and record are two names for one object and changing one changes the other.
2. Why is F2 undefined, and how would you fix it?
   read is an arrow function, and arrow functions do not get their own this, so this is the global object, which has no label. Writing it as a method, `read() { return this.label; }`, makes this the broken object and returns "arrow".
3. When is ?? better than || ?
   When a falsy value such as 0 or "" is a real, valid value. ?? only replaces null or undefined, so a mark of 0 is kept, while || would replace 0 with the default.
4. Which error name did JSON.parse produce for single-quoted text?
   SyntaxError (JSON requires double quotes around keys and strings).
5. localStorage can only keep text. How do JSON.stringify and JSON.parse solve this?
   JSON.stringify turns an array or object into a JSON string that localStorage can store, and JSON.parse turns that string back into a real array or object when we load it.

## Sorting

Without the copy, `list.sort()` sorted the real records array in place, so after choosing Highest percentage `records[0].id` was 10 instead of 1: changing the view changed the data, which is why visibleRecords always sorts a copy (`[...records]`).

## Validator tests in the Console (Task 5)

| Console input | Result |
|---------------|--------|
| `rules.course("cit331")` | `""` (valid, lowercase is upper-cased first) |
| `rules.course("CIT3315")` | `"Use a course code like CIT331 (3 or 4 letters, then 3 digits)."` |
| `rules.total("0")` | `"Total marks must be a whole number from 1 to 200."` |
| `validateRecord({ course: "CIT331", type: "Quiz", obtained: "12", total: "10", date: "2026-01-01" })` | `{obtained: "Marks obtained cannot be more than the total."}` |

The validators work before any form code exists because they are pure functions.

## Form tests (Task 5)

| Test | Result |
|------|--------|
| Add record with an empty form | Five error messages, red borders, focus moves to Course code |
| cit999, Quiz, 12 / 10, date in 2099 | Course accepted; "Marks obtained cannot be more than the total."; "Pick a date that is not in the future." |
| Marks fixed to 9, past date, Add | "Record added.", form clears, Records = 13, CIT999 row in the table |
| Tab out of an invalid field | Its message appears on blur |
| `<b>x</b>` as course code | Rejected by the course rule, no HTML gets in |
| Reload | New record is gone (nothing saved yet, fixed in Task 6) |

## Validation

Removing novalidate hands checking to the browser: for any built-in constraint it fails (for example a decimal in Total marks, which breaks the default step of 1) it shows its own pop-up bubble and blocks the submit, so our code never runs and our accessible messages are skipped. (Our inputs have no required attribute, so a completely empty form still reaches our JavaScript.) That is why novalidate stays on. The anchors ^ and $ force the whole value to match the pattern from start to end; without ^ the regex only needs to find a match at the end, so 123CIT331 was accepted, and with ^ put back it is rejected again.

## Backup tests (Task 6)

| Test | Result |
|------|--------|
| Remove a row, reload | Row disappears and stays gone |
| Export JSON | Pretty-printed JSON in the box, "Exported N records." |
| `{bad` then Import | "That is not valid JSON: ..." with the browser's error text |
| `{"a":1}` then Import | "The JSON must be an array of records." |
| Array with `"obtained": "x"` in record 1 | "Record 1 is not valid. Nothing was imported." |
| Export, Clear all, paste back, Import | All records return, ids renumbered from 1 |
| Clear all, then Load sample data | "No records to show." with zero stats, then the 12 sample records |

## Storage and security

1. Why did the hostile record not appear?
   loadRecords filters every stored item through isValidRecord, which runs the same validators as the form. The course `<img src=x onerror=...>` fails the course-code regular expression, so that record was thrown away and only the valid CIT331 record was drawn. Broken JSON (`{broken`) was caught by try/catch, logged as "Saved data is broken:" and the page fell back to the sample data.
2. Which two defences protected you?
   Validating data when it is loaded (never trusting localStorage, because the user can edit it), and drawing every cell with textContent instead of innerHTML, so even if bad text got through it would be shown as plain text and never run as HTML or script (the demo showed textContent printing `<b>hi</b>` literally while innerHTML made it bold).
3. Why is validating on the client alone never enough?
   Anyone can open DevTools, switch off or change our JavaScript, edit localStorage or send requests directly, so client-side checks are only for a good user experience; a real application must validate again on the server.

## Bug log (Task 7)

| # | Symptom (what I saw) | Cause | Fix |
|---|----------------------|-------|-----|
| 1 | `double(4)` returned `undefined` instead of 8 | The arrow function has curly braces but no `return`, so it calculates n * 2 and throws the result away | Removed the braces: `const double = (n) => n * 2;` |
| 2 | `sortNumbers` gave `[1,10,100,9]` | `sort()` with no compare function turns numbers into text and sorts them alphabetically | Added a numeric compare: `.sort((a, b) => a - b)` |
| 3 | `isPass(50)` gave `false` | `>` leaves out exactly 50, but 50% is a pass | Changed to `percentage >= 50` |
| 4 | `total([1, 2, 3])` gave `null` (NaN) | `i <= numbers.length` runs one extra time and reads `numbers[3]`, which is undefined, and 6 + undefined is NaN | Changed the condition to `i < numbers.length` |
| 5 | `average([])` gave "ERROR: Reduce of empty array with no initial value" | `reduce` with no starting value throws on an empty array | Return 0 when the array is empty and give reduce a starting value of 0 |
| 6 | `removeId` gave `[{"id":1},{"id":1}]` | `item.id = id` assigns instead of comparing, so it changes every item and the result (1) is truthy, so every item is kept | Compare with `item.id !== id` |
| 7 | `cheapNames` gave `undefined` | `forEach` always returns undefined; it does not build a new array | Used `.map(i => i.name)` after the filter |
| 8 | `withMarks` gave `[9,9]` | `const copy = record` copies the reference, not the object, so the original changed too | Made a real copy with spread: `return { ...record, obtained: marks };` |
| 9 | `parseOrEmpty("not json")` gave "ERROR: Unexpected token ..." | `JSON.parse` throws a SyntaxError on invalid text and nothing caught it | Wrapped it in `try/catch` and return `[]` in the catch |
| 10 | `isCourseCode` gave `[true,true]`, so "CIT3315" passed | Without `^` and `$` the pattern only has to match part of the text | Anchored it: `/^[A-Z]{3}\d{3}$/` |

Result after all fixes: **10 of 10 tests pass**.
