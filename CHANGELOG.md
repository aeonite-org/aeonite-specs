---
license: CC-BY-4.0
---

# Changelog

All notable changes to `aeonite-specs` are tracked here.

This changelog follows the release-governance sections used by the AEON v1 draft governance policy:

- Added
- Changed
- Fixed
- Removed
- Spec Impact
- CTS Impact

## Unreleased

- **Added** [23 header and prose specification snapshots](docs/header-prose-spec-snapshots.md)
  with a shared input manifest, scoped selection rules, Aeonic Operations 0.3
  resources and offline verification. AEON remains v1.0. The CTS names are
  proposed alignments only. No existing snapshot or default changes.

- **Breaking canonical, AES and integrity revision for AEON v1.0.**
  Validate the original document and its mode claim before canonical output.
  Expand only supplied headers, preserve datatype omissions and render
  established prose deterministically. Native and Portable AES retain
  `ProseLiteral` independently of datatype. GP Integrity now hashes covered
  canonical AEON bytes after excluding the recognised final envelope.
  AES Integrity retains its separate structural encoding. The worked examples
  require new CTS expectations. Historical artifacts and their pins stay intact.

- Give structure, profile and instructions comments the same standing as
  other structured channels. Each consuming format defines local meanings.
  Adoption by other tools creates no AEON conformance obligation. Informative
  ABNF revision 0.7 records the updated sources with unchanged productions.
- **Breaking annotation stream change.** Read `structure`, `profile` and
  `instructions` directly from `kind` for both line and block forms. Migrate
  old grouped records by promoting their recognized `subtype` to `kind`
  and removing `subtype`. The three existing direct kinds, source syntax,
  attachment and AES remain unchanged. The previous annotation CTS snapshot
  covers the earlier shape. The development target is
  `cts/annotations/v1/annotation-stream-cts.v1.next.json`.

- Adopt the bounded Core temporal literal clauses, GP preservation and
  admission clauses, and AEOS §5.14a. The supersession table identifies the
  exact adopted scope. Core and GP retain their document-level draft status,
  and WTC resolver qualification remains separate. Existing contract
  artifacts and CTS snapshots retain their bytes.

- Capture exact known-offset materialization specification snapshot 0.1 with
  isolated source/schema resources, preserving the reviewed operational body,
  complete capability, all nine selectors and resource allowances. Advance
  mutable next to 0.2; consumer adoption follows owning specification/CTS merge.

- Capture known-offset coordinate arithmetic specification snapshot 0.1 with an
  isolated source and schema; advance mutable next to 0.2. Reviewed operation
  semantics, closed definitions, capability boundaries and resource allowances
  remain unchanged. Consumer adoption follows owning specification/CTS merge.

- Record profile-owned generic admission in `aeon.gp.profile.v1` artifact
  version `1.1.0`. Trusted GP selection admits `symbol<time>` and applies
  position-specific and custom collection rules to generic claims. Symbolic
  clarifiers continue to be rejected. Consumers that require the `1.0.0`
  contract can use the previously pinned artifact and registry revision.
  Core, AES, canonical, and GP coverage remains in the experimental CTS targets.

- Capture known-offset coordinate specification snapshot 0.1 with an isolated
  source/schema and distinct identities. Advance mutable next to 0.2 without
  changing profile semantics, schema structure, resource allowances or previous
  frozen artifacts. Proposal lifecycle and disabled publication remain.

- Clarify that generic arguments declare relationships defined by the enclosing
  datatype and annotation context. Document the domain of absence for `null<T>`,
  the expected element domain for `list<T>`, and the boundary between Core
  conformance and validation under an active schema, profile, or convention.

- Reserve radix16 as the fixed base-16 radix alias and document its literal
  family, AES metadata and SANSA target handling. Informative ABNF revision 0.5
  refreshes recognition evidence against the amended draft and development CTS.

- Bound informative ABNF revision 0.4 to the current upstream source inventory
  and coordinated CTS/implementation commits for PR validation. Earlier
  grammar bundles and their recorded evidence retain their original bytes.

- Adopted physical LF/CRLF inside plain and structured block comments as newline
  separators wherever the surrounding grammar allows them, matching TypeScript.
  Updated normative references and informative grammar revision 0.3; retained
  earlier bundles. Comments without LF, literal payloads and compact-token
  boundaries retain their rules. Core next adds 207 CTS cases and Python exposes
  those comment newlines as layout tokens. Exact-byte CTS evidence supports
  offline recognition replay while cross-repository edits remain uncommitted.

