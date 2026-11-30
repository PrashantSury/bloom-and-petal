# Sprint 2 exit criteria
- No business data in localStorage except the cart (ids + kg)
- No plaintext passwords anywhere (grep for "bloom123" in client code returns nothing)
- Orders created server-side with server-computed totals; stock decremented transactionally
- E2E suite green in CI against Postgres service container
