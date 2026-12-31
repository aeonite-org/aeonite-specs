---
license: CC-BY-4.0
---

# aeonite-specs

`aeonite-specs` is the canonical public repository for formal AEON-family specification sources.

The formal corpus is authored as AEON envelopes containing embedded `&ND` documents. Repository
documentation such as this README, authority statements, licensing policy, and contribution guidance
remains Markdown because it describes the repository rather than forming part of the specification
corpus.

## Authority

This repository is authoritative for:

- AEON, AES, AEOS, SANSA, NEON, Note, &ND, and POEM specifications. [POEM v1 wire contract](sources/poem/v1/poem-wire-v1.aeon)
- appendices, conventions, proposals, drafts, and publication metadata;
- versioned contract registries, profiles, schemas, and other normative resources.

It does not own implementation code, official CTS ownership, website presentation, generated
projections, or deployment configuration.

## Note 2.0 draft

The [2.0 draft](sources/note/v2/note-standard-v2.aeon) specifies both
storage profiles and optional interchange for absent or nonempty headers
and established prose. Its examples use the new version pair.

## Note 1.0

The [frozen edition](sources/note/v1/note-standard-v1.aeon) covers the
[binary format](sources/note/v1/note-wire-v1.aeon) and
[document semantics](sources/note/v1/note-document-v1.aeon).
[Interchange](sources/note/v1/note-interchange-v1.aeon) is optional.
See the [compatibility review](sources/note/v1/note-compatibility-v1.aeon)
for reader and writer guarantees.