- Audited the ABNF red-team feedback in informative revision 0.2, retaining
  revision 0.1 bytes. Preserved empty/comment-only documents and reduced-precision
  temporal markers; added 256 focused cases, 9,555 first-closer oracle cases,
  scoped TypeScript/Python evidence and richer production mappings. Recorded
  the TypeScript-only hidden-comment-newline separator discrepancy without
  changing implementation or normative language behavior.

- Added informative AEON Core v1 ABNF revision 0.1, section-level source mappings,
  additional-constraint catalogue, explicit source/CTS discrepancies, focused
  boundary cases and reproducible recognition reports for two pinned Core
  targets. CI checks exact source/CTS bytes and every reviewed disagreement.
  No normative language rule or historical CTS snapshot is changed.

- Fixed the AEON source escaping of literal periods in the comparison numerical
  grammar, preserving the decoded regular expression. Added four required table
  captions and separated two intentional forward-reference rejection examples,
  recording their classifications for the publication audit.

- Amended the working AEON/SANSA/AES contract to permit empty quoted property
  and attribute-entry keys, including reference and portable path segments.
  Empty names remain ordinary unique properties, distinct from root, missing
  names and whitespace names; no append semantics are introduced. Canonical
  ordering, SANSA creation and instruction lowering preserve empty names.
  Node tags, structural identities, datatype names and local address-space names
  retain their existing rules. This updates draft sources, not historical
  specification snapshots or an implementation release. Coordinated CTS coverage
  starts in development targets; immutable promotion remains separate.

- Clarified shared logical generic-depth accounting for AES, Telex and Film.
  A descriptor contributes its nesting level only when it contains generic
  arguments; leaves and clarifiers do not add a level, and sibling branches
  take the maximum. Corrected the AES example for `list<int>` from depth 1 to
  depth 0, matching the existing definition and logical validators. Film readers
  check the logical level after reading the bounded name/count and before
  generic-array allocation or recursive descent; writers use the same counter.
  Byte framing, tags, consumer-selected maxima and literal-generic rejection
  are unchanged. Film implementation corrections and new boundary CTS remain
  separate adoption work; historical snapshots are not rewritten or newly
  claimed by this clarification.

- Required type-descriptor generic arguments consistently in AEON, logical
  AES, Telex, Film, and integrity validation. Bare numeric and string arguments
  are invalid even for custom datatypes; numeric parameters remain expressible
  as clarifiers on the outer or nested type. Film retains historical physical
  framing for generic tag `02` but rejects the resulting invalid AES record
  before completed-stream acceptance or encoding. This is a breaking acceptance
  correction; released specification/CTS snapshots remain historical compatibility targets,
  and new CTS coverage starts in development manifests.

- Corrected canonical string rendering to preserve the ordinary-string versus
  trimtick literal-family boundary. Ordinary strings now remain escaped
  double-quoted strings even when their decoded value contains line breaks;
  trimticks retain their marker and delimiters in both block and inline forms.

- Advanced the symbol-capable Film v1 contract and reader-conformance
  authorities to `film-specs-v1-snapshot-0.2` and
  `film-cts-v1-snapshot-0.2`, preserving the historical 0.1 snapshots.

- Replaced width-bearing trimtick markers with a single [$ >] opener and
  defined exact gutter normalization: the first nonblank payload line selects
  U+0020 SPACE or U+0009 TAB, the minimum common run is removed, mixed
  indentation remains valid payload, and marker-width metadata is retired.

- Added nonempty pipe-delimited symbolic literals, the reserved [$ :symbol]
  datatype, and the distinct AES [$ SymbolicLiteral] kind. Symbols use
  string-style escapes plus [$ \\|], remain distinct from strings, have no
  Core ordering, and materialize to JSON strings only with an explicit lossy
  diagnostic.

- Added reduced-granularity Core date literals: [$ YYYY-] for year ticks and
  [$ YYYY-MM] for month ticks. They retain the existing [$ DateLiteral] family,
  preserve authored granularity, and may be composed with a clock tick in
  datetime and WTC literals without defaulting omitted calendar fields.

- Added the conceptual temporal-ticks appendix, distinguishing source-domain
  granularity, tick extent, exact coordinates, resolved instants, operational
  point treatment, mapping images, and tick stepping from elapsed-duration
  arithmetic without changing AEON Core syntax.

