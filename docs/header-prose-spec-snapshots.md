# AEON v1.0 header and prose specification snapshots

These 23 [specification markers](spec-snapshot-versioning.md) identify one coordinated revision.
They preserve each input's own lifecycle. The selection clauses are unpublished proposals.
Only the specification column is allocated here. The last column records proposed names for
the separate [CTS](https://github.com/aeonite-org/aeonite-cts) work. No default, package,
implementation claim or language version changes.

## Selecting a contract

Look up the exact specification ID in the [manifest](../resources/snapshots/header-prose/1/manifest.json).
Use the shared selection and the matching lane heading in the [snapshot contracts](../resources/snapshots/header-prose/1/contracts.aeon).
Each `clauses` entry maps an input key to &ND section anchors. An empty array selects the
whole resource. The anchors identify entry points into the contract, including inherited rules.
`supporting_inputs` supply definitions, provenance and context. A listing does not promote
an informative appendix, revive superseded text or imply another conformance claim.

| Lane | Specification | Scope | Proposed CTS |
| --- | --- | --- | --- |
| core | `core-specs-v1-snapshot-0.8` | Preamble, discovery, grammar, mode claims, datatype presence, references, tags and prose construction | `core-cts-v1-snapshot-0.8` |
| annotations | `annotation-stream-specs-v1-snapshot-0.2` | Source attachment, root targeting, channel, form, order and spans | `annotation-stream-cts-v1-snapshot-0.2` |
| aes | `aes-specs-v1-snapshot-0.8` | Document and body projection, complete and partial validation, prose construction and conversion | `aes-cts-v1-snapshot-0.8` |
| canonical | `canonical-specs-v1-snapshot-0.6` | Effective and declared modes, header expansion, prose reconstruction and exact UTF-8 output | `canonical-cts-v1-snapshot-0.6` |
| events | `aes-events-specs-v1-snapshot-0.3` | Portable records, exact context, document mapping, provenance and completeness | `aes-events-cts-v1-snapshot-0.3` |
| telex | `telex-specs-v1-snapshot-0.3` | Format 2, tagged records, escapes, validation and canonical field order | `telex-cts-v1-snapshot-0.3` |
| film | `film-specs-v1-snapshot-0.5` | Format 2, tagged §6.1, kind bytes, lengths and canonical framing | `film-cts-v1-snapshot-0.5` |
| note | `note-specs-v2-snapshot-0.1` | Edition 2.0, both storage profiles, equality and optional indexed-head interchange | `note-cts-v2-snapshot-0.1` |
| integrity | `integrity-specs-v1-snapshot-0.1` | GP envelope exclusion and canonical AEON, separately scoped AES structural integrity | `integrity-cts-v1-snapshot-0.1` |
| aeos | `aeos-validator-specs-v1-snapshot-0.3` | Document and schema-only validation, type constraints, selector presence, match bounds and claim checks | `aeos-validator-cts-v1-snapshot-0.3` |
| poem | `poem-specs-v1-snapshot-0.3` | Binding 2, Telex 2 with indexed heads, ordered envelope and delivery | `poem-cts-v1-snapshot-0.3` |
| value-semantics | `value-semantics-specs-v1-snapshot-0.3` | ASL text domains, representation, construction and comparison | `value-semantics-cts-v1-snapshot-0.3` |
| aeonic-comparison | `aeonic-operations-specs-v1-snapshot-0.3` | ASL §14, typed comparison, policy, diagnostics and capacity | `aeonic-operations-cts-v1-snapshot-0.3` |
| aeonic-string | `aeonic-string-specs-v1-snapshot-0.3` | Complete scalar string profile, numerical positions, work and result budgets | `aeonic-string-cts-v1-snapshot-0.3` |
| aeonic-list | `aeonic-list-specs-v1-snapshot-0.3` | Complete list profile, element preservation, reference handling and limits | `aeonic-list-cts-v1-snapshot-0.3` |
| query | `sansa-query-specs-v1-snapshot-0.3` | Clause and expression grammars, canonical rendering, literals, bounded evaluation and diagnostics | `sansa-query-cts-v1-snapshot-0.3` |
| instruction | `sansa-instruction-specs-v1-snapshot-0.3` | Instruction parsing, value kinds, target preservation and lossless lowering | `sansa-instruction-cts-v1-snapshot-0.3` |
| mutate | `sansa-mutate-specs-v1-snapshot-0.2` | Plan, exact targets, preconditions, validation and application | `sansa-mutate-cts-v1-snapshot-0.2` |
| finalize | `finalize-json-specs-v1-snapshot-0.2` | Projected payload JSON and full input validation | `finalize-json-cts-v1-snapshot-0.2` |
| finalize-map | `finalize-map-specs-v1-snapshot-0.2` | Selected payload subtrees at canonical source paths, including independent attributes and no implicit ancestors | `finalize-map-cts-v1-snapshot-0.2` |
| inspect | `inspect-json-specs-v1-snapshot-0.2` | Ordered semantic events and authored mode | `inspect-json-cts-v1-snapshot-0.2` |
| limits | `core-limits-specs-v1-snapshot-0.2` | Compile-time scalar ceiling for strings and established prose | `core-limits-cts-v1-snapshot-0.2` |
| profile | `gp-profile-specs-v1-snapshot-0.1` | Explicit GP selection, generic admission, schema and strict compatibility | `gp-profile-cts-v1-snapshot-0.1` |

## Boundaries that matter for replay

- **Nodes.** The current declaration, structural path, record, consumer and rendering clauses
  apply directly in the ordinary successors. A named empty tag has a key, and a positional
  node has a tag even when the address ends in an index. Keep the
  [earlier nonempty-tag amendment](aeon-tagged-node-snapshot-0.1.md) unchanged.
  Note interchange and POEM specify indexed heads. Their selection takes precedence
  for those exchanges. Format 2 by itself cannot select a node model.
- **Generic descriptors.** The shared selection resolves the earlier Core
  restrictions in favor of descriptor preservation. For example, a reference
  binding with `node<string>` may pass Core and fail GP. Applying GP requires
  trusted selection. The outer datatype must still match the value family.
- **Authority.** Portable Events owns the record vocabulary. ASL owns current value
  semantics. The superseded AES and value-semantics documents retain their historical roles.
  Core compliance requires the pinned canonical rendering rules when emission is requested.
  ABNF 0.8 and the JSON appendix remain informative. The four consumer observations
  in the selection text define what to observe without prescribing native APIs.
- **Integrity.** Name the operation in addition to the marker. GP and AES have different
  inputs and byte mappings. Successful verification under one conveys no result for the other.
- **Query.** A complete `SANSA.Query` claim includes parsing, canonical rendering of both clauses and standalone expressions, and bounded evaluation.
  Report partial suites individually. Transform helpers and the optional validation policy
  remain separate. A historical parser-family ID continues to select its original contract.
- **Operations.** The [0.3 resources](../resources/aeonic-operations/v1/snapshots/0.3/)
  capture comparison working revision 0.2 and String and List working revision 0.3
  under distinct frozen schema URNs. Use their snapshot links and defaults. Retain
  String 0.1 numerical positions for List and the rational 0.2 history rules where cited.

## Generic depth

Core, AES, Telex and Film count the first generic application at depth 1.
Reference defaults increase from 1 to 2 to preserve the same default
acceptance boundary. An explicit zero prohibits generics. When migrating
a numeric limit, increase it by one to preserve the previous allowance.
The minimum supported capability remains 8. The revised captures retain
the original source digests in `base_sha256`.

## AEOS selector presence

The AEOS candidate selects the [0.19 presence and match bounds rules](../sources/aeos/v1/selector-presence-v1.aeon)
for schema admission, matching and diagnostics. An exact path can require a field.
A required selector checks an exact suffix for each eligible parent. Use
`find_at_least: 1` to require at least one match across an entire selection,
including a selector that names an exact attribute. Earlier snapshots retain
their original selector semantics. This selection leaves package releases and
the separate qualification target outside its scope.

The updated presence capture retains its original digest in `base_sha256`.
Selector expansion follows schema declaration order and the ordered binding sets
defined by [SANSA.Resolve §10](../sources/sansa/v1/resolve-v1.aeon#L281).
Keep the first visit to each distinct path per rule. Charge the expansion budget
in that sequence and retain diagnostics already emitted when the budget runs out.

The AEOS [phase precedence clause](../resources/snapshots/header-prose/1/contracts.aeon#aeos-phase-precedence)
applies across all rules and matches. Overlapping selectors cannot restart
the phase sequence. Keep the public diagnostic phase `schema_validation`
and preserve the existing stopping rules for admission and resource errors.

Within a phase, apply constraint families in the
[specified order](../resources/snapshots/header-prose/1/contracts.aeon#aeos-independent-failures).
Each family follows schema declaration order, then SANSA order within a selector.
Deduplicate paths within a selection and keep failures from independent rules.

The AEOS capture separates value kind, container kind and declared datatype.
Its numeric predicates preserve the distinction between spelling and exact
integrality. GP schema 1.2.0 uses the same constraints. The manifest retains
the original digest for each revised input.

## Reproducing the inputs

The [base revision](https://github.com/aeonite-org/aeonite-specs/tree/6ff3df3916ccb33beb8ad2a57982e69283674c77)
identifies the 58 inherited files by Git path and SHA-256. They include the 40 inputs from
the [development locks](https://github.com/aeonite-org/aeonite-cts/tree/5f76945c5929a312e8d2ee7d4a071c674c9d9132/docs/protocol/v2),
seven additional planning inputs and eleven dependencies covering annotation emission,
SANSA, AEOS selector presence, generic admission and operation resources. The carrier vocabulary and List rules
also retain their [earlier pin](https://github.com/aeonite-org/aeonite-specs/tree/cb24ff6c8985b2b9a4d81411fb0cbb191bbbaaa3).
Three inputs have an updated capture for contiguous addresses. The reference
source, draft ABNF and grammar manifest retain the earlier digests in
`base_sha256`. Verify those against the base tree and use the revised bytes
identified by `sha256` in this selection. Only the gap after `~` or `~>` is
outside the address. Quoted key content is preserved.

The Error Model appendix also retains its base digest. Its revised capture
classifies excessive attribute nesting and address traversal as structural
errors and distinguishes their diagnostic paths and spans.

The compliance and value-type captures retain their base digests as well.
The revised selection applies caller-selected datatype policy in transport
and permits declared custom toggle labels under `allow_custom` in strict mode.
The Error Model and grammar source digests reflect those amendments.

The manifest separately identifies nine new files by digest. All 23 records share one
input set. Preserve the entire set together, including the manifest.

From a full clone run the following with Python 3.14. The export directory must be new.

```sh
python3 scripts/check-header-prose-snapshots.py
python3 scripts/check-header-prose-snapshots.py --export ./snapshot-inputs
python3 scripts/check-header-prose-snapshots.py --verify-export ./snapshot-inputs
```

The [checker](../scripts/check-header-prose-snapshots.py) pins the manifest digest,
reads inherited bytes directly from Git and verifies clause anchors, envelope status,
schema shapes, defaults, grammar and the two selected GP registry entries.
The structure, addressing, AES events and grammar manifest inputs come from
`871d3c12415a345681ea02673cd4c35046efc2a9`, the selection before the namespace
terminology edits. Their original manifest hashes still apply.
The last command verifies the listed files offline without resolving any Git objects.
Keep those files and their containing directories inside the capture, without links.
The checker rejects non-regular files and incorrect sizes before loading their contents.
It makes no claim about unrelated files in the directory.
The export contains only specification inputs. Publisher and CTS tools remain separate.
Preserve original licenses when redistributing resources.

For a downstream freeze, record the exact reviewed revision **containing this manifest**
as `specification_revision` and the selected marker as `spec_snapshot_id`. The base revision
alone predates the selection text. Changes affecting interpretation need new markers and
a new manifest. Preserve the earlier revisions and their executable claims.
