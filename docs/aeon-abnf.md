---
license: CC-BY-4.0
---

# Maintaining the informative AEON ABNF

The formal overview is authored in
[`appendix-aeon-abnf.aeon`](../sources/appendices/v1/appendix-aeon-abnf.aeon).
[Draft revision 0.8](../resources/grammar/aeon/v1/0.8/) maps the current
Core v1.0 header and prose rules. The default metadata check verifies exact
source hashes, anchors and production mappings. The unit tests exercise the
root grammar, discovery line and adjacent prose opener. A grammar match does
not validate standard fields, mode, annotation attachment or normalisation.
Add CTS inputs, classifications and evidence only after the coordinated Core
target is available.

[Revision 0.7](../resources/grammar/aeon/v1/0.7/) is the last bundle with
pinned CTS evidence. Revisions 0.1 through 0.7 retain their original bytes.
For 0.7, historical replay reads exact mapped sources from local Git tree
`c1431b2bdfbe3fcadaa291ac4f9c8c6ee1c8220b`. The manifest records the earlier
base of the amendment. A shallow checkout needs the amended tree as well.
The historical checks below do not establish coverage for 0.8.

Revision 0.3 adopted the explicit working specification amendment: physical LF,
including LF in CRLF, inside any completed block-comment channel counts wherever
a newline separator is allowed. The `newline-block` sublanguage requires LF
before the first closer. Comments without LF, bare CR and Unicode separators do
not supply newline separation. Literal payloads and compact-token boundaries
keep their own rules. The historical TypeScript/Python difference in the
[revision 0.2 audit](aeon-abnf-red-team-audit.md) is resolved by this amendment
and the Python change, rather than by rewriting historical evidence.

## Reproduce validation

Use Python 3.10 or later for grammar checks and Python 3.12 or later for the
optional Python implementation probes:

```sh
python3 -m venv /tmp/aeon-abnf-venv
/tmp/aeon-abnf-venv/bin/python -m pip install -r scripts/requirements-abnf.txt
/tmp/aeon-abnf-venv/bin/python -m unittest discover -s tests -p 'test_abnf.py'
/tmp/aeon-abnf-venv/bin/python scripts/check-aeon-abnf.py --bundle resources/grammar/aeon/v1/0.7 --historical-sources --cts-root ../aeonite-cts
bash scripts/pre-commit-check.sh
```

The checker compares exact manifest and suite bytes, including the committed Core next amendment. Its commit and SHA-256 digests are
recorded explicitly. The specification source amendments are identified by file
hashes relative to the recorded upstream baseline.
The released Core 0.5 files remain unchanged.

For fully offline CI replay, use the exact-byte CTS input evidence archive:

```sh
/tmp/aeon-abnf-venv/bin/python scripts/check-aeon-abnf.py --bundle resources/grammar/aeon/v1/0.7 --historical-sources --cts-archive resources/grammar/aeon/v1/0.7/cts-inputs.json
```

The archive retains the authoritative external manifest/suite bytes, their MIT
license and provenance. It is read-only recognition evidence, not a second CTS
authoring surface. All verdict changes must originate in `aeonite-cts`; refresh
an evidence archive only in a new reviewed grammar revision. The offline replay
and direct checkout produce the same report. This avoids a cross-repository CI
dependency on a future CTS merge.

The Python ABNF backend and package version are fixed. Parser exceptions fail
the run rather than being counted as syntax rejections. The historical replay command
compares freshly computed evidence with the checked-in report. The dependency-free
`--metadata-only` mode checks current source pins, anchors, production mappings
and any recorded evidence hashes in pre-commit checks. It skips recognition.

The optional runtime probe defaults to 0.7 and reads its historical sources
from the Git tree above. It requires built TypeScript modules and Python
sources in an AEON checkout. Selecting draft 0.8 explicitly reports that
runtime cases are pending before either implementation runs. Use an implementation
matching the historical cases, such as AEON 0.17.0
(`b477b6689b7b7f9f3363c77a4297303b038e2ca0`). Later grammars can reject
legacy node syntax in those cases.

```sh
/tmp/aeon-abnf-venv/bin/python scripts/probe-aeon-abnf-runtimes.py --aeon-root ../../altopelago/aeon
```

Revision 0.5 checks 317 cases per implementation, including strict-mode radix16
acceptance and hex literal mismatch, without rebuilding TypeScript. There are no remaining runtime
overrides in this revision. The recorded observations disclose the dirty checkout
and fingerprint the available artifacts, without claiming complete transitive
build provenance. `--write-report` is required to replace runtime evidence; its
manifest digest must then be explicitly reviewed and updated.