- Added the implementation-gated WTC zone-resolution appendix, consolidating
  named-zone candidate mapping, offset agreement, overlap selection, gap
  materialization, unknown-offset preservation, dual-anchor conflicts,
  timezone-authority drift, and the production-profile adoption gate.

- Documented UTC, TAI, UT1, TT, and GPS timescales in the temporal convention, added the independent `timescale` attribute, clarified civil/zoned-civil/offset/universal/geographic anchoring, and recorded that Core and AES already preserve timescale-labelled WTC values as ordinary named temporal contexts.

- Defined profile-independent radix fractional scale as preserved representation
  metadata via `radixScale(...)`, without changing representation or numeric equality.

- Defined the proposal-stage `aeon.value.radix.numeric.same-base.v1` and `aeon.value.radix.numeric.cross-base.v1` profiles for exact base-2-through-base-64 radix equality and ordering while preserving representation identity as the default. The same-base profile rejects mixed bases; the cross-base profile compares finite values with independently resolved bases as exact rationals without host-number conversion.
- Replaced the legacy formal Markdown corpus with 79 canonical AEON envelopes containing embedded
  &ND documents, moved authoritative contract resources under `resources/`, and made generated
  website and compatibility projections downstream artifacts rather than checked-in sources.
- Aligned local anchors, fragment targets, named footnotes, and semantic wrappers on the shared
  case-sensitive v2 identifier grammar `[A-Za-z0-9][A-Za-z0-9._:-]*`.
- Added proposal-stage v2 structural block escapes: a leading `\` at a block-open position quotes a
  real heading, list, quote, rule, extension, raw-fence, paired-fence, or semantic-fence opener as
  ordinary paragraph text while leaving the global inline escape set closed.
- Added proposal-stage semantic wrappers: `~~~(id)` / `~~~` blocks and `[(id) content]` inline text.
  Their IDs are retained for consumers but omitted from the reference HTML projection.
- Replaced the proposal-stage `===` and `***` v2 paired blocks with untagged `~~~#` header text and
  `~~~^` / `~~~` disclaimer blocks, and added rich inline `[^ ...]` disclaimers.
- Added `~~~'` as a proposal-stage rich block comment in &ND v2; consumers control visibility and
  the reference HTML projection preserves it as hidden content.
- Removed the briefly introduced `~~~language` and `~~~~language` code-fence alternatives before
  publication; triple/quadruple backticks remain supported in v1 and inherited v2 parsing.
- Added the proposal-stage v2 `~~~$` code-block family with optional language and `[n]` numbered-line
  intent; v2 canonical output normalizes inherited backtick code blocks to this spelling.
- Added unnumbered `~~~$` and `~~~$ language` code fences to v1 while retaining backticks as v1's
  preferred canonical output; `[n]` dollar fences remain v2-only, and canonical emitters select the
  alternate supported fence on an exact payload-closer collision.
- Added proposal-stage v2 table alignment through `<--`, `-=-`, and `-->` separator cells plus
  adjacent `>` horizontal `colSpan` markers for header and body cells; v1 rejects both extensions.
- Added contextual `- [?]` / `- [!]` advisory list markers, visible `~~~?` / `~~~!` advisory
  paragraphs, and clarified that inline `[? ...]` / `[! ...]` presentation remains consumer-owned.

### Added

- Added the normative Film v1 binary-encoding draft, aligned with
  `film-specs-v1-snapshot-0.1` and the immutable 72-vector
  `film-cts-v1-snapshot-0.1` conformance target.
- Added a first-class AES v1 specification family containing the portable
  event contract, Telex text encoding, compatibility contract, family index,
  and Aeonic Semantic Language proposal.
- Added explicit AES ownership boundaries for event representation, encoding,
  profiles, projections, ordering, fidelity, and downstream value semantics.
- Added the normative draft `aeon.gp.assertion.v1` convention, defining the
  explicitly activated subject-predicate-object interpretation of typed AEON triples while keeping
  graph, RDF, provenance, history, authority, and truth semantics in their responsible layers.
- Added proposal-stage `&ND` v1-to-v2 migration and v2 consumer-conventions documents, covering the
  asymmetric parser boundary, mechanical syntax migration, supported v2 surface, and the explicit
  split between Core fields and consumer-owned behavior.
