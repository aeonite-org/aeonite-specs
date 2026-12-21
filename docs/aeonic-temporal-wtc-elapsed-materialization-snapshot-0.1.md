# Exact elapsed materialization snapshot 0.1

The unpublished snapshot `aeonic-temporal-wtc-elapsed-materialization-specs-v1-snapshot-0.1`
pairs with `aeonic-temporal-wtc-elapsed-materialization-cts-v1-snapshot-0.1`.
The following files preserve the contract, schema and limits independently of working 0.2.

- [aeonic-temporal-wtc-elapsed-materialization-v1.aeon](../resources/aeonic-operations/v1/snapshots/0.1/aeonic-temporal-wtc-elapsed-materialization-v1.aeon)
- [wtc-elapsed-materialization-contract.schema.json](../resources/aeonic-operations/v1/snapshots/0.1/wtc-elapsed-materialization-contract.schema.json)
- [wtc-elapsed-materialization-resource-defaults.json](../resources/aeonic-operations/v1/snapshots/0.1/wtc-elapsed-materialization-resource-defaults.json)

The explicit profile `aeon.wtc.elapsed-materialization.v1` requires both
local and UTC-anchored WTC. Materialization verifies an established record
and checks its current authority pair. It preserves the instant for chaining
without resolving the zone again. Exact spelling requires the selected scale
to preserve every fractional digit.

[Elapsed arithmetic 0.1](aeonic-temporal-wtc-elapsed-snapshot-0.1.md) remains
a separate capability. CTS checks standalone formatting separately from
arithmetic handle chains. The [Aeonic implementation](https://github.com/AltoPelago/aeonic/pull/8)
merged at `bbe428d9d42db00109780a91842edb3b6e6172e2`. Protocol evidence
alone cannot establish trusted provenance or provider conformance.
