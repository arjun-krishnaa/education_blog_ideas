document.addEventListener('DOMContentLoaded', function () {
  const now = new Date();
  const footer = document.querySelector('.site-footer p');
  if (footer) {
    footer.textContent += ' | Updated: ' + now.toLocaleDateString();
  }
});
