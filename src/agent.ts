import { createAgent } from '@ui-sdk/react/agent'

// Development only, for reading and driving UI SDK parts from the console (.claude/agents/nova/references/ui-sdk-proof.md).
// The build drops the branch, and with it the bridge.
if (import.meta.env.DEV) Object.assign(window, { __uiAgent: createAgent() })
