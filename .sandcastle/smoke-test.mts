import * as sandcastle from "@ai-hero/sandcastle";
import { PI_MODEL, copyToWorktree, hooks, sandboxProvider } from "./config.mts";

const branch = `sandcastle/smoke-test/${Date.now()}`;

const sandbox = await sandcastle.createSandbox({
  branch,
  sandbox: sandboxProvider,
  hooks,
  copyToWorktree,
});

try {
  const result = await sandbox.run({
    name: "smoke-test",
    maxIterations: 1,
    agent: sandcastle.pi(PI_MODEL),
    prompt: [
      "Reply with exactly one line:",
      "OPENROUTER_OK",
      "",
      "Do not use tools.",
      "Do not add punctuation or extra words.",
    ].join("\n"),
    idleTimeoutSeconds: 120,
  });

  const output = result.stdout.trim();
  console.log("\n--- Smoke test output ---\n");
  console.log(output || "<empty>");
  console.log("\n--- End smoke test output ---\n");

  if (!output.includes("OPENROUTER_OK")) {
    throw new Error("Smoke test failed: expected OPENROUTER_OK in agent output");
  }

  console.log("Smoke test passed.");
} finally {
  await sandbox.close();
}
