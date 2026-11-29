# AEON tagged node snapshot 0.1

Frozen on 2026-11-30 as `aeon-node-model-specs-v1-snapshot-0.1`. The
[authored amendment](../resources/aeon/v1/snapshots/0.1/node-model.aeon)
and its [byte manifest](../resources/aeon/v1/snapshots/0.1/manifest.json)
capture the reviewed node-model candidate as a draft specification snapshot.
Select it explicitly for the revised node model. The snapshot retains v1
language, event, Telex and Film identifiers.

Use specification revision
`ed6639b38bcffb1b538f9715c0a696c0172e4a8a` for inherited rules. Within this
snapshot the amendment governs the following clauses.

| Surface | Selected node semantics |
| --- | --- |
| Core and canonical source | Node declarations, named and indexed scope, metadata, strict typing, authored reference availability and canonical layout. This supersedes the inherited keyed assignment and implicit head model for nodes in this snapshot. |
| Portable AES | One tagged node record, direct attribute and child paths, selected source provenance and logical tag validation. |
| Telex and Film | Intrinsic tag encoding and canonical Telex field order, plus Film §6.1 at the inherited revision. |
| SANSA and AEOS | Fixed structural-path parity and intrinsic tag predicates wherever the consumer admits them. |

Existing ABNF revision 0.5 describes the historical grammar. The snapshot's
amendment and inherited normative text define the selected contract. AEOS
consumer admission and source write-back after materialisation retain their
own decisions.

Companion CTS snapshots identify this specification by both snapshot ID and an
exact repository revision containing the artifact. Package conformance claims
require execution of the selected CTS snapshot by the implementation.