These MIT-licensed sources carry forward the
[original release](https://github.com/AltoPelago/note/tree/v1.0) without
changing the file contract. The [historical manifest](resources/note/v1/1.0.sha256)
identifies the original Markdown and fixtures in that checkout.
Keep errata separate. The [CTS](https://github.com/aeonite-org/aeonite-cts)
owns conformance assets and [Note](https://github.com/AltoPelago/note)
owns the implementations and playground.

## Layout

```text
sources/
  aeon/v1/
  aes/v1/
  aeos/v1/
  sansa/v1/
  neon/v1/
  note/v1/
  note/v2/
  poem/v1/
  and/v1/
  and/v2/
  appendices/v1/
  conventions/v1/
  contracts/v1/
resources/
  contracts/v1/
publication/
  spec-document-profile.md
  aeon-example-expectations.json
metadata/
  document-date-provenance.json
```

Lifecycle, standing, normativity, relationships, ordering, and publication paths are declared in each
AEON source envelope. Directory names organize the corpus but do not override envelope metadata.

Generated HTML, Markdown, standalone &ND, search indexes, and catalogs are not checked into this
repository. The private `aeonite-website` publisher consumes a reviewed revision of this public
source tree and produces those artifacts for [`aeonite.org`](https://aeonite.org/). Published
document pages provide downloadable Markdown, &ND, and original AEON-source projections.

## Conformance Declaration v1

The [exchange proposal](sources/conformance/v1/conformance-declaration-v1.aeon)
and [AEOS schema](resources/conformance-declaration/v1/declaration.aeos)
describe standalone AEON and JSON declarations. The [0.1 marker](resources/conformance-declaration/v1/manifest.json)
pins these inputs independently of the 23 capability pairs. Its proposal
status permits rehearsal only. Apply the semantic checks in the proposal
after schema validation. The original provider contract and examples below
retain their frozen meaning.

## Provider conformance and scope selections

The [successor registry](resources/conformance/v1/manifest.json) pairs all
23 targets with their scoped CTS candidates. Read the [provider contract](resources/conformance/v1/contract.aeon)
and [scope requirements](resources/conformance/v1/scopes.aeon) together with
the inherited snapshots. See the [verification and export guide](docs/conformance-scopes.md).
These proposal-stage markers authorise rehearsal only.

## Header and prose snapshots

The [23 specification markers](docs/header-prose-spec-snapshots.md) pin
the coordinated AEON v1.0 header and prose contracts, including the
ordinary tagged-node selection and the complete SANSA Query scope.
Use the [byte manifest](resources/snapshots/header-prose/1/manifest.json)
for replay. Existing publication and implementation defaults remain in place.

## Coordinated implementation releases

The [shared AEON 0.17.0 checklist](https://github.com/AltoPelago/roadmap/blob/main/aeon/work-in-progress/release-0.17.0-checklist.md)
uses implementation betas while work lands and RCs once declared scope is complete.
Record exact reviewed specification revisions and any required immutable resource
snapshots before implementation RC acceptance. Keep normative review, snapshot
identifiers and language versions under this repository's existing authority;
an implementation beta/RC does not publish or rename a specification snapshot.
Retain historical snapshot bytes and distinguish proposed contracts from adopted
ones. Run this repository's validation and consuming publisher checks for changes.

## Archival releases

See [Archival releases](docs/archival-releases.md) for repository editions and Zenodo citations.

## AES header projection cutover

The [AES event contract](sources/aes/v1/aes-events-v1.aeon),
[Telex](sources/aes/v1/telex-aes-v1.aeon), and
[Film](sources/aes/v1/film-aes-v1.aeon) specify the coordinated v1
plane-relative header mapping. The [unpublished proposal](sources/aes/v1/aes-header-projection-cutover-v1.aeon)
retains its rationale and candidate conformance cases. Semantic use requires
exact trusted mapping pins; reader qualification and deployment precede durable
writers. Active [POEM v1](sources/poem/v1/poem-wire-v1.aeon) peers must
upgrade together to `header=$.poem`. Historical snapshots, including POEM
0.1, retain their original mappings. ADTP stays on hold.

## Validation

Use Node.js 22 or newer. Install the locked development dependencies once per
checkout and whenever the lockfile changes.

```sh
npm ci --ignore-scripts
```

Before committing, run

```sh
npm test
bash ./scripts/pre-commit-check.sh
```

This checks portable paths, the canonical source inventory, required envelope declarations,
identifier uniqueness, date ordering, related-document IDs, publication links and anchors, referenced
publication assets, table formatting and the contract-resource bundle. The consuming publication
build also checks projections and website output. That build validates every
canonical document, including those with `publish=false`: all tables require a
nonempty `|~ Caption` immediately after their final row. Source inventory and
parse-only checks do not replace the publisher's accessibility validation.

### Formatting embedded &ND tables

```sh
# Preview one complete source without writing it.
node scripts/format-and-tables.mjs sources/neon/v1/neon-v1-design.aeon
# Check all sources or write only the files that need formatting.
npm run check:tables
npm run format:tables
# Limit either command to specific files.
npm run format:tables -- sources/neon/v1/neon-v1-design.aeon
```

The pre-commit script runs the read-only check. It exits nonzero on formatting
drift or invalid input. The formatter uses parsed &ND v2 table locations and
logical column spans, measuring the literal AEON source in display columns.
It preserves captions, escapes, inline spaces and fenced examples. Before
writing any files it compares canonical &ND for every proposed edit.
The default scan covers published and unpublished documents in `sources/`.
Keep frozen resources unchanged. Padding changes source bytes, so coordinate
any downstream source digest updates when adopting a new revision.

## Informative AEON ABNF

[Draft grammar 0.8](resources/grammar/aeon/v1/0.8/aeon.abnf) translates the
Core v1.0 header and prose changes. Its manifest pins the mapped spec inputs.
Focused syntax tests run independently of the pending coordinated CTS target.
[Revision 0.7](resources/grammar/aeon/v1/0.7/) retains the historical recognition
evidence. See the
[maintenance and validation guide](docs/aeon-abnf.md).

## Public repositories

- [`aeonite-org/aeonite-specs`](https://github.com/aeonite-org/aeonite-specs) is the canonical specification source.
- [`aeonite-org/aeonite-cts`](https://github.com/aeonite-org/aeonite-cts) owns public conformance suites, runners, and CTS protocol material.

## Licensing

This repository uses artifact-specific licenses. Normative specifications and appendices use
`CC-BY-4.0`, conventions and reusable examples use `CC0-1.0`, and repository maintenance scripts use
`MIT`, unless an AEON envelope or file declares otherwise. See `LICENSE.md` and `LICENSES/`.


## Exact arithmetic snapshot 0.1

`resources/aeonic-operations/v1/snapshots/0.1/aeonic-arithmetic-v1.aeon`
and its `arithmetic-contract.schema.json` freeze
`aeonic-arithmetic-specs-v1-snapshot-0.1`. They cover exact addition,
subtraction, multiplication, chaining, history and explicit materialization.
The parallel CTS target is `aeonic-arithmetic-cts-v1-snapshot-0.1`.
Snapshot source/schema bytes are immutable; working source and schema retain
separate paths for future changes. The proposal remains unpublished and
comparison snapshots retain their existing scope.

## Rational arithmetic working draft

`sources/aes/v1/aeonic-rational-arithmetic-v1.aeon` and
`resources/aeonic-operations/v1/rational-arithmetic-contract.schema.json` define
the separate, explicitly selected `aeonic.operations.arithmetic.rational.v1`
proposal. It covers exact rational chaining, seven explicit grid-rounding modes,
history, deterministic diagnostics and portable workspace admission. Its CTS
lane is `aeonic-rational-arithmetic`; the working target remains mutable.
Publication is disabled. Existing finite/comparison snapshots and defaults retain
their contracts. No implementation conformance or capacity is established by
this draft; independent-runtime calibration is required before a snapshot.

## Rational arithmetic snapshot 0.2

The [snapshot record](docs/aeonic-rational-arithmetic-snapshot-0.2.md) identifies
`aeonic-rational-arithmetic-specs-v1-snapshot-0.2`. Its source and closed schema
are under `resources/aeonic-operations/v1/snapshots/0.2/`, aligned with the
parallel CTS snapshot. The six-operation profile, exact chaining, explicit
rounding, history and fail-closed diagnostics retain the tested working semantics.
The mutable source remains separate; lifecycle, publication and existing defaults
are unchanged. Snapshot preparation is separate from an implementation's claim.

## Civil-date temporal working contract

[`aeonic-temporal-civil-date-v1.aeon`](sources/aes/v1/aeonic-temporal-civil-date-v1.aeon)
and its [closed schema](resources/aeonic-operations/v1/civil-date-contract.schema.json)
define the explicitly selected `aeonic.operations.temporal.civil-date.v1`
proposal. Relations and calendar arithmetic are independently claimable complete
capabilities sharing exact canonical date ranges, declared origin/clamping
history, fail-closed diagnostics and portable calendar-work admission. ISO civil
dates stay within years 0001–9999. Clock, WTC, timezone and non-ISO resolution
remain outside this profile. The source is unpublished and mutable; no temporal
implementation, frozen snapshot or capacity claim is established here.

## Deferred value semantics guidance

The informative, unpublished proposals
[`aeonic-value-types-risk-analysis-v1.aeon`](sources/aes/v1/aeonic-value-types-risk-analysis-v1.aeon)
and [`aeonic-deferred-value-guidance-v1.aeon`](sources/aes/v1/aeonic-deferred-value-guidance-v1.aeon)
retain the exploratory value-type risk report and guidance for future operations.
They distinguish value identity from interpretation, infinity from indeterminate
outcomes, and explicit skip/stop processing policies from arithmetic values.
Scores remain provisional; unresolved behavior requires a future contract.
These documents introduce no implementation, CTS capability or snapshot changes.

## Unicode hardening regression data

The [candidate regression contract and capability inventory](docs/unicode-hardening-regression-contract.md) records existing identity, casing, wildcard, UTF-16 length and search responsibilities. This implementation-test work does not promote an immutable snapshot or add a released profile/CTS claim.

## Civil-date temporal snapshot 0.1

The [snapshot record](docs/aeonic-temporal-civil-date-snapshot-0.1.md) identifies
`aeonic-temporal-civil-date-specs-v1-snapshot-0.1`. Its source and closed schema
are frozen under `resources/aeonic-operations/v1/snapshots/0.1/`, aligned with
the parallel CTS snapshot. Relations and Calendar remain independent complete
capabilities. Working source/schema retain separate mutable paths; publication,
profile selection and all earlier snapshots remain unchanged. Implementation
claims must retain actual frozen-target executions and separate capacity evidence.

## Unqualified civil date-time working contract

[`aeonic-temporal-civil-datetime-v1.aeon`](sources/aes/v1/aeonic-temporal-civil-datetime-v1.aeon)
and its [closed schema](resources/aeonic-operations/v1/civil-datetime-contract.schema.json)
define a separate explicitly selected, unpublished working profile. Complete
Relations and Arithmetic capabilities share exact canonical point/interval sets,
independent origins and sticky clamping/approximation histories. Calendar shifts,
finite-decimal clock-coordinate shifts, complete-period steps and exact
materialization preserve gaps and endpoint membership. Portable admission guards
expansion and exact fractional arithmetic before allocation. Timezone/WTC,
elapsed-time authority and existing frozen snapshots remain separate. The
mutable CTS lane is `aeonic-temporal-civil-datetime`; this working contract
establishes no implementation conformance or native capacity.

## Property-selector candidate

The unpublished [property-selector proposal](sources/sansa/v1/property-selectors-v1.aeon)
and [0.1 contract resource](resources/sansa/v1/property-selectors-candidate.json)
prepare exact key/tag predicates, authorized property scope, additive adapter APIs
and bounded experimental verification. They add no runtime support or released
conformance claim. Positions and broader consumer admission remain separate;
publication, implementation adoption and release/deployment are not implied.

## Local ranks in direct Resolve

The unpublished [direct Resolve rank proposal](sources/sansa/v1/local-positional-resolve-v1.aeon)
defines ordered local ranks for read-only Resolve with bounded traversal.
The JavaScript provider admits them through its direct Resolve entry point.
Other consumers and providers have their own admission contracts.

## Civil date-time snapshot 0.1

The [snapshot record](docs/aeonic-temporal-civil-datetime-snapshot-0.1.md) identifies
`aeonic-temporal-civil-datetime-specs-v1-snapshot-0.1`, with frozen source/schema
under `resources/aeonic-operations/v1/snapshots/0.1/`. The explicit profile and
complete independent Relations/Arithmetic capabilities retain exact sets and
metadata. Mutable source/schema paths remain separate; the mutable CTS target
advances to0.2. Stable implementation claims require actual frozen-target runs
and separate native-capacity evidence. Existing snapshots and publication stay
unchanged; this is not timezone resolution or consumer/package adoption.

### Standalone civil clock working contract

The [proposal-stage civil clock contract](sources/aes/v1/aeonic-temporal-civil-clock-v1.aeon)
and [closed operation schema](resources/aeonic-operations/v1/civil-clock-contract.schema.json)
define explicitly selected `aeonic.operations.temporal.civil-clock.v1`.
Independent complete Relations and Arithmetic capabilities use exact point/interval
sets on a signed relative-day axis. Authored clocks start on day zero; shifts and
steps retain midnight carry, and materialization never discards it. Seven-stage
fail-closed diagnostics and explicit portable admission accompany the schema.
The working document remains mutable and unpublished. The separate
[snapshot record](docs/aeonic-temporal-civil-clock-snapshot-0.1.md) identifies
`aeonic-temporal-civil-clock-specs-v1-snapshot-0.1`, with frozen source/schema copies
under `resources/aeonic-operations/v1/snapshots/0.1/`. Mutable next advances to 0.2;
stable implementation claims require genuine frozen-target runs and separate native
capacity evidence. Existing frozen artifacts and package publication stay unchanged.


## Explicit single-day civil anchoring

The [anchoring working contract](sources/aes/v1/aeonic-temporal-civil-anchor-v1.aeon)
and [closed schema](resources/aeonic-operations/v1/civil-anchor-contract.schema.json)
add the explicitly selected `aeonic.operations.temporal.civil-anchor.v1` profile
and complete `Aeonic.Operations.Temporal.CivilAnchor` capability. One exact date
anchors authored clocks or derived clock sets, preserving signed relative-day
carry, exact endpoints, gaps and metadata in existing date-time value bundles.

This is a mutable normative proposal with publication disabled. Its deterministic
validation order and independent admission limits are part of the contract;
schema validity alone is insufficient. The [reuse inventory](resources/aeonic-operations/v1/civil-anchor-reuse.json)
pins the unchanged frozen date, clock and date-time value authorities. The
[snapshot record](docs/aeonic-temporal-civil-anchor-snapshot-0.1.md) identifies
`aeonic-temporal-civil-anchor-specs-v1-snapshot-0.1`, with isolated source, schema
and reuse inventory under `resources/aeonic-operations/v1/snapshots/0.1/`. Mutable
next advances to 0.2. Genuine passing frozen-target executions support stable
implementation claims; artifact validation, fixture replay and native admission
evidence retain their separate scopes. Consumer adoption and releases follow
separately.


### Known-offset coordinate working contract

The [owning proposal](sources/aes/v1/aeonic-temporal-known-offset-v1.aeon) and
[closed schema](resources/aeonic-operations/v1/known-offset-contract.schema.json)
define explicitly selected `aeonic.operations.temporal.known-offset.v1`: complete
independent Conversion and Relations capabilities over exact framed sets. The
ordinary 86,400-second coordinate model preserves original offset claims without
verifying physical UTC realization. The input-piece limit totals both operands.
The [snapshot record](docs/aeonic-temporal-known-offset-snapshot-0.1.md) identifies
`aeonic-temporal-known-offset-specs-v1-snapshot-0.1` and its isolated source/schema.
Mutable next advances to 0.2. Complete genuine execution against the matching
recognized immutable CTS target is required for a stable implementation claim;
artifact validation, native capacities, consumer adoption and releases remain
separate. Existing profiles and frozen snapshots retain their bytes and meanings.

The [known-offset arithmetic proposal](sources/aes/v1/aeonic-temporal-known-offset-arithmetic-v1.aeon)
and [closed schema](resources/aeonic-operations/v1/known-offset-arithmetic-contract.schema.json)
define the separate explicitly selected `aeonic.operations.temporal.known-offset-arithmetic.v1`
profile. Its complete Arithmetic capability requires exact frame-preserving shifts
and singleton coordinate differences, with portable work/workspace guards and
no-value diagnostics. The [snapshot record](docs/aeonic-temporal-known-offset-arithmetic-snapshot-0.1.md)
identifies `aeonic-temporal-known-offset-arithmetic-specs-v1-snapshot-0.1` and isolated
source/schema resources. Mutable next advances to 0.2. Stable claims require
complete genuine execution against the recognized matching immutable CTS target;
native capacity and consumer adoption remain separate. This is no physical
elapsed-time capability; existing frozen targets and defaults remain unchanged.


## Exact known-offset materialization snapshot 0.1

The unpublished [materialization source](sources/aes/v1/aeonic-temporal-known-offset-materialization-v1.aeon)
and [closed schema](resources/aeonic-operations/v1/known-offset-materialization-contract.schema.json)
own explicitly selected `aeonic.operations.temporal.known-offset-materialization.v1`.
The complete independent Materialization capability requires `materialize` with
both date and clock selectors. Success preserves a canonical reusable framed
bundle in `value` and returns a sibling exact `literal`, with original/current
offsets, origins and sticky histories retained. Matching guards precede exact
representability; output limits follow it. Conversion and authority-backed time
resolution remain separate. The [snapshot record](docs/aeonic-temporal-known-offset-materialization-snapshot-0.1.md)
identifies isolated source/schema resources and matching immutable CTS 0.1. Mutable
next advances to 0.2. Complete genuine frozen execution, native capacity and
consumer adoption remain separate; predecessor frozen assets are unchanged.

## Sun-dial portable binding snapshot 0.1

The unpublished [working WTC binding](sources/aes/v1/aeonic-temporal-wtc-v1.aeon)
and [closed schema](resources/aeonic-operations/v1/wtc-contract.schema.json) retain
Resolution, GapMaterialization and Export as independently claimable complete
capabilities. The [snapshot record](docs/aeonic-temporal-wtc-snapshot-0.1.md)
identifies immutable source/schema/defaults and matching CTS 0.1; mutable next
advances to 0.2. Publication remains disabled. Complete frozen execution, independent
native/source qualification and authority-data provenance are separate. A passing
protocol transcript or synthetic demo never establishes physical UTC authority.

## Named-zone WTC civil-day shift

The [unpublished proposal](sources/aes/v1/aeonic-temporal-wtc-civil-day-v1.aeon),
[closed schema](resources/aeonic-operations/v1/wtc-civil-day-contract.schema.json)
and [defaults](resources/aeonic-operations/v1/wtc-civil-day-resource-defaults.json)
define an independent calendar shift. It preserves wall-clock text without
consulting timezone rules. Resolution is a separate explicit operation.
[Civil-day snapshot 0.1](docs/aeonic-temporal-wtc-civil-day-snapshot-0.1.md)
preserves the initial rules. The working proposal advances to next 0.2.
The separate Sun-dial WTC snapshot 0.1 remains unchanged.

### Named-zone elapsed arithmetic (unpublished snapshot 0.1 and working 0.2)

[Working contract](sources/aes/v1/aeonic-temporal-wtc-elapsed-v1.aeon) ·
[Requests and results](resources/aeonic-operations/v1/wtc-elapsed-contract.schema.json) ·
[UTC mapping envelope](resources/aeonic-operations/v1/wtc-elapsed-authority.schema.json) ·
[Resource defaults](resources/aeonic-operations/v1/wtc-elapsed-resource-defaults.json).

Both shiftElapsed and differenceElapsed require continuous TAI and trusted,
pinned authorities. Structural validation alone cannot establish trust or
coverage. Existing frozen profiles remain unchanged.
[Elapsed snapshot 0.1](docs/aeonic-temporal-wtc-elapsed-snapshot-0.1.md)
preserves the initial contract. Working 0.2 starts with the same rules.

### Exact materialization of elapsed instants · unpublished snapshot 0.1 and working 0.2

[Snapshot 0.1 and frozen resources](docs/aeonic-temporal-wtc-elapsed-materialization-snapshot-0.1.md) · Working 0.2 below

[Contract](sources/aes/v1/aeonic-temporal-wtc-elapsed-materialization-v1.aeon) ·
[Request, result and verification schemas](resources/aeonic-operations/v1/wtc-elapsed-materialization-contract.schema.json) ·
[Limits](resources/aeonic-operations/v1/wtc-elapsed-materialization-resource-defaults.json)

The independent capability formats verified elapsed instants as local or
UTC-anchored WTC. Existing elapsed arithmetic and Sun-dial snapshots stay frozen.

### String operations (unpublished)

[Snapshot 0.1](docs/aeonic-string-snapshot-0.1.md) is immutable.
Working 0.3 accepts established prose in every text operand position and
returns ordinary strings for computed text.

[Six scalar operations](sources/aes/v1/aeonic-string-v1.aeon) ·
[Request and result schemas](resources/aeonic-operations/v1/string-contract.schema.json) ·
[Defaults](resources/aeonic-operations/v1/string-resource-defaults.json)

### Aeonic List Operations (unpublished)

[Snapshot 0.1](docs/aeonic-list-snapshot-0.1.md) is immutable.
Working 0.3 uses the `prose` category and preserves selected descriptors,
including omitted datatype annotations.

[Five list operations](sources/aes/v1/aeonic-list-v1.aeon) ·
[Closed binding](resources/aeonic-operations/v1/list-contract.schema.json) ·
[Resource defaults](resources/aeonic-operations/v1/list-resource-defaults.json).
The schema validates shape. Apply the pinned Core syntax and ordered checks
in the working proposal for complete validation.
