# Session service fixture

Inert Priority 82 remote-verification acceptance fixture. It is not used by the landing page.

## Configuration

Defaults live in `config/defaults.json`:

```json
{
  "sessionTtl": 3600,
  "refreshWindow": 300
}
```

`sessionTtl` is the session lifetime in seconds. `refreshWindow` is how long before expiry a refresh is allowed.

## Tests

Run `npm test` in this folder, or `node test/session-service.test.js`.
