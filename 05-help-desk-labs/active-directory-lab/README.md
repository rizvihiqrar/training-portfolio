# Active Directory Home Lab

| Lab Card | |
|---|---|
| Id | lab-active-directory |
| Level | Beginner |
| Hours | 5 |
| Summary | Build a mock office domain in a virtual machine, join a Windows 11 PC to it, and handle password resets, lockouts, group changes and one Group Policy. |
| Resume Line | Built and ran a mock Active Directory domain in a home lab: created users and organizational units, joined a Windows 11 client, handled password resets, lockouts and group membership, and deployed a Group Policy. |

## Overview

Most offices keep their people, computers and rules in one list called Active Directory. A help desk uses it every day: someone forgets a password, someone is locked out, someone joins the team and needs the right shared folders. In this lab you build a small version of that list on your own computer, so you can practise those jobs without touching a real company.

Two virtual machines do the work. One is the domain controller, which is the server that holds the list. The other is a Windows 11 PC that joins it. All names below (the `larkfield.local` domain, the users and the groups) are mock and illustrative.

## What You Need

| Item | Notes |
|---|---|
| A computer with 16 GB of memory | 8 GB is possible but slow. About 80 GB of free disk space. |
| [VirtualBox](https://www.virtualbox.org/wiki/Downloads) or Hyper-V | VirtualBox is free for personal use. Hyper-V is built into Windows 10 and 11 Pro, but not Home. |
| [Windows Server 2022 evaluation ISO](https://www.microsoft.com/en-us/evalcenter/evaluate-windows-server-2022) | Free from Microsoft. The page says the evaluation lasts 180 days. Use the "Desktop Experience" install so you get windows to click on. |
| A Windows 11 ISO | From Microsoft's download page. Without a licence key it still installs for practice, but verify the current terms on that page. Windows 11 needs TPM and Secure Boot; Hyper-V provides both, and VirtualBox 7 can too. If that fights you, a Windows 10 client works for every step. |

Verify before you start: the evaluation length and edition names change when Microsoft publishes a new version, so read the download page, not only this guide.

## Lab Steps

### Part 1: Build the Domain Controller

1. Create a virtual machine called `LF-DC01` with 2 CPUs, 4 GB of memory and a 60 GB disk. Attach the Server ISO and install Windows Server with Desktop Experience.
2. Give it a fixed address. Put it on an internal network (VirtualBox: Internal Network; Hyper-V: a private switch) so it cannot reach the real network. Use `192.168.50.10`, mask `255.255.255.0`, and set the DNS server to itself, `192.168.50.10`.
3. Rename the computer to `LF-DC01` and restart.
4. In Server Manager choose Add Roles and Features, tick Active Directory Domain Services, and install it.
5. Click the yellow flag, then Promote this server to a domain controller. Choose Add a new forest and name it `larkfield.local`. Set a Directory Services Restore Mode password and keep it in your notes.
6. Let it restart, then sign in as `LARKFIELD\Administrator`.

*Screenshot to capture: Server Manager showing AD DS and DNS both green after the restart.*

### Part 2: Add Organizational Units, Groups and Users

An organizational unit (OU) is a folder in the list. Groups say who gets access to what.

1. Open Active Directory Users and Computers from the Tools menu.
2. Right-click `larkfield.local`, choose New, then Organizational Unit. Make `Staff`, `Computers` and `Groups`.
3. In `Groups` make three security groups: `Sales`, `Support` and `Finance`.
4. In `Staff` make five mock users, for example Priya Nair, Tom Alder, Mei Chen, Sam Okoye and Dana Brook. Give each a sign-in name such as `pnair`. Set a first password and tick User must change password at next logon.
5. Put each user in one group by opening the user, choosing Member Of, and adding the group.

*Screenshot to capture: Active Directory Users and Computers with the three OUs open and the five users listed.*

### Part 3: Join a Windows 11 PC

1. Create a second virtual machine `LF-PC01` on the same internal network and install Windows 11.
2. Give it the fixed address `192.168.50.21`, mask `255.255.255.0`, with DNS set to `192.168.50.10`. This matters: the PC finds the domain through DNS.
3. Open Settings, then System, About, then Domain or workgroup, and choose Domain. Enter `larkfield.local` and sign in as `LARKFIELD\Administrator`.
4. Restart and sign in as `LARKFIELD\pnair`. Windows asks for a new password, as you set it up to.
5. Back on the server, drag `LF-PC01` from the default Computers folder to your `Computers` OU.

*Screenshot to capture: the Windows 11 System, About page showing the full computer name `LF-PC01.larkfield.local`.*

### Part 4: Work Three Everyday Tickets

Do each one on the server, then prove it from the PC.

Do this before the second ticket: a new domain has no lockout limit, so without it Mei is never locked out. Set it first: open Group Policy Management, edit Default Domain Policy, then Computer Configuration, Policies, Windows Settings, Security Settings, Account Policies, Account Lockout Policy, and set the threshold to 5 invalid attempts. On the PC run `gpupdate /force`.

| Mock ticket | What to do |
|---|---|
| Tom forgot his password | Right-click Tom Alder, choose Reset Password, set a temporary one and tick User must change password at next logon. Sign in as Tom on the PC to prove it. |
| Mei is locked out | Sign in to the PC as `mchen` with a wrong password five times. Back on the server open Mei's account, Account tab, and tick Unlock account. Verify she can sign in. |
| Sam moved from Sales to Finance | Open Sam's Member Of tab, remove `Sales`, add `Finance`. Run `gpresult /r` on the PC after Sam signs in again and read the group list. |


### Part 5: Push a Group Policy

1. Open Group Policy Management. Right-click the `Staff` OU and choose Create a GPO in this domain, and Link it here. Call it `Staff Desktop Rules`.
2. Edit it: User Configuration, Policies, Administrative Templates, Control Panel, Personalization. Turn on Enable screen saver and Screen saver timeout, set to 600 seconds.
3. On the PC, sign in as a Staff user and run `gpupdate /force`, then `gpresult /r`. `Staff Desktop Rules` should appear under Applied Group Policy Objects.

*Screenshot to capture: the `gpresult /r` output with `Staff Desktop Rules` listed as applied.*

## Check List

- [ ] `LF-DC01` shows AD DS and DNS running in Server Manager
- [ ] The domain `larkfield.local` has three OUs: `Staff`, `Computers` and `Groups`
- [ ] Five mock users exist, each in one group
- [ ] `LF-PC01` is joined, sits in the `Computers` OU and a Staff user can sign in
- [ ] A password reset forces a new password at next sign-in
- [ ] A locked account is unlocked and the user signs in again
- [ ] A group change shows up in `gpresult /r` after a new sign-in
- [ ] `Staff Desktop Rules` appears as applied on the PC

## Resume Line

Built and ran a mock Active Directory domain in a home lab: created users and organizational units, joined a Windows 11 client, handled password resets, lockouts and group membership, and deployed a Group Policy.

To talk through in an interview:

- Why the PC's DNS must point at the domain controller
- The difference between unlocking an account and resetting a password
- How you proved a policy had applied (`gpupdate /force`, then `gpresult /r`)

## About This Guide

Drafted by Claude for Iqrar Rizvi and checked against Microsoft's evaluation page for Windows Server 2022. Every name, user and address is mock and illustrative. No screenshots are included: each placeholder line says what to capture when you run the lab yourself.
