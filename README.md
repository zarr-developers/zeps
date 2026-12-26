# Zarr Enhancement Proposals (ZEPs)

## Community Feedback Process for Zarr Specifications

ZEP stands for Zarr Enhancement Proposal. A ZEP is a design document providing
information to the Zarr community, describing a modification or enhancement of
the Zarr specifications or a new feature for its processes or environment. The
ZEP should provide specific proposed changes to the Zarr specification and a
narrative rationale for the specification changes.

We intend ZEPs to be the primary mechanism for evolving the spec, collecting
community input on significant issues and documenting the design decision that
has gone into Zarr.

## Proposing a new ZEP

**Specification ZEPs**, which propose changes to the Zarr specification, live in
the [`zeps/` folder of zarr-specs](https://github.com/zarr-developers/zarr-specs/tree/main/zeps)
and are proposed in a single pull request there, together with the specification
changes. Its README describes the workflow. They are published on this website
all the same.

**Process ZEPs** are submitted as a draft ZEP in the [draft folder](https://github.com/zarr-developers/zeps/tree/main/draft)
of this (*zeps*) repository via [GitHub pull request](https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/proposing-changes-to-your-work-with-pull-requests/creating-a-pull-request).

The PR should contain the narrative text of the ZEP with the name `ZEP<n>.md`
where `<n>` is an appropriately assigned four-digit number. The draft ZEP must
use the [ZEP X - Template and Instructions](https://zarr.dev/zeps/template/template.html)
file.

To read more on `Submitting a ZEP`, please refer [here](https://zarr.dev/zeps/active/ZEP0000.html#submitting-a-zep).

The front matter of a ZEP needs a `description`. When a ZEP moves to another
status folder, add its previous path, so that existing links keep working:

```yaml
---
description: One sentence about what this ZEP proposes.
redirect_from: /draft/ZEP0001
---
```

## Contributing to the website

The ZEPs in this repo are published automatically at https://zarr.dev/zeps/ with
[VitePress](https://vitepress.dev/). The sidebar and the lists of ZEPs and
meeting notes are built from the files in the repo, so adding a ZEP needs no
website changes.

The specification ZEPs are taken from a checkout of
[zarr-specs](https://github.com/zarr-developers/zarr-specs) in `_zarr-specs/`
(ignored by git) and published under the status folder their `Status:` header
names, e.g. `/accepted/ZEP0002`. A ZEP number must not be used in both
repositories.

Building the website locally requires Node.js 20.11+:

```bash
npm ci
npm run specs:fetch   # check out zarr-specs into _zarr-specs/ (again to update)
npm run docs:dev      # dev server at http://localhost:5173/zeps/
npm run docs:build    # production build into .vitepress/dist/
npm run docs:preview  # preview the production build
```

`.github/workflows/website.yml` builds the site on every pull request and
deploys it to GitHub Pages on every push to `main`, when a specification ZEP
changes on `main` of zarr-specs, and daily.

The top nav, head tags, social links and brand colors come from
[@zarr-developers/vitepress-theme](https://github.com/zarr-developers/vitepress-theme),
which zarr.dev and extensions.zarr.dev use too. Change them there, not here.
