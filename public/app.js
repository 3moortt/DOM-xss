const books = ['Clean Code', 'The Web Application Hacker\'s Handbook', 'Eloquent JavaScript', 'The Tangled Web'];

const query = new URLSearchParams(location.search).get('q');

if (query) {
  document.getElementById('message').innerHTML = 'Results for: ' + query;
}

const matches = books.filter((b) => b.toLowerCase().includes((query || '').toLowerCase()));
for (const book of matches) {
  const li = document.createElement('li');
  li.textContent = book;
  document.getElementById('results').append(li);
}