- Added the proposal-stage `&ND Core v2` AST contract, including effective-version metadata,
  promoted node shapes, and canonical emission boundaries.
- Added initial SANSA v1 draft specification tree under `sansa/v1/drafts/`.
- Promoted SANSA Addressing and Resolve documents to draft status.
- Added SANSA lifecycle placeholders for `sansa/v1/proposals/` and `sansa/v1/published/`.

### Changed

- Changed native `.aeos` authoring so `min_value` and `max_value` are AEON
  number literals, while the portable `SchemaV1` representation retains exact
  canonical number lexemes as strings.
- Required exact numeric-bound comparison independent of binary floating-point,
  safe-integer, and fixed-width integer limits, including bound syntax and
  ordering validation.
- Advanced the AEON v1 compliance and official-index conformance pointers to
  the immutable Core 0.3 and AEON-to-portable-AES projection 0.3 CTS manifests;
  historical generic-path snapshots remain unchanged.
- Published the AES v1 index, `aes.events.v1`, the portable compatibility
  contract, and `telex.aes` v1. The Aeonic Semantic Language remains a proposal;
  Film and Tape remain planned work.
- Split portable AES datatype metadata into base-name `datatype`, recursive
  ordered `generics`, and ordered tagged-literal `clarifiers`. Telex retains one
  compact `datatype=` line and expands or recombines it at the encoding boundary.
- Set the default AES v1 generic-depth guard to `1` for both complete and partial
  streams, with explicit opt-in required for a higher supported limit.
- Replaced AES text-only architecture diagrams with `org.aeonite.gp.graph.v1`
  views and plain-text fallbacks, and removed the remaining Mermaid fallback
  from the Neon v1 summary graph.
- Superseded the legacy AST-shaped AES appendix with `aes.events.v1` and moved
  Shared AEON Value Semantics into AES as the Aeonic Semantic Language while
  retaining the historical document ID and `aeon.value.*` profile identifiers
  for compatibility.
- Extended AEON structural identity to every headed structural occurrence, including attribute-entry
  and literal-node heads, under one document-wide uniqueness rule.
- Clarified that v2 local-fragment integrity is a second-pass document validation rule, omitted image
  modes intentionally normalize to explicit `inline`, `autoNumber?: true` is an additive opt-in AST
  field, and `[.]` is solely a line-break node rather than a directional marker.
- Replaced generic inline todo markers in the `&ND Core v2` proposal with homogeneous first-class
  `todo_list` and `todo_item` structures introduced by exact `- [state] content` prefixes.
- Made `[n]` contextual to headings and first-class `auto_number_list` blocks.
- Promoted `[% content]`, `[% (id) content]`, and `[% (id)]` as anonymous/named footnote definitions
  and backward named references, while leaving labels and presentation to processors.
- Allowed immediate two-space nested lists in v2 and made the reference HTML projection visibly
  calculate hierarchical numbers for opted-in headings.
- Defined leading `[>]` and `[<]` markers in unordered items as contextual bullet replacements while
  retaining their existing inline AST and later-marker behavior.
- Extended the formatted paragraph fence family with `~~~*` strong, `~~~/` emphasis, and `~~~_`
  underline blocks while keeping plain `~~~` as ordinary paragraph text.
- Updated the `&ND Core v2` proposal to record the executable parser, canonical, HTML, budget,
  extension, and strict forward-compatibility boundaries.
- Consolidated the `&ND Core v2` first-draft candidate surface into Core, Core-syntax-plus-convention,
  and deferred dispositions; content-bearing inline tags now use rich `children` while identifiers
  and metadata remain scalar.
- Defined local navigation through inherited `[@ #id | label]` links to `[# id]` anchors, with a
  portable ID grammar, forward links, document-wide uniqueness, and strict unresolved-target errors;
  external resources continue to use ordinary `[@ target | label]` links.
- Promoted `[~ source | alt | mode]` as the v2 inline-image form with mandatory alt text, an
  `inline` default, closed `inline`/`half`/`full` display intents, and deterministic canonical output.
- Defined image-source resolution as a consumer boundary: Core preserves authored sources, while the
  reference HTML renderer offers explicit credential-free HTTP(S) `imageBaseUrl` resolution,
  source-provenance metadata, and fail-closed URL handling.
- Audited `&ND` v2 first-draft readiness, separating the healthy executable grammar and tooling
  surfaces from remaining publication blockers: embedding/API contract text, exact projection
  snapshots, broader spans and combinations, migration guidance, and consumer conventions.
