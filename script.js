let posts = []; 
let editingPostId = null; // Tracks if we are creating (null) or editing (an ID)

const postForm = document.querySelector("#post-form");
const titleInput = document.querySelector("#post-title");
const contentInput = document.querySelector("#post-content");
const titleError = document.querySelector("#title-error");
const contentError = document.querySelector("#content-error");
const submitBtn = document.querySelector("#submit-btn");
const postsContainer = document.querySelector("#posts-container");

function savePosts() {
  localStorage.setItem("blogPosts", JSON.stringify(posts));
}

function loadPosts() {
  const savedData = localStorage.getItem("blogPosts");
  if (savedData) {
    posts = JSON.parse(savedData);
  }
}

function renderPosts() {
  postsContainer.innerHTML = "";

  posts.forEach((post) => {
    const article = document.createElement("article");
    article.classList.add("post-card");

    article.innerHTML = `
      <h3>${post.title}</h3>
      <small>${post.timestamp}</small>
      <p>${post.content}</p>
      <button type="button" class="edit-btn" data-id="${post.id}">Edit</button>
      <button type="button" class="delete-btn" data-id="${post.id}">Delete</button>
    `;

    postsContainer.appendChild(article);
  });
}

function validateForm() {
  let isValid = true;

  titleError.textContent = "";
  contentError.textContent = "";

  if (titleInput.value.trim() === "") {
    titleError.textContent = "Please enter a post title.";
    isValid = false;
  }

  if (contentInput.value.trim() === "") {
    contentError.textContent = "Please enter post content.";
    isValid = false;
  }

  return isValid;
}

postForm.addEventListener("submit", (event) => {
  event.preventDefault();

  if (!validateForm()) return;

  const trimmedTitle = titleInput.value.trim();
  const trimmedContent = contentInput.value.trim();

  if (editingPostId === null) {
    const newPost = {
      id: Date.now().toString(),
      title: trimmedTitle,
      content: trimmedContent,
      timestamp: new Date().toLocaleString(),
    };

    posts.unshift(newPost); 
  } else {
    const postToUpdate = posts.find((post) => post.id === editingPostId);

    if (postToUpdate) {
      postToUpdate.title = trimmedTitle;
      postToUpdate.content = trimmedContent;
    }

    editingPostId = null;
    submitBtn.textContent = "Publish Post";
  }

  savePosts();
  renderPosts();
  postForm.reset();
});

postsContainer.addEventListener("click", (event) => {
  const postId = event.target.dataset.id;
  if (!postId) return;

  if (event.target.classList.contains("delete-btn")) {
    posts = posts.filter((post) => post.id !== postId);
    savePosts();
    renderPosts();
    return;
  }

  if (event.target.classList.contains("edit-btn")) {
    const postToEdit = posts.find((post) => post.id === postId);
    if (!postToEdit) return;

    titleInput.value = postToEdit.title;
    contentInput.value = postToEdit.content;
    editingPostId = postId;
    submitBtn.textContent = "Update Post";
    titleInput.focus();
  }
});

loadPosts();
renderPosts();