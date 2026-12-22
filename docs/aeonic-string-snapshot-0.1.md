# String operations snapshot 0.1

The unpublished snapshot `aeonic-string-specs-v1-snapshot-0.1`
pairs with `aeonic-string-cts-v1-snapshot-0.1`.
The following files preserve the contract, schema and limits independently of working 0.2.

- [aeonic-string-v1.aeon](../resources/aeonic-operations/v1/snapshots/0.1/aeonic-string-v1.aeon)
- [string-contract.schema.json](../resources/aeonic-operations/v1/snapshots/0.1/string-contract.schema.json)
- [string-resource-defaults.json](../resources/aeonic-operations/v1/snapshots/0.1/string-resource-defaults.json)

The default profile `aeon.string.scalar.v1` requires all six operations
under `StringOperations`. Positions count Unicode scalars. Substring matching
is literal and case-sensitive. Trimming uses Unicode 16.0.0 White_Space.
The snapshot preserves the working rules, including exact integer positions,
diagnostic precedence and all eleven limits.

The [provider implementation](https://github.com/AltoPelago/aeonic/pull/11)
merged at `e938dbf0158cf771b02d5f6f406bdf151b58b97f`. Running the matching
CTS corpus exercises the portable protocol. Native API behavior requires
independent verification.
