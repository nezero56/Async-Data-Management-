export function fetchPosts() {
  return fetch("https://jsonplaceholder.typicode.com/posts")
    .then((response) => response.json())
    .catch((err) => {
      console.error(err);
      return [];
    });
}
