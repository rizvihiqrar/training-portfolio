# Help Desk Ticketing Lab

| Lab Card | |
|---|---|
| Id | lab-ticketing |
| Level | Beginner |
| Hours | 4 |
| Summary | Set up a free ticketing system, work six mock tickets, and write notes a real support team would accept. |
| Resume Line | Set up an open-source ticketing system in a home lab and worked and closed six mock tickets, writing clear notes with symptom, steps tried, fix and follow-up. |

## Overview

A ticket is a written record of one person's problem and what was done about it. On a real team, the notes matter as much as the fix: the next tech, or you next month, has to understand what happened without asking. This lab sets up a free ticketing system, gives you six mock tickets, and shows what a good note looks like next to a weak one.

The system used here is osTicket, a free open-source ticketing tool. You can use another free tool, such as Zammad, and the notes habits stay the same. All people and tickets are mock and illustrative.

## What You Need

| Item | Notes |
|---|---|
| [osTicket](https://osticket.com/download/) | Open source. Its download page lists PHP 8.2 to 8.4 and MySQL 5.5 or later. Check the project's GitHub page for the current licence before you rely on it. |
| A web server with PHP and MySQL | Easiest: a free [XAMPP](https://www.apachefriends.org/) install on Windows, or a Linux virtual machine. |
| Alternative: [Zammad](https://zammad.org/) | Open source, runs best in Docker. The pricing page could not be read when this guide was written, so verify what is free before you choose it. |

## Lab Steps

### Part 1: Install the Ticketing System

1. Install XAMPP and start Apache and MySQL from its control panel.
2. Download osTicket and copy its `upload` folder into the web folder as `osticket`. Copy `include/ost-sampleconfig.php` to `include/ost-config.php`.
3. Open `http://localhost/osticket/setup/` and follow the installer. Use a database called `osticket`, and make a mock admin user such as `admin` with a password you write in your notes.
4. When it finishes, remove write access to `ost-config.php` and delete the `setup` folder, as the installer tells you to.
5. Sign in to the staff panel at `http://localhost/osticket/scp/`.

*Screenshot to capture: the staff panel dashboard, empty, with no real email address visible.*

### Part 2: Work Six Mock Tickets

Create each one from Tickets, then New Ticket, using a mock customer name from the table. Work it, add a note and close it.

| No. | Mock customer | Problem | Likely fix |
|---|---|---|---|
| 1 | Priya Nair | Cannot sign in after a holiday | Password expired: reset and force a change |
| 2 | Tom Alder | Printer shows offline | Wrong port after a router change: re-add the printer |
| 3 | Mei Chen | Email will not send, three tries | Mailbox full: clear it and set a size alert |
| 4 | Sam Okoye | New hire starts Monday | Create the account and give it the Sales group access |
| 5 | Dana Brook | Laptop very slow since Tuesday | Startup programs: disable two and restart |
| 6 | Priya Nair | Same sign-in problem again | Second time in a month: find the cause, not only the fix |

### Part 3: Write Notes People Can Use

A good note answers five questions: what was reported, what you checked, what you changed, what the result was, and what happens next.

Weak note on ticket 2:

```text
Fixed printer.
```

Good note on ticket 2:

```text
Reported: Tom's printer shows Offline since this morning.
Checked: printer is on and has a network light; Tom can ping it (192.168.1.40).
Cause: the printer port still pointed to the old address 192.168.1.31.
Changed: edited the port to 192.168.1.40 and printed a test page.
Result: test page printed. Tom confirmed.
Next: asked Tom to tell us if it goes offline again. Closing.
```

Weak note on ticket 1:

```text
Reset password. User ok.
```

Good note on ticket 1:

```text
Reported: Priya cannot sign in; message says password has expired.
Checked: account is enabled and not locked; password last set 92 days ago.
Changed: reset to a temporary password, set to change at next sign-in.
Result: Priya signed in and chose a new password while on the call.
Next: none. Closing.
```

Notes checklist, to read before every close:

- [ ] It says what was reported, in the user's words
- [ ] It says what you checked, so nobody repeats it
- [ ] It says what you changed, and the result
- [ ] It names no password and no private detail
- [ ] It says what happens next, even if that is "none"
- [ ] Someone else could pick it up cold

Rewrite the weak note for tickets 3 to 6 in the same five-part form. Ticket 6 should say why the issue came back, and link back to ticket 1.

*Screenshot to capture: one closed ticket thread showing a good note.*

### Part 4: Count and Close

1. Open each ticket, set the status to Closed, and check it moved off the open list.
2. In the staff panel open Dashboard and read the closed count and the average response time.

## Check List

- [ ] osTicket opens at the staff panel and the `setup` folder is gone
- [ ] Six mock tickets exist, each with a customer and a priority
- [ ] Every ticket has a note with all five parts
- [ ] Ticket 6 refers back to ticket 1
- [ ] No ticket or note holds a real name, email address or password
- [ ] All six tickets show as closed

## Resume Line

Set up an open-source ticketing system in a home lab and worked and closed six mock tickets, writing clear notes with symptom, steps tried, fix and follow-up.

To talk through in an interview:

- How you wrote a note so that someone else could carry on
- What you did with a ticket that came back (ticket 6), and why
- Which note you rewrote, and what was missing from the first one

## About This Guide

Drafted by Claude for Iqrar Rizvi. osTicket's requirements come from its download page; its licence and the Zammad pricing were not readable when this guide was written, so verify both before you rely on them. All names and tickets are mock and illustrative. No screenshots are included: each placeholder line says what to capture.
