# GORDO Handoff Lab — promotion kit

## One-sentence benefit

Understand how one job can prepare work while another sends it, and why a free sender does not always mean a connection may send again.

## Short share post

Try GORDO Handoff Lab: Understand how one job can prepare work while another sends it, and why a free sender does not always mean a connection may send again. A free interactive lesson inspired by RFC 11, with explicit historical limits and no tracking. https://sreenivas-sadhu-prabhakara.github.io/rfc-0011-handoff-lab/

## Community post

Early networking ideas become easier to discuss when you can change an example yourself. GORDO Handoff Lab is a browser utility for learners studying queues, operating systems and flow control. Manually move requests on two established connections through shared output pages, a working buffer and one Handler, then deliver each RFNM to reopen its connection.

Understand how one job can prepare work while another sends it, and why a free sender does not always mean a connection may send again. Everything runs locally after loading. You can download a worksheet for class or discussion. The project cites the original RFC and labels every teaching assumption. Official status is UNKNOWN; it is not a current standard or a full protocol implementation.

Try it: https://sreenivas-sadhu-prabhakara.github.io/rfc-0011-handoff-lab/
Source and feedback: https://github.com/Sreenivas-Sadhu-Prabhakara/rfc-0011-handoff-lab
Original: https://www.rfc-editor.org/rfc/rfc11.txt

## Small teaching exercise

Queue A and B. Prepare A and hand it to the Handler. Prepare B while A is sending. Complete A, then try to queue A again before delivering RFNM A. It must wait, even though the Handler is free. Dispatch B while A waits.

Ask learners to separate what the source actually says from the model's stated assumptions. Original manual teaching simulation with two already established connections, one working output slot and one Handler. Each connection holds at most one request. Scheduling choices and accepting an RFNM only after simulated Handler completion are model assumptions. Message labels are illustrative, not encoded packets; no timing, bit layout, checksum or full operating-system behavior is reproduced. The missing figures and Appendix A are outside scope.

Prepared copy only. No messages or social posts are sent by this project.
