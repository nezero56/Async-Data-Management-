async function saveToLocal(data) {
  try {
    localStorage.setItem("userPosts", JSON.stringify(data));
  } catch (err) {
    console.error(err);
  }
}

export default saveToLocal;
