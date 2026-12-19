import "@testing-library/jest-dom";
import { TextEncoder, TextDecoder } from "util";

global.TextEncoder = TextEncoder;
global.TextDecoder = TextDecoder;

// Database integration tests (testcontainers) run in a dedicated CI job with a
// 2-minute timeout. Reuse a single Postgres container across test files to stay
// within that budget instead of starting/stopping a container per file.
if (process.env.RUN_DB_INTEGRATION_TESTS === "true") {
  jest.setTimeout(120_000);
}