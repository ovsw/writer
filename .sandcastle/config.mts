import { podman } from "@ai-hero/sandcastle/sandboxes/podman";

// Hooks run inside the sandbox before the agent starts each iteration.
// npm install ensures the sandbox always has fresh dependencies.
export const hooks = {
  sandbox: {
    onSandboxReady: [
      {
        command:
          "mkdir -p /home/agent/.pi/agent && cat > /home/agent/.pi/agent/auth.json <<'EOF'\n{\n  \"openrouter\": { \"type\": \"api_key\", \"key\": \"OPENROUTER_API_KEY\" }\n}\nEOF\nchmod 600 /home/agent/.pi/agent/auth.json",
      },
      { command: "npm install" },
    ],
  },
};

// Route pi through OpenRouter instead of Anthropic directly.
// Using an explicit provider/model reference makes pi resolve auth from the
// `openrouter` entry in ~/.pi/agent/auth.json inside the sandbox.
export const PI_MODEL = "openrouter/anthropic/claude-opus-4-6";

// Copy node_modules from the host into the worktree before each sandbox
// starts. Avoids a full npm install from scratch; the hook above handles
// platform-specific binaries and any packages added since the last copy.
export const copyToWorktree = ["node_modules"];

export const sandboxProvider = podman();
