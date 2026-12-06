// About: sidebar with the blog logo and a short description.
// Parent: App. Children: none.
// Props: image (defaults to a placeholder if none is passed), about (description text).
function About({ image = "https://via.placeholder.com/215", about }) {
  return (
    <aside>
      <img src={image} alt="blog logo" />
      <p>{about}</p>
    </aside>
  );
}

export default About;