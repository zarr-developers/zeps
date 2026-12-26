// Checks out zarr-developers/zarr-specs into _zarr-specs/ (or updates it), for
// the specification ZEPs in its zeps/ folder. See zeps.ts.
//
//   npm run specs:fetch                 # main
//   npm run specs:fetch -- my-branch    # another branch of zarr-specs
//
// ZARR_SPECS_URL overrides where it is cloned from, e.g. a local checkout.

import { execFileSync } from 'node:child_process'
import { existsSync } from 'node:fs'
import path from 'node:path'

const dir = path.resolve(import.meta.dirname, '..', '_zarr-specs')
const url = process.env.ZARR_SPECS_URL ?? 'https://github.com/zarr-developers/zarr-specs.git'
const ref = process.argv[2] ?? 'main'
const git = (...args) => execFileSync('git', args, { stdio: 'inherit' })

if (existsSync(dir)) {
  git('-C', dir, 'fetch', url, ref)
  git('-C', dir, 'checkout', '--detach', 'FETCH_HEAD')
} else {
  // Full history: the "last updated" date of each ZEP comes from it.
  git('clone', '--branch', ref, url, dir)
}
