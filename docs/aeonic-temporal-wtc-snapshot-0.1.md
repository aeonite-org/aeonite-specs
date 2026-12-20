# Sun-dial portable WTC binding snapshot 0.1

Frozen on 2026-12-20 as `aeonic-temporal-wtc-specs-v1-snapshot-0.1`.
Isolated source, closed schema and defaults are under
`resources/aeonic-operations/v1/snapshots/0.1/`. Proposal lifecycle and disabled
publication remain. Mutable next advances to 0.2; prior frozen resources are unchanged.

The three complete capabilities remain Resolution, GapMaterialization and Export
under `aeonic.operations.temporal.wtc.v1` with Sun-dial
`aeon.wtc.zone-resolution.v1`. Exact records, immutable contexts/handles/receipts,
explicit gap actions/losses, deterministic validation and all 18 allowances retain
their operational meanings. The matching CTS is
`aeonic-temporal-wtc-cts-v1-snapshot-0.1`.

Merged Aeonic `a69c21b57b42c5ae86e28a1115a63035b5b1d1a5` has the same tree as
reviewed `19c58ba090fe99b9d087442118dfa287373e0807`. Independent implementation
QA REV-2026-1830 resolved six implementation findings; the associated owning
status correction was reviewed as REV-2026-1831 and CTS pins as REV-2026-1832.
That historical review does not qualify this new capture or its checker changes.
Fresh genuine frozen/next executions and independent pre-PR capture QA are retained
separately in CTS qualification evidence.

Raw runner reports never infer native/provider/stable qualification from a
subprocess transcript. Source-bound qualification records must bind exact native
source, complete capabilities, actual frozen returned-state chains and immutable
input/report identities, alongside independent native/source review. Synthetic
authority fixtures are named synthetic; no arbitrary IANA dataset, direct physical
UTC clock, external service, native capacity or package release is certified.
Consumer adoption follows owning snapshot merge.
