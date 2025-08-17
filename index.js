const API_URL = "https://api.github.com/users/";

document.getElementById("user-form").addEventListener("submit", async (e) => {
  e.preventDefault();
  const username = document.getElementById("username").value.trim();
  if (!username) return;

  const profileSection = document.getElementById("profile");
  profileSection.innerHTML = "<p>Loading...</p>";

  try {
    // Fetch profile
    const userResponse = await fetch(API_URL + username);
    if (!userResponse.ok) {
      profileSection.innerHTML = `<p style="color:red;">User not found</p>`;
      return;
    }
    const userData = await userResponse.json();

    // Fetch repos
    const repoResponse = await fetch(API_URL + username + "/repos?sort=created&per_page=5");
    const repos = await repoResponse.json();

    // Render profile
    profileSection.innerHTML = `
      <div class="profile-avatar">
        <img src="${userData.avatar_url}" alt="${userData.login}">
      </div>
      <div class="profile-info">
        <h2>${userData.name || userData.login}</h2>
        <div class="profile-stats">
          <span>Followers: ${userData.followers}</span>
          <span>Repos: ${userData.public_repos}</span>
        </div>
        <div class="repos">
          <h3>Latest Repositories</h3>
          <ul>
            ${repos.map(repo => `<li><a href="${repo.html_url}" target="_blank">${repo.name}</a></li>`).join("")}
          </ul>
        </div>
      </div>
    `;
  } catch (error) {
    profileSection.innerHTML = `<p style="color:red;">Error fetching data</p>`;
  }
});
