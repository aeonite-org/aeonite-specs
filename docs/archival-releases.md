---
license: CC-BY-4.0
---

# Archival releases

This repository publishes citable source editions through GitHub Releases and
[Zenodo's GitHub integration](https://help.zenodo.org/docs/vcs/archive-software/vcs-upload/).
Use an independent `vMAJOR.MINOR.PATCH` tag for each edition, starting with
`v0.1.0` if the repository has no prior release. Release when there is a
reviewed milestone worth citing. Keep language versions, implementation package
versions and individual snapshot identifiers in their existing namespaces.

A release captures the entire specification source tree, including proposals
and drafts. Each document's envelope continues to control its standing and
publication. The repository release preserves a revision of the corpus and its
resources alongside the existing document and resource snapshot identifiers.

## Prepare and publish

1. Confirm the repository is enabled in [Zenodo's GitHub settings](https://zenodo.org/account/settings/github/).
   Wait for the repository validation workflow to pass on the default branch.
2. On GitHub, open **Actions → Prepare archival release**. Select the default
   branch, enter an unused tag and run with **dry run** selected. The run summary
   shows the exact commit and the successful validation run for that commit.
3. Run the workflow with **dry run** cleared. Check the commit in this second
   run's summary, since the branch may have advanced. Open the draft from
   the run summary. GitHub will use the draft's target commit to create the
   tag when you publish. Confirm the target and make sure the tag is still unused.
4. Edit the release notes before publishing. Name the specifications and
   immutable resource snapshots added or changed. State their lifecycle status.
   For a coordinated CTS edition, link the corresponding release and exact
   CTS commit when available.
5. Publish the draft in GitHub. Zenodo archives the tagged source. In Zenodo's
   GitHub dashboard, confirm ingest succeeded and verify the version, creators,
   source archive and licensing. Check that the record describes the
   artifact-specific terms in [LICENSE.md](../LICENSE.md).
   Add the version DOI to the GitHub release notes. Use that DOI for reproducible
   citations and the concept DOI for a link to the repository's release series.

Use branches and GitHub draft releases for work in progress. Publish GitHub
releases when you intend to archive the source. Keep published tags fixed and
issue a new tag for source corrections. If Zenodo ingest fails, inspect
**Errors** in the Zenodo dashboard before retrying; see the
[Zenodo troubleshooting guide](https://support.zenodo.org/help/en-gb/24-github-gitlab-integration/204-why-does-my-github-gitlab-release-fail-with-an-error).
