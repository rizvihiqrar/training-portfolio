# DNS and DHCP Checks Lab

| Lab Card | |
|---|---|
| Id | lab-dns-dhcp-checks |
| Level | Beginner |
| Hours | 3 |
| Summary | Use the computer and home router you already have to check DHCP and DNS with built-in tools, then break DNS on purpose and write up the fault. |
| Resume Line | Checked DHCP leases and DNS lookups with ipconfig, nslookup and ping in a home lab, reproduced a name-resolution fault, and wrote it up as a ticket with symptom, cause, fix and proof. |

## Overview

Most "the internet is down" calls on a help desk are one of two things: the PC did not get an address (DHCP), or it cannot turn a name into an address (DNS). This lab teaches you to tell them apart in about two minutes, using only what you already own.

There is nothing to build. You use your own Windows PC, your home router and the tools Windows ships with. Then you break DNS on your own PC in a safe, reversible way and write the fault up the way a Level 1 technician would. Everything in the examples is mock and illustrative; your own numbers will differ.

## What You Need

| Item | Notes |
|---|---|
| A Windows 10 or 11 PC on your home network | Cable or Wi-Fi. You need permission to change its network settings, so use your own PC. |
| Command Prompt | Built into Windows. Press the Windows key, type `cmd`, press Enter. |
| Your home router | Only to look at; you do not change anything on it. |
| A notes file | Any text editor or a blank document. Your write-up goes here. |
| Optional: [Wireshark](https://www.wireshark.org/) | Free and open source. Lets you see the DHCP and DNS messages themselves. Verify the current download page and install options yourself. |

On macOS or Linux the same ideas work with `ifconfig` or `ip addr`, `dig` or `nslookup`, and `ping`. The steps below use the Windows names.

## Lab Steps

### Part 1: What the Two Words Mean

- **DHCP** hands a device its address when it joins the network. Think of a coat check giving you a numbered ticket. The ticket is lent for a set time, called a lease.
- **DNS** is the phone book. You ask for `example.com`, and it answers with a number such as `93.184.216.34`. Computers talk by number; people use names.

A PC can have a good address and a broken phone book, or the other way round. The checks below separate the two.

### Part 2: Read Your DHCP Answer

1. Open Command Prompt and run:

```text
ipconfig /all
```

2. Find the section for your active connection (Ethernet adapter or Wireless LAN adapter) and copy these lines into your notes:

| Line | What it tells you | Illustrative value |
|---|---|---|
| IPv4 Address | The address you were lent | `192.168.1.42` |
| Subnet Mask | The size of your local group | `255.255.255.0` |
| Default Gateway | The router, your way out | `192.168.1.1` |
| DHCP Enabled | Whether the address was lent or typed in | `Yes` |
| DHCP Server | Who lent it, usually the router | `192.168.1.1` |
| Lease Obtained and Lease Expires | The start and end of the loan | a date and time |
| DNS Servers | The phone books you will ask | `192.168.1.1` |

3. A bad sign: an IPv4 address starting `169.254` means the PC asked for an address and nobody answered. That is a DHCP problem, not a DNS one.

*Screenshot to capture: the `ipconfig /all` output for your active adapter, with the DHCP Server, Lease and DNS Servers lines visible. Blur anything you do not want to share.*

### Part 3: Renew the Lease

1. Run these two commands, one at a time:

```text
ipconfig /release
ipconfig /renew
```

2. Run `ipconfig /all` again. The Lease Obtained time should now be a moment ago.
3. On a wired PC this is safe. On Wi-Fi the connection drops for a few seconds, so do not do it in the middle of a download.

Write one line in your notes: when a help desk asks a caller to "release and renew", this is what they mean, and it fixes a stale or missing lease.

### Part 4: Ask DNS Three Questions

1. Ask your default DNS server for a name:

```text
nslookup example.com
```

The first two lines say which server answered. The rest is the answer.

2. Ask a different public DNS server the same question, to see that the answer does not depend on your router:

```text
nslookup example.com 1.1.1.1
```

3. Ask for the address of the router by number, to prove the local path works without DNS:

```text
ping 192.168.1.1
```

Use your own Default Gateway address from Part 2.

4. Now ping a well-known public address by number, then by name:

```text
ping 1.1.1.1
ping example.com
```

Copy all of it into your notes.

*Screenshot to capture: `nslookup example.com` and `nslookup example.com 1.1.1.1` together, showing the two different answering servers.*

### Part 5: The Two-Minute Decision

Work from the PC outward and stop at the first thing that fails.

| Step | Test | If it fails, the problem is |
|---|---|---|
| 1 | `ipconfig /all` shows a normal address, not `169.254` | DHCP: no lease. Check the cable or Wi-Fi, then release and renew |
| 2 | `ping` your gateway by number | The local link or the router |
| 3 | `ping 1.1.1.1` by number | The router's connection to the internet |
| 4 | `ping example.com` by name | DNS: numbers work but names do not |

Pinging a public address works only if the network allows ping, which most home networks do.

### Part 6: Optional, Watch It Happen in Wireshark

1. Install Wireshark and start a capture on your active adapter.
2. In the filter bar type `dhcp` (or `bootp` in older versions), then run `ipconfig /release` and `ipconfig /renew`. You should see four messages: Discover, Offer, Request, Acknowledge. Think of it as: "Anyone there?", "I have one for you", "I'll take it", "It's yours".
3. Change the filter to `dns`, then run `nslookup example.com`. You should see one query and one response.

*Screenshot to capture: the four DHCP messages in the Wireshark list, or the DNS query and response pair.*

### Part 7: Break DNS and Write It Up

This is the fault. It changes one setting on your own PC and you undo it at the end.

1. Open Settings, then Network and Internet, then your connection, then Hardware properties or the adapter's IP settings. Note down the current DNS setting first so you can put it back.
2. Set the DNS server to manual and enter `192.0.2.1` as the preferred server. That address is reserved for documentation, so nothing answers on it.
3. Wait a few seconds, then run the same checks as Part 5:

| Test | What you should see |
|---|---|
| `ipconfig /all` | A normal address and gateway, with the DNS Server now `192.0.2.1` |
| `ping 1.1.1.1` | Replies |
| `ping example.com` | An error such as "could not find host", or a long wait |
| `nslookup example.com` | A timeout from the unreachable server |

Numbers work and names do not, so this is DNS, not DHCP and not the router.

4. Fix it: set the DNS servers back to automatic (or to what you wrote down), then run `ipconfig /flushdns` and test `ping example.com` again.
5. Write it up in your notes using this shape. Illustrative example:

```text
Ticket: Cannot open any websites, but chat still works
Symptom: Pages fail to load. Chat apps that connect by number still work.
Checks: Address 192.168.1.42 is normal. Gateway ping replies. Ping to 1.1.1.1 replies.
        Ping to example.com fails. nslookup times out against 192.0.2.1.
Cause: The PC was pointed at a DNS server that does not answer.
Fix: Set DNS back to automatic. Ran ipconfig /flushdns.
Proof: ping example.com replies, and a page loads.
Prevention: Note any manual DNS setting on the ticket before changing it.
```

*Screenshot to capture: the failed `ping example.com` next to the successful `ping 1.1.1.1`, taken while the fault is in place.*

## Check List

- [ ] Your notes show your adapter's address, gateway, DHCP server, lease times and DNS servers
- [ ] You released and renewed the lease and the Lease Obtained time changed
- [ ] `nslookup example.com` and `nslookup example.com 1.1.1.1` both answered, and you can say which server replied to each
- [ ] You can state, in one sentence each, what DHCP does and what DNS does
- [ ] You broke DNS, saw ping by number work and ping by name fail, then put the setting back
- [ ] Your write-up has a symptom, the checks, the cause, the fix and the proof
- [ ] After the fix, `ping example.com` replies again

## Resume Line

Checked DHCP leases and DNS lookups with ipconfig, nslookup and ping in a home lab, reproduced a name-resolution fault, and wrote it up as a ticket with symptom, cause, fix and proof.

To talk through in an interview:

- How you tell a DHCP problem from a DNS problem (a `169.254` address versus numbers that work while names fail)
- What release and renew does, and when you would not use it
- How you write a fault up so the next person can repeat the fix

## About This Guide

Drafted by Claude for Iqrar Rizvi. Menu names in Windows Settings change between versions, so follow the wording on your own screen. The Wireshark download page was not checked in full, so verify its install options yourself. Every address and ticket shown is mock and illustrative, `192.0.2.1` is a range reserved for documentation, and no screenshots are included: each placeholder line says what to capture.
