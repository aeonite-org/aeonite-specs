# Exact known-offset materialization snapshot 0.1

Frozen on 2026-12-10 as
`aeonic-temporal-known-offset-materialization-specs-v1-snapshot-0.1`. Isolated
source and closed schema are under `resources/aeonic-operations/v1/snapshots/0.1/`.
Proposal lifecycle and disabled publication remain. Mutable next advances to 0.2;
existing frozen resources, operational rules, profiles and defaults are unchanged.

The complete `Aeonic.Operations.Temporal.KnownOffset.Materialization` capability
requires `materialize` under explicitly selected
`aeonic.operations.temporal.known-offset-materialization.v1`. Both date and clock
selectors are required. All nine combinations must preserve exactly the full
extent, current offset spelling, original offset, origins and sticky histories.
Success returns a canonical literal alongside the complete reusable framed bundle;
inexact matching produces a diagnostic with no value. Conversion is separate.
This ordinary coordinate model establishes no physical UTC or elapsed-time claim.

The matching CTS is
`aeonic-temporal-known-offset-materialization-cts-v1-snapshot-0.1`. Stable
implementation qualification requires complete passing genuine execution,
including actual returned-value chains, against recognized immutable artifacts.
Raw runner reports, fixture replay, artifact checks, mutable next and native
capacity evidence do not establish that claim automatically.

Merged Aeonic `4281f2e7c44e54844ae0fdb490f569005da1652f` has the same tree as
reviewed `2dab471773520b96ae4b0292c43c7cd151133edb`. Independent implementation QA
REV-2026-0796 and informed follow-ups through REV-2026-0804 verified three P3
capacity-verifier repairs and found no remaining actionable findings. That review
does not independently verify this new snapshot capture or runner changes.
Fresh frozen and mutable provider executions are recorded separately in CTS.

The freeze changes identities, references and conformance gates; the operational
rules, schema definitions, fixture expectations, capability boundary and ten
explicit CTS allowances retain their bytes or meanings. Consumer command/claim
adoption follows owning snapshot merge. No package release or deployment follows.
