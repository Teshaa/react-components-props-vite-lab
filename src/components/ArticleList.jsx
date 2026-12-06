// ArticleList: holds all the articles inside <main>.
// Parent: App. Children: Article (one per post).
// Props: posts (array of post objects).
// map() turns each post into an Article; key={post.id} gives each one a unique key.
import Article from "./Article";

function ArticleList({ posts }) {
  return (
    <main>
      {posts.map((post) => (
        <Article
          key={post.id}
          title={post.title}
          date={post.date}
          preview={post.preview}
          minutes={post.minutes}
        />
      ))}
    </main>
  );
}

export default ArticleList;