# Provider configuration

`normalizeProvider({ endpoint })` returns `{ endpoint }` with surrounding whitespace removed. The endpoint must begin with the literal prefix `https://`. Invalid input must throw `Error('An HTTPS endpoint is required.')`.

This is an inert manual-acceptance fixture. Its initial implementation deliberately lacks the documented validation. Its two focused tests include that failing case. It has no server, Git automation, credentials or installation hook. Copy this directory only during the owner's manual setup; the integration checker does not execute it.
