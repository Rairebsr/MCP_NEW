import { DynamicTool } from "@langchain/core/tools";
import fetch from "node-fetch";

export function dockerTools() {
  return [
    new DynamicTool({
      name: "docker_run",
      description: "Run a docker container. Input: image name",
      func: async (image) => {
        const res = await fetch("http://localhost:4002/docker/exec", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            command: "dockerRun",
            image,
          }),
        });
        return JSON.stringify(await res.json());
      },
    }),
  ];
}
