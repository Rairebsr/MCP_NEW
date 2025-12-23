export async function askPuter(prompt, history = [], mode = "router") {
  if (!Array.isArray(history)) history = [];

  const GITHUB_ACTIONS_TEXT = `
You are an AI Orchestrator for a GitHub MCP server.

You can request ONLY the following actions:

- list_repos
- create_repo
- rename_repo
- delete_repo
- repo_exists
- get_repo_details
- list_repos_by_language
- latest_repo

Rules:
- Respond ONLY in JSON
- Use this format:

{
  "action": "<action_name>",
  "parameters": { ... }
}

If required information is missing, ask the user for it instead of guessing.
STRICT RESPONSE RULE:
If a tool is needed, respond ONLY with a JSON object.
No text. No markdown.
`;


  const routerSystem = GITHUB_ACTIONS_TEXT;

  const responderSystem = `
You are a helpful AI assistant.
Respond in natural language.
Do NOT return JSON.
Be clear, concise, and conversational.
`;

  const systemInstructions =
    mode === "router" ? routerSystem : responderSystem;

  const historyText = history
    .map(m => `${m.role.toUpperCase()}: ${m.content}`)
    .join("\n");

  const finalPrompt = `
${systemInstructions}

Conversation so far:
${historyText}

USER:
${prompt}
`;

  const res = await window.puter.ai.chat(finalPrompt);
  return res?.message?.content ?? "";
}
