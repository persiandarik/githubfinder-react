import { useEffect, useState } from "react";
import Search from "./components/Search";
import ProfileCard from "./components/ProfileCard";
import RepoList from "./components/RepoList";
import useDebounce from "./hooks/useDebounce";
import { getGithubUser } from "./api/githubApi";
import "./App.css";

export default function App() {
  const [search, setSearch] = useState("");

  const [user, setUser] = useState(null);

  const [repos, setRepos] = useState([]);

  const [error, setError] = useState("");

  const [loading, setLoading] = useState(false);

  const debouncedSearch = useDebounce(search);

  useEffect(() => {
    if (!debouncedSearch.trim()) {
      setUser(null);
      setRepos([]);
      setError("");
      return;
    }

    const fetchUser = async () => {
      try {
        setLoading(true);

        const data = await getGithubUser(debouncedSearch);

        setUser(data.user);
        setRepos(data.repos);

        setError("");
      } catch {
        setUser(null);
        setRepos([]);
        setError("User not found");
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, [debouncedSearch]);

  return (
    <div className="container">
      <Search value={search} onChange={setSearch} />

      {loading && <p>Loading...</p>}

      {error && <div className="error">{error}</div>}

      {user && (
        <>
          <ProfileCard user={user} />
          <RepoList repos={repos} />
        </>
      )}
    </div>
  );
}
