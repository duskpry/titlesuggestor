const form = document.getElementById('title-form');
const contentInput = document.getElementById('content');
const suggestionsList = document.getElementById('suggestions');
const resultSection = document.getElementById('result');
const errorNode = document.getElementById('error');
const submitBtn = document.getElementById('submit-btn');

function resetUI() {
  suggestionsList.innerHTML = '';
  resultSection.classList.add('hidden');
  errorNode.classList.add('hidden');
  errorNode.textContent = '';
}

function showError(message) {
  errorNode.textContent = message;
  errorNode.classList.remove('hidden');
}

function renderSuggestions(items) {
  suggestionsList.innerHTML = '';

  items.forEach((item) => {
    const li = document.createElement('li');

    const title = document.createElement('span');
    title.textContent = item.title;

    const score = document.createElement('span');
    score.className = 'score';
    score.textContent = `(score: ${item.score})`;

    li.appendChild(title);
    li.appendChild(score);
    suggestionsList.appendChild(li);
  });

  resultSection.classList.remove('hidden');
}

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  resetUI();

  const content = contentInput.value.trim();
  if (content.length < 80) {
    showError('Please paste at least 80 characters of content.');
    return;
  }

  submitBtn.disabled = true;
  submitBtn.textContent = 'Generating...';

  try {
    const response = await fetch('/api/suggest-titles', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ content })
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || 'Failed to generate titles.');
    }

    renderSuggestions(data.suggestions || []);
  } catch (error) {
    showError(error.message || 'Something went wrong.');
  } finally {
    submitBtn.disabled = false;
    submitBtn.textContent = 'Suggest Titles';
  }
});
