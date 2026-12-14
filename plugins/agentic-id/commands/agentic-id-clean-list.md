---
description: Clean a lead or CRM list - mark duplicate people and companies and check which emails are real, within a budget you agree first
argument-hint: "<path to a .csv file, or the rows> [budget in credits]"
---

Clean this list with the `clean-a-list` skill: $ARGUMENTS

If no file or rows were given, ask for them.

Work it with the hosted Agentic ID tools only. Read the file yourself (header and rows); never run
a command-line tool or script. For more than about 50 rows, offer to work the first 50 as a sample.
Agentic ID also has a separate command-line tool for big files, which the user installs and runs
themselves (see the plugin README). You never run it, install it or check for it.

Always start with the skill's free first step: tell the user the row count, the columns that will
be used, how many rows hold only personal data (never sent), and the most each step could cost.

Then:
- If the user already gave a budget in credits (in this request or earlier), go on and do the
  paid steps inside that budget without asking again. Every paid call gets `max_credits`, and the
  caps of all calls add up to the budget or less.
- If they gave no budget, stop after the estimate and ask for a number of credits.
- Never overwrite the user's original file.
