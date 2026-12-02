# Personal Blog Application

A browser based blog application built with semantic HTML, CSS, and vanilla JavaScript. Users can publish new posts, edit existing entries, delete posts, validate form inputs, and persist all posts across page reloads using `localStorage`.

## How to Run the Application

No build step, package installation, or local server is required:

1. Clone or download the repository (`index.html`, `styles.css`, `script.js`, and `README.md`).
2. Open `index.html` directly in any modern web browser.

## Development Process, Challenges & Solutions

* **State & Persistence:** Built `savePosts()` and `loadPosts()` using `JSON.stringify()` and `JSON.parse()` under the `"blogPosts"` key so posts remain saved after refreshing the page. Handled empty `localStorage` safely on initial visit before calling `renderPosts()`.
* **Dynamic Rendering & Event Delegation:** Combined `document.createElement("article")` and `appendChild()` with template literals in `renderPosts()`, storing `data-id` on each Edit and Delete button. Attaching a single click listener to `#posts-container` avoided re binding events on every render.
* **Create vs. Edit Mode:** Used `editingPostId` so `#post-form` could handle both creating and updating posts cleanly, resetting the state and button label (`"Publish Post"`) after saving changes.
* **Form Validation:** Added `validateForm()` with `.trim()` checks to prevent whitespace-only submissions and display clear inline error messages for empty title or content fields.

## Known Issues & Future Enhancements

* **HTML Escaping:** Post titles and content are currently injected via template literals into `innerHTML`; escaping special characters would make rendering safer against raw HTML tags.
* **Future Features:** Adding search/filtering, post categories, confirmation prompts before deleting a post, or a button to cancel an active edit are good next steps.