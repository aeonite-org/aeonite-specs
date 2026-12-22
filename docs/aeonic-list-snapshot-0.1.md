# List operations snapshot 0.1

The unpublished snapshot `aeonic-list-specs-v1-snapshot-0.1`
pairs with `aeonic-list-cts-v1-snapshot-0.1`.
The following files preserve the contract, schema and limits independently of working 0.2.

- [aeonic-list-v1.aeon](../resources/aeonic-operations/v1/snapshots/0.1/aeonic-list-v1.aeon)
- [list-contract.schema.json](../resources/aeonic-operations/v1/snapshots/0.1/list-contract.schema.json)
- [list-resource-defaults.json](../resources/aeonic-operations/v1/snapshots/0.1/list-resource-defaults.json)

The default profile `aeon.list.v1` requires length, at, slice, reverse
and concat under one `ListOperations` claim. The contract preserves
element metadata and authored reference paths. Applications check target
continuity and destination legality before materializing references.

The [pinned Core and string rules](https://github.com/aeonite-org/aeonite-specs/tree/29dfe6444c4db43d671560db6189fd5a9a37b7a9)
govern lexical validation and index handling. The schema checks structure.
The [merged JavaScript and Python providers](https://github.com/AltoPelago/aeonic/commit/aa33d19be8446568b5ce60ec3d73bd3c91b2f2d4)
supply a portable protocol adapter each. Native behavior requires separate review.
