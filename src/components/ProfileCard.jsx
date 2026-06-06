export default function ProfileCard({ user }) {
  return (
    <section className="profile">
      <div className="profile-image">
        <img src={user.avatar_url} alt={user.login} />

        <a
          href={user.html_url}
          target="_blank"
          rel="noreferrer"
          className="profile-button"
        >
          View Profile
        </a>
      </div>

      <div className="profile-info">
        <h2>{user.name || user.login}</h2>

        {user.bio && <p>{user.bio}</p>}

        <div className="badges">
          <span className="badge badge-primary">
            Public Repos: {user.public_repos}
          </span>

          <span className="badge badge-success">
            Public Gists: {user.public_gists}
          </span>

          <span className="badge badge-danger">
            Followers: {user.followers}
          </span>

          <span className="badge badge-dark">Following: {user.following}</span>
        </div>

        <div className="user-details">
          <div className="detail-card">
            <span>Company</span>
            <strong>{user.company || "Not Available"}</strong>
          </div>

          <div className="detail-card">
            <span>Website / Blog</span>

            {user.blog ? (
              <a
                href={
                  user.blog.startsWith("http")
                    ? user.blog
                    : `https://${user.blog}`
                }
                target="_blank"
                rel="noreferrer"
              >
                {user.blog}
              </a>
            ) : (
              <strong>Not Available</strong>
            )}
          </div>

          <div className="detail-card">
            <span>Location</span>
            <strong>{user.location || "Not Available"}</strong>
          </div>

          <div className="detail-card">
            <span>Member Since</span>
            <strong>{new Date(user.created_at).toLocaleDateString()}</strong>
          </div>
        </div>
      </div>
    </section>
  );
}
