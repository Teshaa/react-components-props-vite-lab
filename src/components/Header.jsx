// Header: shows the blog name at the top of the page.
// Parent: App. Children: none.
// Props: name (the blog title, shown in the <h1>).
function Header({ name }) {
  return (
    <header>
      <h1>{name}</h1>
    </header>
  );
}

export default Header;