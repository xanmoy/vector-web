import "server-only";

type Repository = { stargazers_count: number; forks_count: number; open_issues_count: number; license: { spdx_id: string } | null; default_branch: string };
export type Release = { id: number; tag_name: string; published_at: string | null; html_url: string; prerelease: boolean; body: string | null; assets: { id: number; name: string; browser_download_url: string; size: number; digest: string | null }[] };

async function githubFetch<T>(path: string): Promise<T | null> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 6000);
  try {
    const response = await fetch(`https://api.github.com/repos/xanmoy/vector${path}`, {
      headers: {
        Accept: "application/vnd.github+json",
        "X-GitHub-Api-Version": "2022-11-28",
        ...(process.env.GITHUB_TOKEN ? { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` } : {}),
      },
      next: { revalidate: 3600 },
      signal: controller.signal,
    });
    if (!response.ok) return null;
    return (await response.json()) as T;
  } catch { return null; }
  finally { clearTimeout(timeout); }
}
export const getRepository = () => githubFetch<Repository>("");
export const getReleases = async () => (await githubFetch<Release[]>("/releases?per_page=30")) ?? null;
