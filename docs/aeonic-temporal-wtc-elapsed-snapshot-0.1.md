# Named-zone elapsed arithmetic snapshot 0.1

Frozen on 2026-12-21 as `aeonic-temporal-wtc-elapsed-specs-v1-snapshot-0.1`
for `aeonic-temporal-wtc-elapsed-cts-v1-snapshot-0.1`. All four inputs
remain unpublished. Working 0.2 can evolve independently.

- [aeonic-temporal-wtc-elapsed-v1.aeon](../resources/aeonic-operations/v1/snapshots/0.1/aeonic-temporal-wtc-elapsed-v1.aeon)
- [wtc-elapsed-authority.schema.json](../resources/aeonic-operations/v1/snapshots/0.1/wtc-elapsed-authority.schema.json)
- [wtc-elapsed-contract.schema.json](../resources/aeonic-operations/v1/snapshots/0.1/wtc-elapsed-contract.schema.json)
- [wtc-elapsed-resource-defaults.json](../resources/aeonic-operations/v1/snapshots/0.1/wtc-elapsed-resource-defaults.json)

The explicit `aeon.wtc.elapsed.v1` profile requires both operations under
`Aeonic.Operations.Temporal.WTC.ElapsedArithmetic`. A shift returns an
exact instant with its named-zone projection. A difference returns left
minus right in SI seconds. Both require trusted authority coverage over
the elapsed interval for UTC mapping and at the required timezone lookups.
Civil-day arithmetic and Sun-dial resolution retain their separate contracts.

The [Aeonic implementation](https://github.com/AltoPelago/aeonic/pull/5)
merged at `5e788a50baebcc8b86d9d966ccdc6ca5917da18d`. CTS records the
execution evidence separately. Schema checks alone cannot establish
authority trust or provider conformance.
