// backend/services/gitService.js
import { exec } from "child_process";
import path from "path";
import fs from "fs";

const WORKSPACE = path.resolve(process.cwd(), "..", "mcp_workspace");

/* ───────────────────────── helpers ───────────────────────── */

function resolveRepoDir(repoDir) {
  const resolved = path.resolve(WORKSPACE, repoDir);

  if (!resolved.startsWith(WORKSPACE)) {
    throw new Error("Invalid repository path");
  }

  if (!fs.existsSync(resolved)) {
    throw new Error("Repository directory does not exist");
  }

  if (!fs.existsSync(path.join(resolved, ".git"))) {
    throw new Error("Not a git repository");
  }

  return resolved;
}

/* ───────────────────────── clone ───────────────────────── */

export function gitClone({ token, owner, repo, targetDir }) {
  return new Promise((resolve, reject) => {
    const safeDir = path.resolve(WORKSPACE, targetDir);

    if (!safeDir.startsWith(WORKSPACE)) {
      return reject("Target directory outside workspace");
    }

    if (fs.existsSync(safeDir)) {
      return reject("Target directory already exists");
    }

    const repoUrl = `https://${token}@github.com/${owner}/${repo}.git`;

    exec(
      `git clone "${repoUrl}" "${safeDir}"`,
      { cwd: WORKSPACE },
      (err, stdout, stderr) => {
        if (err) return reject(stderr || err.message);
        resolve(stdout.trim());
      }
    );
  });
}

/* ───────────────────────── add ───────────────────────── */

export function gitAdd({ repoDir, paths = ["."] }) {
  return new Promise((resolve, reject) => {
    const repoPath = resolveRepoDir(repoDir);
    const files = Array.isArray(paths) ? paths.join(" ") : paths;

    exec(
      `git add ${files}`,
      { cwd: repoPath },
      (err, stdout, stderr) => {
        if (err) return reject(stderr || err.message);
        resolve(stdout.trim());
      }
    );
  });
}

/* ───────────────────────── commit ───────────────────────── */

export function gitCommit({ repoDir, message }) {
  return new Promise((resolve, reject) => {
    if (!message) {
      return reject("Commit message is required");
    }

    const repoPath = resolveRepoDir(repoDir);

    exec(
      `git commit -m "${message.replace(/"/g, '\\"')}"`,
      { cwd: repoPath },
      (err, stdout, stderr) => {
        if (err) return reject(stderr || err.message);
        resolve(stdout.trim());
      }
    );
  });
}

/* ───────────────────────── push ───────────────────────── */

export function gitPush({ token, repoDir, branch = "main" }) {
  return new Promise((resolve, reject) => {
    const repoPath = resolveRepoDir(repoDir);

    const env = {
      ...process.env,
      GIT_ASKPASS: "echo",
      GIT_USERNAME: "x",
      GIT_PASSWORD: token
    };

    exec(
      `git push origin ${branch}`,
      { cwd: repoPath, env },
      (err, stdout, stderr) => {
        if (err) return reject(stderr || err.message);
        resolve(stdout.trim());
      }
    );
  });
}
