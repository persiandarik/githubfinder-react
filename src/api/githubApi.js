const BASE_URL = "https://api.github.com";

export async function getGithubUser(username) {
  const [userRes, reposRes] = await Promise.all([
    fetch(
      `${BASE_URL}/users/${username}?client_id=d9308aacf8b204d361fd&client_secret=84969aeef73956f4ec9e8716d1840532802bb81b`,
    ),
    fetch(
      `${BASE_URL}/users/${username}/repos?per_page=5&sort=created&client_id=d9308aacf8b204d361fd&client_secret=84969aeef73956f4ec9e8716d1840532802bb81b`,
    ),
  ]);

  if (!userRes.ok) {
    throw new Error("User not found");
  }

  const user = await userRes.json();
  const repos = await reposRes.json();

  return { user, repos };
}