## Bundle contract

- `aeon.abnf` contains RFC 5234 + RFC 7405 grammar over decoded scalar values.
  Its `aeon` entry consumes the complete input and has no parser-specific hooks.
- `manifest.json` records source digests, baseline Git revision, working-input
  status, source IDs, lifecycle and normativity, section-level mappings, stable
  production IDs, constraints, CTS suite groups and intentional overacceptance.
  `C-` IDs catalogue obligations; `G-` records unresolved discrepancies; `H-`
  records historical expectations. These IDs do not create normative requirements.
- `cts-expectations.json` pins consumed external manifests and suites. Every
  recognition disagreement is explicit, with a complete case digest, expected
  recognition, explanation and references. There is no error-code allowlist.
- `cts-inputs.json` is the licensed exact-byte external CTS evidence archive.
- `boundary-cases.json` contains recognition and selected runtime expectations.
  It includes intentional grammar overacceptance and is not an official CTS suite.
- `runtime-evidence.json` records local TypeScript/Python observations and limits.
- `validation-report.json` records selected/excluded accounting, artifact hashes,
  reviewed disagreements, and independent bounded comment oracles. Each of 9,555
  payloads checks both first-closer recognition and the LF-bearing sublanguage.

The baseline includes draft normative references. The grammar does not confer
published status on drafts and is not a new language compatibility snapshot.

## Interpreting the report

`positive-match` and `negative-rejected` mean recognition agrees with a CTS
verdict. A negative rejection does not prove that it occurred for the intended
diagnostic reason. `extra-constraint` means matching source still needs the
catalogued check; the grammar checker does not execute it.

`open-source-discrepancy` and `historical-expectation` retain reviewed differences.
Revision 0.3 still misses one positive legacy reference fixture per target and
retains the known raw-backtick escape questions. Zero-binding documents and the
number-versus-temporal markers remain intentional supported forms.

Revision 0.4 preserves 0.3 grammar behavior and refreshes source/CTS provenance
for the isolated PRs. Revision 0.5 retains the grammar productions and refreshes
the datatype-policy evidence for the reserved base-16 alias. The released Core
target retains its historical rejection of the alias. Revision 0.6 refreshes
the Value Types source pin for the adopted Core year bound and reuses the 0.5
grammar, CTS inputs, classifications, boundary cases and runtime observations.
Revision 0.7 records the consumer-defined comment semantics and the then-current
formatted source files directly. Channel attachment stays with Core. Payload
interpretation belongs to each consumer. The grammar, CTS evidence and
runtime observations are unchanged from 0.6.

The report covers the pinned Core 0.5 target (299 selections), the amended Core
next target (657 selections), 465 focused cases and bounded lexical oracles.
It does not establish exhaustive language equivalence, ambiguity freedom,
performance bounds, annotation attachment or downstream semantics.

## Table formatting and exact source pins

The published 0.6 manifest and report retain their original bytes. For the three
0.6 sources changed by table alignment, [the formatting record](../metadata/abnf-table-format.json)
pairs the original manifest digest with the exact formatted file digest. The
0.6 formatting check requires both matches. It does not normalize whitespace or accept
arbitrary reformatting. Historical replay still uses the manifest alone. Future
grammar revisions should pin their own inputs directly.

## Revise without losing evidence

Retain shared revision bytes. Create a new versioned directory for substantive
changes, then update the default bundle and CI command together. Review source
and CTS differences before changing hashes or verdict classifications.

Historical 0.1 and 0.2 source pins predate the amendment. To replay their reports
against a matching old CTS checkout, pass `--bundle` and `--historical-sources`:
that explicitly reads the mapped source bytes from the bundle's recorded local
Git revision, checks their hashes, and leaves the working tree untouched. It does
not replace missing inputs or bypass a digest mismatch. The source bytes in the newer bundles are identified by their hashes and are
not claimed to be contained in their baseline Git commit.

Use `--write-report <path>` only after reviewing the new source mappings,
classifications, boundary cases and archive. It writes evidence, not verdicts.
Before publication, run the consuming publisher's audits, projections and build.
ABNF/metadata are CC-BY-4.0; focused fixtures are CC0-1.0; maintenance code is MIT;
the copied CTS archive retains the external MIT license.
