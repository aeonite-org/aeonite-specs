# Provider conformance and scope selections

**Rehearsal only.** The [status](../resources/conformance/v1/status.json)
identifies a frozen, unpublished proposal. Each of the 23 new markers
adds a conformance contract to one [earlier selection](header-prose-spec-snapshots.md).
AEON remains version 1.0. None of the earlier pins or historical declarations
changes. A future status-only promotion can retain the content ID.

## Reading the registry

1. Look up the exact specification marker in the [registry](../resources/conformance/v1/manifest.json).
   Match the paired CTS ID explicitly. Allocation used the next unused minor
   number for each snapshot family. Consumers cannot infer a pair from its suffix.
2. Apply the inherited marker and the [declaration requirements](../resources/conformance/v1/contract.aeon).
   The [scope contract](../resources/conformance/v1/scopes.aeon) gives each
   selection clause its obligations and overrides. The provider contract
   replaces hard-coded historical protocol requirements for these successors.
3. A future declaration can name a `scope` row with its recorded capability.
   Follow `requires` within the same target. Cross-target `dependencies`
   identify additional observations specified in the scope contract. The
   paired CTS selection includes those observations. A dependency never
   creates another declaration.
4. A `support` row attaches to its owning scope. An `evidence` row can be
   rehearsed without a declaration. In particular the six limits checks
   support Core. Natural ASCII, Transform and validation policy have
   supplementary observations. A passing base scope cannot imply them.
5. Verify lifecycle separately. Even a complete candidate run does not permit
   issuance. Keep earlier Film decode and SANSA parser claims under their
   original coverage.

## Verify or export

Run in a checkout with history. The inherited selector resolves historical
source bytes from Git, including the four inputs affected by namespace
terminology. An export contains the actual bytes for use without Git.

```sh
python3 scripts/check-conformance.py
python3 scripts/check-conformance.py --export ../scope-specs
python3 scripts/check-conformance.py --verify-export ../scope-specs
```

The export destination must be new. Supply it to the CTS scope runner.
The registry digest authenticates the two contracts and inherited manifest.
The status file identifies this content independently of the snapshot pair.
To change obligations, allocate a new marker and update the matched selection
and verification pins. Preserve the old content for replay.

## Exact successor pairs

| Target | Specification | CTS | Capability |
|---|---|---|---|
| core | `core-specs-v1-snapshot-0.9` | `core-cts-v1-snapshot-0.9` | AEON.Core |
| annotations | `annotation-stream-specs-v1-snapshot-0.3` | `annotation-stream-cts-v1-snapshot-0.3` | AEON.Annotations |
| aes | `aes-specs-v1-snapshot-0.9` | `aes-cts-v1-snapshot-0.9` | AES.Projection |
| canonical | `canonical-specs-v1-snapshot-0.7` | `canonical-cts-v1-snapshot-0.7` | AEON.Canonical |
| events | `aes-events-specs-v1-snapshot-0.4` | `aes-events-cts-v1-snapshot-0.4` | AES.Events |
| telex | `telex-specs-v1-snapshot-0.4` | `telex-cts-v1-snapshot-0.4` | Telex |
| film | `film-specs-v1-snapshot-0.6` | `film-cts-v1-snapshot-0.6` | Film |
| note | `note-specs-v2-snapshot-0.2` | `note-cts-v2-snapshot-0.2` | Note |
| integrity | `integrity-specs-v1-snapshot-0.2` | `integrity-cts-v1-snapshot-0.2` | aeon.gp.integrity.v1, aes.integrity.v1 |
| aeos | `aeos-validator-specs-v1-snapshot-0.4` | `aeos-validator-cts-v1-snapshot-0.4` | AEOS.Validator |
| poem | `poem-specs-v1-snapshot-0.4` | `poem-cts-v1-snapshot-0.4` | POEM.Initiation |
| value-semantics | `value-semantics-specs-v1-snapshot-0.4` | `value-semantics-cts-v1-snapshot-0.4` | Aeonic.ValueSemantics |
| aeonic-comparison | `aeonic-operations-specs-v1-snapshot-0.4` | `aeonic-operations-cts-v1-snapshot-0.4` | Aeonic.Comparison |
| aeonic-string | `aeonic-string-specs-v1-snapshot-0.4` | `aeonic-string-cts-v1-snapshot-0.4` | StringOperations |
| aeonic-list | `aeonic-list-specs-v1-snapshot-0.4` | `aeonic-list-cts-v1-snapshot-0.4` | ListOperations |
| query | `sansa-query-specs-v1-snapshot-0.4` | `sansa-query-cts-v1-snapshot-0.4` | SANSA.Query |
| instruction | `sansa-instruction-specs-v1-snapshot-0.4` | `sansa-instruction-cts-v1-snapshot-0.4` | SANSA.Instruction |
| mutate | `sansa-mutate-specs-v1-snapshot-0.3` | `sansa-mutate-cts-v1-snapshot-0.3` | SANSA.Mutate |
| finalize | `finalize-json-specs-v1-snapshot-0.3` | `finalize-json-cts-v1-snapshot-0.3` | AEON.FinalizeJSON |
| finalize-map | `finalize-map-specs-v1-snapshot-0.3` | `finalize-map-cts-v1-snapshot-0.3` | AEON.FinalizeMap |
| inspect | `inspect-json-specs-v1-snapshot-0.3` | `inspect-json-cts-v1-snapshot-0.3` | AEON.Inspect |
| limits | `core-limits-specs-v1-snapshot-0.3` | `core-limits-cts-v1-snapshot-0.3` | Support only |
| profile | `gp-profile-specs-v1-snapshot-0.2` | `gp-profile-cts-v1-snapshot-0.2` | AEON.GP.Admission |