- Closed all documented `&ND` v2 first-draft candidate gates while retaining proposal lifecycle
  status pending an explicit reviewed promotion of formal documents and CTS metadata.
- Froze headerless v2 selection as a host-controlled typed-channel operation requiring both reader
  capability and explicit effective version, with source declarations taking precedence, and added
  the corresponding v2 public API contract and boundary checks.
- Added machine-readable projection contract `and-v2-projection-v1`, pinning complete promoted-surface
  coverage through exact standalone/embedded canonical and inert HTML snapshots, including nested,
  image-resolution, full-document, and unsafe-resource cases; the contract now also pins 46 exact
  source-span assertions and a 36-entry cross-form interaction matrix.
- Added proposal-stage v2 `~~~|` card containers: unnamed cards are visible boxes, while a rich
  opener title carries collapsible intent; card bodies contain ordinary block children.
- Replaced the provisional equals-free `&ND` typed-value spelling with exact AEON
  `[:type = scalar]` syntax, a closed inline-scalar family list, structured datatype adornments,
  reserved type/literal compatibility checks, and AEON-canonical scalar output.
- Pinned the `&ND` v2 inline-scalar boundary as machine-readable contract
  `and-v2-aeon-inline-scalar-v1`, aligned with AEON TypeScript `0.12.1`, with mandatory AST,
  canonical, HTML, alias, and exclusion checks plus an optional live AEON drift check.
- Changed AEON draft encoding-family literal syntax from `$payload` to `&payload`.
- Changed NEON draft AEON integration examples and text-preservation guidance to use `&...` encoding literals.
- Expanded Shared AEON Value Semantics proposal with explicit profile-selection, string collation, temporal comparison, and mutation-compatibility guidance.
- Added a value-family semantic classification table covering AEON Core reserved value families, references, separator literals, SANSA literals, containers, and custom datatype labels.
- Added the missing `nan` entry to the AEON v1 reserved datatype-name table to match existing NaN examples and compatibility text.
- Clarified toggle semantics: toggle-token equality is exact, while Boolean compatibility requires explicit conversion or a profile-defined comparison domain.
- Broadened `isValue(...)` semantics to mean any concrete value outside the non-value group, rather than only finite number/string/Boolean scalar values.
- Clarified hex semantics: `HexLiteral` is distinct from `RadixLiteral`, canonical hex-payload identity is not numeric/radix/color/byte equality, and richer interpretations require explicit profiles.
- Clarified that `radix16` is not a reserved Core v1 shorthand; base-16 radix values use `radix[16]` and remain distinct from `hex`.
- Clarified encoding semantics: `EncodingLiteral` has payload-string identity by default, `base64` is not `radix[64]`, and decoding, byte identity, media type, and text interpretation require explicit profiles.
- Added encoding-family naïve payload order over preserved encoded payload characters.
- Added separator-literal naïve order over canonical separator payloads, while reserving IP, version, dimension, delimited-record, and other domain ordering for explicit profiles.
- Clarified that naïve separator order never splits payloads, and profile-defined splitting/order must treat separator specs as claims unless trusted or validated.
- Clarified SANSA address-literal semantics: address-expression identity/order are syntactic defaults, while exact target identity, selector equivalence, resolution, and AEON versus non-AEON namespace meaning belong to consumers.
- Strengthened SANSA namespace- and domain-neutrality language, clarifying that SANSA member selectors describe semantic traversal rather than AEON object traversal.
- Clarified structural container semantics for `object`, `list`, `tuple`, and `node`, including minimum structural equality, lack of default structural ordering, and schema/profile ownership of mutation compatibility.
- Clarified reference semantics by separating reference-form identity, read-only followed-value inspection through conceptual `follow(reference)`, and reference resolution/materialization.
- Renamed the schema proposal's reference-inspection control from `resolve_reference_form` to `follow_reference_form` to avoid implying materialization or value substitution.
- Clarified SANSA.Query consumes active Shared AEON Value Semantics profiles for ordering, comparison, case mapping, and future temporal behavior.
- Aligned Shared AEON Value Semantics proposal-stage profile identifiers with the implementation surface, including `aeon.value.default.v1`, `aeon.value.string.codepoint.v1`, `aeon.value.string.natural.ascii.v1`, and explicit locale profile examples such as `aeon.value.string.locale.fr.v1`.
- Updated the repository README layout to include SANSA as a first-class specification family.
- Updated the repository README to point to this changelog as the release-facing change history.

