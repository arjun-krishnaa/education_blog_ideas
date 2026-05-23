# EduLearn — Education Blog

A clean, fast educational blog hosted on **GitHub Pages**.
Single `index.html` file — no build tools, no frameworks, no server needed.

## 📁 Project Structure

```
edu-blog/
├── index.html          ← EVERYTHING is here (edit this file)
└── assets/
    └── docs/           ← Drop PDF, DOCX, ZIP files here
        └── README.txt
```

---

## 🚀 Deploy to GitHub Pages

```bash
# 1. Create a repo on GitHub (e.g. "edu-blog" or "username.github.io")
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
git push -u origin main

# 2. Enable GitHub Pages:
#    GitHub → Repo → Settings → Pages → Source: main branch / root
#    Your site: https://YOUR_USERNAME.github.io/YOUR_REPO/
```

---

## ✏️ How to Add a New Blog Post

Open `index.html` and do **two things**:

### Step 1 — Add a Post Card (shows on homepage)

Find the comment `<!-- ★ ADD NEW POSTS ABOVE THIS LINE -->` and paste a new `<article>` block above it:

```html
<article class="post-card" data-category="math" data-id="my-new-post">
  <div class="post-card-inner">
    <div class="post-meta">
      <span class="post-date">23 May 2025</span>
      <span class="tag math">Maths</span>
    </div>
    <h2><a href="#" onclick="openArticle('my-new-post'); return false;">My Post Title</a></h2>
    <p class="post-excerpt">Short summary shown on the homepage card.</p>

    <!-- Optional: add download links -->
    <div class="downloads">
      <a class="download-link" href="assets/docs/my-file.pdf" download>
        <svg width="13" height="13" fill="none" viewBox="0 0 16 16">
          <path d="M8 2v8M4 7l4 4 4-4M3 13h10" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
        My File (PDF)
      </a>
    </div>
  </div>
</article>
```

**Categories:** `math` | `science` | `tech` | `history` | `english` | `general`

---

### Step 2 — Add the Full Article Content

Find the comment `<!-- ═══ HIDDEN ARTICLE CONTENT ═══ -->` and add:

```html
<div id="content-my-new-post" class="hidden">
  <div class="post-meta" style="margin-bottom:1.5rem;display:flex;gap:0.75rem;flex-wrap:wrap;">
    <span class="post-date">23 May 2025</span>
    <span class="tag math">Maths</span>
  </div>
  <h1>My Post Title</h1>
  <p>Your full article content here. Use HTML tags freely.</p>
  <h2>A Section Heading</h2>
  <p>More content...</p>

  <!-- Optional downloads section at bottom of article -->
  <div class="article-downloads">
    <h3>📥 Downloads for this article</h3>
    <div style="display:flex;gap:0.6rem;flex-wrap:wrap;">
      <a class="download-link" href="assets/docs/my-file.pdf" download>
        <svg width="13" height="13" fill="none" viewBox="0 0 16 16">
          <path d="M8 2v8M4 7l4 4 4-4M3 13h10" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
        My File (PDF)
      </a>
    </div>
  </div>
</div>
```

---

## 📥 How to Add Downloadable Files

1. Place the file in `assets/docs/` (PDF, DOCX, ZIP, PPTX, etc.)
2. Add a download link in the post card's `.downloads` section:
   ```html
   <a class="download-link" href="assets/docs/filename.pdf" download>
     ... icon ... Filename (PDF)
   </a>
   ```
3. Also add it to the **All Downloads** sidebar widget in the same pattern
4. Commit and push — GitHub Pages serves it automatically

---

## ✏️ Other Customisations

| What to change | Where in index.html |
|---|---|
| Blog name | `<title>`, `.logo`, `.footer-logo` |
| Hero headline/tagline | `<section class="hero">` |
| About text | `.about-text` paragraph in sidebar |
| Footer credit | `<footer>` at the bottom |
| Nav category links | `<nav>` in `<header>` |

---

## 🔄 Push Updates

```bash
git add .
git commit -m "Add new post: My Post Title"
git push
```
GitHub Pages auto-deploys within ~60 seconds.

---

## 📝 Supported HTML Tags in Articles

| Tag | Use |
|---|---|
| `<h2>`, `<h3>` | Section headings |
| `<p>` | Paragraphs |
| `<ul>`, `<ol>`, `<li>` | Lists |
| `<code>` | Inline code |
| `<pre>` | Code blocks |
| `<blockquote>` | Pull quotes |
| `<strong>`, `<em>` | Bold / italic |
| `<a href="...">` | Links |
