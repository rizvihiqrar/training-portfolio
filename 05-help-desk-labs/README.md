[![Help Desk Labs: four home labs on free tools and mock data, 16 hours in all](../docs/assets/help-desk-labs-banner.svg)](../docs/assets/help-desk-labs-banner.svg)

# Help Desk Labs

Four home-lab guides for people starting on a help desk. Each one uses only free tools and mock data, and ends with something you can show: a fixed fault, a set of worked tickets, or a written-up problem.

| At a Glance | |
|---|---|
| Audience | People starting on a help desk, or moving into one |
| Level | Beginner. No coding needed. |
| Length | 16 hours across 4 labs (3 to 5 hours each) |
| Format | Self-paced, one lab at a time, in any order |
| Tools | Virtual machine, network simulator, ticketing system, built-in Windows tools |
| Trainer | Iqrar Rizvi |

## The Labs

| Lab | Hours | What You Do |
|---|---:|---|
| [Active Directory Home Lab](active-directory-lab/) | 5 | Build a mock office domain in a virtual machine, then reset passwords, unlock accounts and push a Group Policy. |
| [Small-Office Network Lab](small-office-network-lab/) | 4 | Build a mock office network in a free simulator, then fix a broken one with ping, ipconfig, nslookup and tracert. |
| [Help Desk Ticketing Lab](ticketing-lab/) | 4 | Set up a free ticketing system, work six mock tickets and write notes a real team would accept. |
| [DNS and DHCP Checks Lab](dns-dhcp-checks-lab/) | 3 | Use the PC and router you already have to check DHCP and DNS with built-in tools, then break DNS on purpose and write up the fault. |

## How Each Guide Is Laid Out

Every guide opens with a lab card (level, hours, a one-sentence summary and a resume line), then follows the same parts: overview, what you need, lab steps, a check list, a resume line and notes about the guide. They all follow [the lab guide template](../docs/templates/lab-guide-template.md).

A check runs on every pull request to make sure no guide is missing a part.

## Where To Start

- New to help desk work: start with the [Ticketing Lab](ticketing-lab/), because notes are the habit everything else builds on.
- Want to fix things on your own PC: start with the [DNS and DHCP Checks Lab](dns-dhcp-checks-lab/). It needs no virtual machine.
- Want the most hands-on: build the [Active Directory Home Lab](active-directory-lab/).
