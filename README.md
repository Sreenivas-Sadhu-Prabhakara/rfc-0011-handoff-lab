# GORDO Handoff Lab

Understand how one job can prepare work while another sends it, and why a free sender does not always mean a connection may send again.

[Website](https://sreenivas-sadhu-prabhakara.github.io/rfc-0011-handoff-lab/) · [Source](https://github.com/Sreenivas-Sadhu-Prabhakara/rfc-0011-handoff-lab) · [RFC 11](https://www.rfc-editor.org/rfc/rfc11.txt) · [Status](https://www.rfc-editor.org/info/rfc11) · [Errata](https://www.rfc-editor.org/errata_search.php?rfc=11)

## Use

Manually move requests on two established connections through shared output pages, a working buffer and one Handler, then deliver each RFNM to reopen its connection.

Audience: Learners studying queues, operating systems and flow control.

Queue A and B. Prepare A and hand it to the Handler. Prepare B while A is sending. Complete A, then try to queue A again before delivering RFNM A. It must wait, even though the Handler is free. Dispatch B while A waits.

## Run locally

Serve this directory with `python3 -m http.server 8000`, then open http://localhost:8000. There is no build step and no runtime dependency. Run `node --test` (Node 22 or later).

Assets use relative paths. Once loaded, all interactions and worksheet downloads work in the open tab offline. Offline reload is not guaranteed. Inputs remain in memory and are never sent or persistently saved. No analytics, external fonts or tracking.

## Evidence and limitations

RFC 11 sections 3.3.1.2(a)-(c), especially working-page overlap and RFNM gating; 3.3.2.1 Handler completion; 3.4.1(b) user-to-Network transmission.

Original manual teaching simulation with two already established connections, one working output slot and one Handler. Each connection holds at most one request. Scheduling choices and accepting an RFNM only after simulated Handler completion are model assumptions. Message labels are illustrative, not encoded packets; no timing, bit layout, checksum or full operating-system behavior is reproduced. The missing figures and Appendix A are outside scope.

Official status: UNKNOWN, Legacy stream. UNKNOWN is not the HISTORIC status. This is a historical teaching tool, not a current Internet standard. RFC 33 obsoletes RFC 11 and changes the connection model to simplex. This lab deliberately teaches the older model. Figures 1–11 and Appendix A are absent from the cached RFC 11 text and were not reviewed.

Live official errata searches on 20 December 2026 returned no matching records; this does not establish absence of errors.

## Publication

Prepared for the deterministic daily runner. The runner tests, creates the public repository, pushes files, enables branch-based GitHub Pages and verifies the live URL. This build does not publish. `ci/test.yml` is an inactive optional Actions template; activating it under `.github/workflows/` requires suitable upload permission.

See [PROMOTION.md](PROMOTION.md) for sharing copy and a teaching exercise. Independent project, not affiliated with the IETF or RFC Editor. Project code is MIT licensed. Referenced RFCs retain their notices.
