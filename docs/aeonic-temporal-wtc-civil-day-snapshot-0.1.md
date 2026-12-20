# Named-zone WTC civil-day shift snapshot 0.1

Frozen 2026-12-20 as `aeonic-temporal-wtc-civil-day-specs-v1-snapshot-0.1`
for `aeonic-temporal-wtc-civil-day-cts-v1-snapshot-0.1`. The
[contract](../resources/aeonic-operations/v1/snapshots/0.1/aeonic-temporal-wtc-civil-day-v1.aeon),
[schema](../resources/aeonic-operations/v1/snapshots/0.1/wtc-civil-day-contract.schema.json)
and [nine limits](../resources/aeonic-operations/v1/snapshots/0.1/wtc-civil-day-resource-defaults.json)
remain unpublished. Next 0.2 starts with identical operation semantics.

The single capability `Aeonic.Operations.Temporal.WTC.CivilDayShift`
moves the Gregorian date while retaining the local clock and zone name.
It needs no timezone provider. A successful result is unassessed even at
zero days. An inverse shift cannot recover an omitted numeric offset.
Sun-dial resolution and its pinned handoff tests remain independent.

The reviewed [Aeonic implementation](https://github.com/AltoPelago/aeonic/pull/3)
merged at `436b2dd57d2be961d1f8440d07798a14ca0e316d`.
The CTS capture records actual executions separately. Neither fixture replay
nor an artifact check establishes implementation conformance. This snapshot
does not publish the proposal or release a package.
