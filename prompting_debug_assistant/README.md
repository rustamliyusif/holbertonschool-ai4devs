# Prompting a Debug Assistant

Five short programs, each with one deliberate bug, debugged with an AI assistant (Claude). Every fix was run and tested before it was accepted.

| Bug | Language | Issue type |
| --- | --- | --- |
| bug1 | Python | Syntax error |
| bug2 | Python | Logical error |
| bug3 | JavaScript | Runtime exception |
| bug4 | JavaScript | Misuse of data types / library |
| bug5 | C | Off-by-one / loop logic |

## Contents

- `bug_snippets/`: the buggy files, `bug_descriptions.md` and `ai_debug_log.md`
- `bug_fixes/`: the corrected files and `fix_validation.md`
- `bug_reports.md`: summary, root cause, resolution and lesson for each bug
- `reflection.md`: reflection on AI-assisted debugging

## Running the fixed files

From `bug_fixes/`:

```sh
python3 bug1_fixed.py
python3 bug2_fixed.py
node bug3_fixed.js
node bug4_fixed.js
gcc -Wall -Wextra bug5_fixed.c -o bug5_fixed && ./bug5_fixed
```

Tested with Python 3.13.7, Node.js 26.15.0 and GCC 6.3.0 (MinGW).
