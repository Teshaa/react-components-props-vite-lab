// Article: shows one blog post (title, date, preview, minutes to read).
// Parent: ArticleList. Children: none.
// Props: title, date (defaults to January 1, 1970), preview, minutes.
function Article({ title, date = "January 1, 2026", preview, minutes }) {
  let icons = "";

  if (minutes < 30) {
    icons = "☕️".repeat(Math.ceil(minutes / 5));
  } else {
    icons = "🍱".repeat(Math.ceil(minutes / 10));
  }

  return (
    <article>
      <h3>{title}</h3>
      <small>{date} · {icons} {minutes} min read</small>
      <p>{preview}</p>
    </article>
  );
}

export default Article;