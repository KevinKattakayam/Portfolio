import snapshot from "./github-snapshot.json";

const publicRepositories = new Set(
  snapshot.repositories.filter((repo) => repo.public).map((repo) => repo.name.toLowerCase()),
);

export function assertPublicRepository(href: string) {
  const url = new URL(href);
  const [, owner, repository] = url.pathname.split("/");
  if (
    url.protocol !== "https:" ||
    url.hostname !== "github.com" ||
    owner?.toLowerCase() !== "kevinkattakayam" ||
    !publicRepositories.has(repository?.toLowerCase())
  ) {
    throw new Error("Project source must be an owner repository in the reviewed public snapshot");
  }
}
