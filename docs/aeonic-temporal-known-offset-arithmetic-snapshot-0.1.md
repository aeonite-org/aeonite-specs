# Known-offset coordinate arithmetic snapshot 0.1

Frozen on 2026-12-09 as `aeonic-temporal-known-offset-arithmetic-specs-v1-snapshot-0.1`.
The isolated source and closed schema are under
`resources/aeonic-operations/v1/snapshots/0.1/`, with distinct snapshot identities.
Proposal lifecycle and disabled publication remain. Mutable next advances to 0.2;
existing frozen resources, operational rules, profiles and defaults retain their bytes or meanings.

The complete `Aeonic.Operations.Temporal.KnownOffset.Arithmetic` capability requires
`shiftClock` and `difference` under explicitly selected
`aeonic.operations.temporal.known-offset-arithmetic.v1`. Exact finite-decimal shifts
preserve the current known-offset frame, endpoint inclusion, gaps, origins,
original-offset claim and sticky histories. Scalar differences require singleton
coverage, subtract right from left after offset adjustment, and return reusable
exact-number/history bundles with temporal summaries kept separately in metadata.
Conversion remains separately selected. The ordinary 86,400-second coordinate
model makes no physical elapsed-time or UTC-realization assertion.

The matching CTS target is `aeonic-temporal-known-offset-arithmetic-cts-v1-snapshot-0.1`.
A stable implementation claim requires genuine complete passing execution,
returned-value chains and non-vacuous difference laws, with recognized immutable
artifacts intact. Raw runner reports prove protocol execution only; native
capacity and external provider qualification remain separate. Mutable next cannot
establish the frozen claim.

Merged provider Aeonic `d39743c976749df3bb7555f7b3291d66bea11ab9` has the same tree as
reviewed `a57140fa9d56d137fbeda48ec9831c0a4d472f83`. Independent QA
REV-2026-0746 found no actionable defects at that reviewed head before merge.
This owning capture records fresh frozen and mutable executions separately;
consumer command/claim adoption follows owning snapshot merge.

The freeze changes identities, references and conformance gates; it does not
change operation semantics, schema definitions, fixture expectations, capability
boundaries or the 13 explicit CTS allowances. No package release, deployment,
SANSA/Query/Rust adoption, calendar arithmetic, timezone/WTC or physical-time
resolution is introduced.
