import { DynamicTool } from "@langchain/core/tools";
import fetch from "node-fetch";

export function gitTools(getToken) {
  return [
    new DynamicTool({
      name: "list_repos",
      description: "List all GitHub repositories of the logged-in user",
      func: async () => {
        const res = await fetch("http://localhost:4001/listRepos", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ token: getToken() }),
        });
        return JSON.stringify(await res.json());
      },
    }),

    new DynamicTool({
      name: "create_repo",
      description: "Create a new GitHub repository. Input: repository name",
      func: async (repoName) => {
        const res = await fetch("http://localhost:4001/createRepo", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            token: getToken(),
            name: repoName,
          }),
        });
        return JSON.stringify(await res.json());
      },
    }),
  ];
}
