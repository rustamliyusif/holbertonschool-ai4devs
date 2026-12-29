# Reflection on AI-Assisted Debugging

## Introduction

For this project I used an AI assistant, Claude, to debug five small programs in Python, JavaScript and C. Each one had a different kind of bug: a syntax error, a logical error, a runtime exception, a misuse of data types and an off-by-one loop. The assistant could run the code itself, so its diagnoses were based on real output. I required edge cases and real results for every fix.

## AI Strengths

The easiest bug was the missing colon in `bug1.py`. Python's own message already pointed to the line, so the assistant only had to confirm it. The crash in `bug3.js` was also easy to locate, because the stack trace gave the exact line and property.

The assistant was good at explaining causes, not just symptoms. For `bug4.js` it connected a strange total and a wrong sort order to one cause: the values were strings. Comparing alternatives was useful too, because it showed why some fixes that look right are not.

## AI Weaknesses

The first suggestion was often incomplete. The log for `bug3.js` says: "Optional chaining alone stops the crash but prints `Bob - undefined`." The error was gone, but the label was still useless. The median fix gave the right answer for the sample list and then failed on an empty one.

The hardest bugs were the silent ones. `bug5.c` compiled without warnings and printed an empty string, so there was no error message to follow. Changing only `<=` to `<` looked reasonable and still did not work. With `bug2.py`, the wrong answer looked plausible, and nobody would notice it without knowing the expected value.

## Human Role

An assistant can only compare output with what I say I expect. Someone has to know that the median should be 180, or decide that a missing address should be shown clearly instead of hidden. Those are decisions about what the program is for.

Asking for edge cases mattered most. Without that requirement, the blank price field that counts as zero could easily have been missed. My trust in the suggestions is therefore moderate. I trust the explanation of an error message quite a lot, but I trust a fix only after it has been run on normal and unusual input.

## Conclusion

I did not time the work, so I cannot give a number. My impression is that AI makes finding the cause faster, especially when there is a clear error. Checking the fix still takes time, and accepting the first answer would only have moved some bugs to a later day. For a missing colon, reading the error message myself is just as quick. Next time I will write down the expected output and the edge cases before I ask for help.
