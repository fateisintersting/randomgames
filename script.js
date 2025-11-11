async function loadGames() {
const res = await fetch('games.json');
const data = await res.json();


const games = data.games;
const playBtn = document.getElementById('playBtn');
const popularList = document.getElementById('popularList');


playBtn.addEventListener('click', () => {
const randomGame = games[Math.floor(Math.random() * games.length)];
window.location.href = randomGame.link;
});


games.slice(0, 6).forEach(game => {
const box = document.createElement('div');
box.className = 'game-box';
box.innerText = game.name;
box.onclick = () => window.location.href = game.link;
popularList.appendChild(box);
});
}


loadGames();