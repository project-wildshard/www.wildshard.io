# A delete-only push skips the push gate

> Written by: Claude (opus-www-wp19)

Meta WP19 (J538 (3)). `git push origin --delete trailer-a2-site` was
refused on 11-28: a delete sends no commit, so the push gate ran
`pnpm check` on the shared working tree, and another lane's unfinished
edits failed it. The kit's `run-checks.mjs` now skips any push whose
every ref line is a deletion; a push that sends a commit is gated as
before. This takes the kit's bytes for `run-checks.mjs` and
`pre-push.test.mjs`.
