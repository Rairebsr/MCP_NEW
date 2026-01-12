// backend/capabilities/githubCapabilities.js

export const githubCapabilities = {
  list_repos: {
    description: "List all repositories for the authenticated user",
    parameters: []
  },

  create_repo: {
    description: "Create a new GitHub repository",
    parameters: ["name", "private", "initialize_with_readme"]
  },

  rename_repo: {
  description: "Rename an existing repository",
  parameters: ["old_name", "new_name"]
},

  delete_repo: {
    description: "Delete a repository",
    parameters: ["name"]
  },

  get_repo_details: {
    description: "Get details of a specific repository",
    parameters: ["name"]
  },

  list_repos_by_language: {
    description: "List repositories filtered by language",
    parameters: ["language"]
  },

  latest_repo: {
    description: "Get the most recently updated repository",
    parameters: []
  },
  git_clone: {
  description: "Clone a GitHub repository into the MCP workspace",
  parameters: ["repo", "target_dir"]
  },
  git_status: {
  description: "Get git status of a repository",
  parameters: ["repo_dir"]
  },
  git_add: {
  description: "Stage files for commit",
  parameters: ["repo_dir", "paths"] // paths: ["."], ["file.js"]
  },
  git_commit: {
  description: "Create a git commit",
  parameters: ["repo_dir", "message"]
  },
  git_push: {
  description: "Push commits to remote repository",
  parameters: ["repo_dir", "branch"]
  },
  git_pull: {
  description: "Pull latest changes from remote",
  parameters: ["repo_dir", "branch"]
 }

};
