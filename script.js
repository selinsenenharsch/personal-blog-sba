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
  // 1. Clear old DOM elements before re-rendering
  postsContainer.innerHTML = "";

  // 2. Loop through every post in the posts array
  posts.forEach((post) => {
    // 3. Create the wrapper card and add a class
    const article = document.createElement("article");
    article.classList.add("post-card");

    // 4. Set inner structure using a template literal + data-id attributes
    article.innerHTML = `
      <h3>${post.title}</h3>
      <small>${post.timestamp}</small>
      <p>${post.content}</p>
      <button type="button" class="edit-btn" data-id="${post.id}">Edit</button>
      <button type="button" class="delete-btn" data-id="${post.id}">Delete</button>
    `;

    // 5. Append the card into the container
    postsContainer.appendChild(article);
  });
}