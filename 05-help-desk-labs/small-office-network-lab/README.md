# Small-Office Network Lab

| Lab Card | |
|---|---|
| Id | lab-small-office-network |
| Level | Beginner |
| Hours | 4 |
| Summary | Build a mock office network in a free simulator, then use ping, ipconfig, nslookup and tracert to find and fix three faults. |
| Resume Line | Built a mock small-office network in Cisco Packet Tracer with subnets, DHCP and DNS, and diagnosed and fixed address, DNS and gateway faults with ping, ipconfig, nslookup and tracert. |

## Overview

When someone says "the internet is down", a help desk tech works from the PC outward: does it have an address, can it reach the router, can it look up names? This lab builds a tiny office network in a simulator, so you can break it on purpose and practise that order.

The simulator is Cisco Packet Tracer, a free program from Cisco Networking Academy. It draws routers, switches and PCs on screen and lets you type real commands into them. Everything here is mock and illustrative.

## What You Need

| Item | Notes |
|---|---|
| [Cisco Packet Tracer](https://www.netacad.com/cisco-packet-tracer) | Free, but it needs a free Cisco Networking Academy account to download. Verify the current sign-up steps and licence terms on that page. |
| A Windows, macOS or Linux computer | Any recent one. 4 GB of memory is plenty. |
| Alternative: [GNS3](https://www.gns3.com/) | Free and open source, but you must supply your own router images. Packet Tracer is simpler for this lab. |

## Lab Steps

### Part 1: Plan the Network

The mock office has two small networks, joined by one router.

| Network | Subnet | Gateway (router port) | Who is on it |
|---|---|---|---|
| Staff | `192.168.10.0/24` | `192.168.10.1` | Three PCs, one switch |
| Servers | `192.168.20.0/24` | `192.168.20.1` | One server called `SRV1`, one switch |

A subnet is a group of addresses that can talk to each other directly. `/24` means the first three numbers name the group and the last number names the device. To get from one subnet to the other, traffic goes through the gateway, which is the router.

### Part 2: Build It

1. Place one 2911 router, two 2960 switches, three PCs and one server. Connect them with copper straight-through cables: PCs to the first switch, `SRV1` to the second, each switch to a router port.
2. On the router, open the CLI and type:

```text
enable
configure terminal
interface gigabitEthernet0/0
 ip address 192.168.10.1 255.255.255.0
 no shutdown
interface gigabitEthernet0/1
 ip address 192.168.20.1 255.255.255.0
 no shutdown
end
```

3. On `SRV1`, open Config, then FastEthernet0, and set the address `192.168.20.10`, mask `255.255.255.0`, gateway `192.168.20.1`, DNS server `192.168.20.10`.
4. On `SRV1`, open Services, then DNS. Turn it on and add one record: name `files.larkfield.test`, type A, address `192.168.20.10`.
5. Still on `SRV1`, open Services, then DHCP. Turn it on only if you want it here; for this lab add a pool on the router instead:

```text
configure terminal
ip dhcp excluded-address 192.168.10.1 192.168.10.9
ip dhcp pool STAFF
 network 192.168.10.0 255.255.255.0
 default-router 192.168.10.1
 dns-server 192.168.20.10
end
```

6. On each Staff PC open Desktop, then IP Configuration, and choose DHCP. Each PC should get an address from `192.168.10.10` upward.

*Screenshot to capture: the Packet Tracer workspace with all devices green and the three PCs showing a DHCP address.*

### Part 3: Learn the Four Commands

Open Desktop, then Command Prompt on a Staff PC.

| Command | What it answers |
|---|---|
| `ipconfig` | What address, mask, gateway and DNS server does this PC have? |
| `ping 192.168.10.1` | Can I reach the router at all? |
| `nslookup files.larkfield.test` | Can I turn a name into an address? |
| `tracert 192.168.20.10` | Which hops does my traffic pass on the way? |

Run all four on a working PC and save the output. Then you know what "good" looks like.

### Part 4: Fix Three Broken Networks

Make one change at a time, test, then undo it before the next.

| Mock ticket | Break it by | What you will see | How to fix |
|---|---|---|---|
| "My PC says no network." | On one PC set a fixed address `169.254.5.5` or turn DHCP off and clear the address | `ipconfig` shows an address that is not `192.168.10.x`, ping to the router fails | Set the PC back to DHCP and run `ipconfig` again |
| "I can open the server by number but not by name." | On the router, change `dns-server` in the pool to `192.168.20.99`, then renew the PC's address | `ping 192.168.20.10` works, `nslookup files.larkfield.test` fails | Put the DNS server back to `192.168.20.10`, renew, retest |
| "I can reach other PCs but not the server." | On one PC set the gateway to `192.168.10.99` | Ping to a neighbour works, ping to `192.168.20.10` fails, `tracert` stops at the first hop | Set the gateway back to `192.168.10.1` |

The habit to build: check the address, then the gateway, then the name, then the path. Stop at the first thing that fails.

*Screenshot to capture: a failed `nslookup` next to a successful ping to the same server, from the second ticket.*

## Check List

- [ ] Both subnets are drawn and every device has an address in the right one
- [ ] The router answers ping on both ports
- [ ] The three Staff PCs get their addresses by DHCP
- [ ] `nslookup files.larkfield.test` returns `192.168.20.10`
- [ ] `tracert` from a Staff PC to `SRV1` shows the router as the first hop
- [ ] You broke and fixed all three faults, and wrote the symptom and the fix for each

## Resume Line

Built a mock small-office network in Cisco Packet Tracer with subnets, DHCP and DNS, and diagnosed and fixed address, DNS and gateway faults with ping, ipconfig, nslookup and tracert.

To talk through in an interview:

- What a gateway is, and why a PC can reach its neighbours but not the server when it is wrong
- Why ping by number works while ping by name fails when DNS is broken
- The order you check things in, and why

## About This Guide

Drafted by Claude for Iqrar Rizvi. The download page for Packet Tracer was not readable when this guide was written, so verify its sign-up steps and licence terms yourself. Every name and address is mock and illustrative, and the `192.168.x.x` ranges are private ones that never reach the real internet. No screenshots are included: each placeholder line says what to capture.
