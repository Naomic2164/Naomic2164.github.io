let players = [];
let currentPage = 1;
const rowsPerPage = 10;
let filteredPlayers = [];

fetch('players.json')
  .then(res => res.json())
  .then(data => {
    players = data.map((player, index) => ({
      rank: index + 1,
      avatar: player.avatar,
      firstName: player.name.split(' ')[0],
      lastName: player.name.split(' ')[1],
      score: player.score,
      level: player.level,
      joinDate: player.joinDate,
      country: player.country
    }));
    filteredPlayers = [...players];
    renderTable();
  });

function renderTable() {
  const tbody = document.querySelector('#leaderboard tbody');
  tbody.innerHTML = '';
  const start = (currentPage - 1) * rowsPerPage;
  const end = start + rowsPerPage;
  const pagePlayers = filteredPlayers.slice(start, end);

  pagePlayers.forEach(player => {
    const row = document.createElement('tr');
    row.innerHTML = `
      <td>${player.rank}</td>
      <td><img src="${player.avatar}" class="avatar" /></td>
      <td>${player.firstName}</td>
      <td>${player.lastName}</td>
      <td>${player.score}</td>
      <td>${player.level}</td>
      <td>${player.joinDate}</td>
      <td>${player.country}</td>
    `;
    tbody.appendChild(row);
  });

  document.getElementById('page-info').textContent = `Page ${currentPage} of ${Math.ceil(filteredPlayers.length / rowsPerPage)}`;
}

document.querySelectorAll('th[data-sort]').forEach(header => {
  header.addEventListener('click', () => {
    const key = header.getAttribute('data-sort');
    const ascending = header.classList.toggle('asc');
    filteredPlayers.sort((a, b) => {
      if (key === 'joinDate') {
        return ascending
          ? new Date(a[key]) - new Date(b[key])
          : new Date(b[key]) - new Date(a[key]);
      }
      return ascending
        ? a[key].toString().localeCompare(b[key].toString())
        : b[key].toString().localeCompare(a[key].toString());
    });
    currentPage = 1;
    renderTable();
  });
});

document.getElementById('next').addEventListener('click', () => {
  if (currentPage * rowsPerPage < filteredPlayers.length) {
    currentPage++;
    renderTable();
  }
});

document.getElementById('prev').addEventListener('click', () => {
  if (currentPage > 1) {
    currentPage--;
    renderTable();
  }
});

document.getElementById('search').addEventListener('input', (e) => {
  const term = e.target.value.toLowerCase();
  filteredPlayers = players.filter(p =>
    p.firstName.toLowerCase().includes(term) ||
    p.lastName.toLowerCase().includes(term) ||
    p.country.toLowerCase().includes(term)
  );
  currentPage = 1;
  renderTable();
});
