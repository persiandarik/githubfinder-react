export default function RepoList({
  repos,
}) {
  return (
    <div>
      <h3>Latest Repositories</h3>

      {repos.map((repo) => (
        <div
          key={repo.id}
          className="repo"
        >
          <a
            href={repo.html_url}
            target="_blank"
            rel="noreferrer"
          >
            {repo.name}
          </a>

          <span>
            ⭐ {repo.stargazers_count}
          </span>
        </div>
      ))}
    </div>
  );
}