### Fixed

- None.

### Removed

- None.

### Spec Impact

- Adds a new scalar representation family without assigning enum, identifier,
  reference, or schema-constant semantics; the GP profile assigns [$ :symbol]
  no clarifiers, and Film appends its code at [$ 18] without renumbering any
  existing kind.
- Establishes `aes.events.v1` and `telex.aes` v1 as published conformance
  targets without promoting the Aeonic Semantic Language proposal.
- Makes the current v2 implementation shape reviewable without promoting v2 beyond proposal stage.
- Introduces draft SANSA specification text for semantic addressing and deterministic structural resolution.
- Keeps read-only SANSA Query semantics in proposal status while the query surface continues to evolve.
- Starts the encoding-family literal migration by reserving `&` for `encoding`, `base64`, `embed`, and `inline` payload literals in draft spec text.
- Keeps the payload alphabet and payload capture semantics unchanged; the payload excludes the literal prefix.
- Frees `$` for the planned SANSA address literal in the AEON language specification.
- Establishes Shared AEON Value Semantics as the common prerequisite for SANSA.Query temporal comparison and future SANSA.Mutate typed write compatibility.
- Clarifies that separator literals and other textual source forms do not automatically fall back to string semantics; domain-specific comparison requires an active profile.
- Prevents `yes`, `on`, `no`, and `off` from being collapsed into Boolean equality by default.
- Defines the minimum non-value group for value predicates as Missing, explicit null, explicit absence values, and NaN.
- Prevents `hex` from being treated as a shorthand for `radix[16]` or another radix family by default.
- Keeps base-16 radix intent explicit through `radix[16]` rather than adding a potentially confusing `radix16` alias.
- Prevents encoding-family values from being treated as decoded bytes, decoded text, radix values, or generic string collation inputs by default.
- Gives encoding-family values a deterministic portable fallback order without assigning decoded-byte, decoded-text, media, hash, or radix meaning.
- Gives separator literals a deterministic portable fallback order without assigning domain meaning to separator characters.
- Prevents document-local separator clarifiers such as `sep["."]` from silently authorizing semantic splitting, IP parsing, version parsing, or domain ordering.
- Prevents AEON-hosted `:sansa` values from being treated as AEON paths by default when they may target another SANSA-compatible semantic namespace.
- Makes AEON's relationship to SANSA explicit as an AEON binding-model namespace adapter rather than the owner of SANSA traversal semantics.
- Defines minimum structural equality for objects, lists, tuples, and nodes while keeping list/tuple coercion, structural ordering, and mutation behavior explicit.
- Prevents implicit reference following in comparison and validation contexts while keeping reference resolution/materialization separate from explicit read-only followed-value checks.
- Migration: update encoding-family literals from `$payload` to `&payload`.
- Migration: pre-publication AES consumers must adopt the split datatype fields
  and v1 limit semantics before claiming conformance to the published baseline.

### CTS Impact

- Adds mutable next-suite coverage for symbolic syntax and typing, portable AES
  projection, canonical escaping, and strict-versus-transport JSON lossiness.
- Extended AEOS numeric-form coverage for exact decimals, integers beyond
  signed 128-bit range, invalid bound lexemes, and reversed ranges.
- Published immutable shared targets `aes-events-cts-v1-snapshot-0.1` and
  `telex-cts-v1-snapshot-0.1`, with pinned suite digests and independent
  JavaScript and Rust passes.
- The local v2 proposal runner now checks declared and embedded parsing, v1 compatibility,
  canonical fixed points, HTML projection, nested contexts and rich inline content, inline and
  paired-block budgets, document-local fragment integrity, opaque extensions, and unpromoted syntax.
- Updated proposal-stage Value Semantics CTS expectations so `isValue(...)` follows the concrete-value basis, including accepting infinity and container values while excluding Missing, explicit null, explicit absence values, and NaN.
- Added proposal-stage Value Semantics CTS coverage for portable `aeon.value.default.v1` and `aeon.value.string.codepoint.v1` profile selection.
- Updated SANSA.Query CTS expectations to align query `isValue(...)` behavior with the Shared AEON Value Semantics concrete-value basis.
- Future CTS work is expected for SANSA address parsing/canonicalization and the AEON encoding literal prefix migration.
