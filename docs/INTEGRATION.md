# ContextCon v3.1 integration plan
## Architecture
Genesis OS (separate repository) -> read-only ContextCon module -> deterministic procurement engine -> Meko context layer and YugabyteDB -> VALORCHAIN evidence verification.
The live Meko path must not silently fall back to simulated context. Keep the existing Genesis OS legal evidence route isolated.
## Acceptance gates
1. Verify actual MCP tool discovery, input schemas, authentication, response structures and dedicated shared datapack.
2. Retrieve indexed synthetic policy and verify approved policy identity. Record retrieval source and relevance.
3. Demonstrate a governed memory write and read from another agent; distinguish personal and collective memory.
4. Capture all 12 synthetic decision traces, including retrievals, memory updates, operations and bounded recovery.
5. Verify artifacts by reading bytes back and recomputing their digests. Validate persisted decisions against trusted signing keys.
6. Verify native Meko trace visibility and replay/resume rather than claiming a local retry is native replay.
7. Publish a redacted read-only export for Genesis OS, with explicit provenance and verification scope. No public endpoint for unauthenticated writes.
8. Record a timed two-minute judge walkthrough and a competition video under five minutes.
## References
- https://www.hackerearth.com/lp/challenges/contextcon#challenge-7
- https://docs.mekodata.ai/reference/mcp-server/
- https://docs.mekodata.ai/concepts/datapacks/
- https://docs.mekodata.ai/guides/observability/
No authenticated external test has been run as part of this initial repository commit.
