const APIURL = 'https://api.github.com/users/';
const main = document.getElementById('main');
const form = document.getElementById('form');
const search = document.getElementById('search');

// Fetch GitHub user data
async function getUser(username) {
    try {
        const { data } = await axios(APIURL + username);
        createUserCard(data);
        getRepos(username);
    } catch (err) {
        if (err.response && err.response.status === 404) {
            createErrorCard('No profile with this username');
        } else {
            createErrorCard('Something went wrong. Try again later');
        }
    }
}

// Fetch user repositories
async function getRepos(username) {
    try {
        const { data } = await axios(APIURL + username + '/repos?sort=created');
        addReposToCard(data);
    } catch (err) {
        createErrorCard('Problem fetching repos');
    }
}

// Create user card
function createUserCard(user) {
    const userID = user.name || user.login;
    const userBio = user.bio ? `<p>${user.bio}</p>` : '';

    const cardHTML = `
    <div class="card">
        <div>
            <img src="${user.avatar_url}" alt="${user.login}" class="avatar"/>
        </div>
        <div class="user-info">
            <h2>${userID}</h2>
            ${userBio}
            <ul>
                <li><strong>Followers:</strong> ${user.followers}</li>
                <li><strong>Following:</strong> ${user.following}</li>
                <li><strong>Repos:</strong> ${user.public_repos}</li>
            </ul>
            <div id="repos"></div>
        </div>
    </div>
    `;
    main.innerHTML = cardHTML;
}

// Add repositories to the user card
function addReposToCard(repos) {
    const reposEl = document.getElementById('repos');

    if (repos.length === 0) {
        reposEl.innerHTML = '<p>No repositories found</p>';
        return;
    }

    repos.slice(0, 5).forEach(repo => {
        const repoEl = document.createElement('a');
        repoEl.classList.add('repo');
        repoEl.href = repo.html_url;
        repoEl.target = '_blank';
        repoEl.innerText = repo.name;

        reposEl.appendChild(repoEl);
    });
}

// Error card creation
function createErrorCard(message) {
    const cardHTML = `
    <div class="card">
        <h1>${message}</h1>
    </div>
    `;
    main.innerHTML = cardHTML;
}

// Form submit event
form.addEventListener('submit', (e) => {
    e.preventDefault();

    const user = search.value.trim();

    if (user) {
        getUser(user);
        search.value = '';
    }
});
