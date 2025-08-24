document.getElementById('search').addEventListener('input', function() {
  const query = this.value.toLowerCase();
  const posts = document.querySelectorAll('#posts-list li');
  posts.forEach(post => {
    post.style.display = post.textContent.toLowerCase().includes(query) ? '' : 'none';
  });
});
