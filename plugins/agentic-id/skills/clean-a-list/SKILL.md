---
name: clean-a-list
description: Clean a lead or CRM list before it is used - find duplicate people and companies by resolving every row to one Agentic ID, check which emails are real, separate personal addresses and shared mailboxes, and hand back the same file with verdict and duplicate columns. Use for "dedupe this CSV", "clean my HubSpot / Salesforce export", "which of these emails will bounce", "check this event list before we import it", "how many real people are in this list", "prepare this list for a campaign".
---

# Clean a list

List hygiene with Agentic ID. The output is the user's own file with extra columns; nothing is
deleted, merged or imported for them.

## 0. Which route

Everything here uses the hosted Agentic ID tools. Nothing is run on the user's computer.

- **A pasted list, or a CSV file of up to about 50 rows:** work it with the hosted tools (step 4).
  To read a file, read its header and rows yourself; do not paste the rows back into the chat.
- **More than about 50 rows:** offer to work the first 50 as a sample, and say that a whole large
  file is better cleaned outside the chat. Agentic ID also has a separate command-line tool for big files, which the user installs and runs
  themselves (see the plugin README). You never run it, install it or check for it.

## 1. Look at the list first (free)

Read the header and a few rows. Work out, without calling anything:
- the row count, and which columns hold work emails, LinkedIn URLs, names, companies and domains;
- how many rows hold only personal data (gmail.com and the like): they are never sent;
- the most each step could cost: validate 1 per distinct work email, resolve up to 1 per row.

Tell the user those numbers. If they already gave a budget in credits, go on within it; if not,
ask for one and stop.

## 2. Sample, then run

Start with a sample of up to 20 rows and read what comes back: if most addresses are refused or
`invalid`, tell the user before spending on the rest. Then the rest of the list, within the
agreed budget. The caps of all calls add up to the budget or less.

If the user wants a file back, write a new file next to theirs (`<name>.clean.csv`) with the extra
columns below, when your app can write files. Never overwrite the user's original file.

If you stop at the budget, say how many rows were left and what it would cost to finish. If a
call fails part-way, say which rows were done; only those were charged. Never call a partial run
done.

If a data source behind Agentic ID was down, say so in one line, with what was charged. Nothing is charged for what the down source did not deliver; results that did come back are charged as usual.

## 3. Read the result

These are the columns to add when you write a file back, and the words to use in the chat.

| Column | Values | Meaning |
| --- | --- | --- |
| `email_verdict` | `valid` | Keep |
| | `catch-all` | The server accepts everything; not proven. Keep, send carefully |
| | `unknown` | No answer this time. Not a verdict against it; re-check later |
| | `invalid` | Will bounce. Remove from sends |
| | `rejected` | `email_reason` says why: personal mailbox, disposable, malformed |
| | `not_checked` | The budget ran out before this row |
| `resolve_outcome` | `known`, `new` | Has an `agentic_id` |
| | `review`, `conflict` | Needs a person to look; never auto-merge these |
| | `unresolvable`, `skipped` | Not enough to identify, or only personal data |
| `resolve_note` | a few words | Why a row has no ID: personal data only, a name alone, the cap was reached |
| `same_id_as_row` | a data row number | This row is the same person or company as that earlier row. Data rows are counted from 1 under the header, so data row 3 is line 4 of the file |

## 4. Working the rows (hosted tools)

- `validate` with `emails` (all of them in one call) and `max_credits` set to the number of
  addresses (1 each).
- Then `resolve` once per row with `max_credits: 1`, and group the rows by the `id` that comes
  back: rows with the same `id` are duplicates. Agree the budget first (up to 1 credit per row;
  over 10 needs a number from the user).
- Report the same counts as below, in the chat or as a CSV the user asked for.

## 5. Report

Give counts, not rows:
- rows in, distinct people or companies (distinct `agentic_id`), duplicate rows;
- emails by verdict; how many personal addresses and shared mailboxes (sales@, info@);
- rows that need a person (`review`, `conflict`);
- credits charged per step against the budget, and where the output file is.

Then say what you would do next and ask: remove duplicates, suppress `invalid`, enrich the gaps.
Do none of it without a yes.

## Rules

- Personal emails and phone numbers are never sent; they show up as `rejected` or `skipped`.
  Do not move them into another column to get them through.
- A duplicate is two rows with the same `agentic_id`, not two rows that look alike. Same name at
  two companies is two people until Agentic ID says otherwise.
- Do not paste rows from the file into the chat beyond a short sample the user can already see,
  and never repeat a personal email address or phone number from the file: say "data row 7"
  instead.
- Never run a command-line tool or a script to work the list. Agentic ID also has a separate command-line tool for big files, which the user installs and runs themselves (see the plugin README). You never run it, install it or check for it.
