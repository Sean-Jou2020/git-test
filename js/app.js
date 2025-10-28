// Main application logic
(function () {
  "use strict";

  let posts = [];
  let filteredPosts = [];
  let allCategories = [];
  let allTags = [];

  // Initialize app
  async function init() {
    try {
      await loadPosts();
      renderCategoryFilter();
      renderTagFilter();
      renderPosts(filteredPosts);
      updatePostsCount(filteredPosts.length, posts.length);
      setupWriteButton();
    } catch (error) {
      console.error("Failed to load posts:", error);
      document.getElementById("postsContainer").innerHTML =
        '<div class="no-results">게시글을 불러올 수 없습니다.</div>';
    }
  }

  // Load posts from JSON
  async function loadPosts() {
    const response = await fetch("posts.json");
    if (!response.ok) {
      throw new Error("Failed to load posts.json");
    }
    posts = await response.json();

    // Extract unique categories and tags
    posts.forEach((post) => {
      if (post.category && !allCategories.includes(post.category)) {
        allCategories.push(post.category);
      }
      if (post.tags && Array.isArray(post.tags)) {
        post.tags.forEach((tag) => {
          if (!allTags.includes(tag)) {
            allTags.push(tag);
          }
        });
      }
    });

    allCategories.sort();
    allTags.sort();

    // Sort posts by date (newest first)
    posts.sort((a, b) => new Date(b.date) - new Date(a.date));
    filteredPosts = [...posts];
  }

  // Setup "Write" button to open GitHub new file page with template
  function setupWriteButton() {
    const btn = document.getElementById("writeButton");
    if (!btn) return;

    // GitHub new file link with prefilled path and content
    // Uses GitHub UI to create new file under pages/ with default front matter
    const repo = "Sean-Jou2020/git-test";
    const branch = "main";
    const defaultFileName = `new-post-${new Date()
      .toISOString()
      .slice(0, 10)}.md`;
    const path = `pages/${defaultFileName}`;

    const today = new Date().toISOString().slice(0, 10);
    const template =
      `---%0A` +
      `title: "새 게시글 제목"%0A` +
      `date: ${today}%0A` +
      `tags: ["tag1", "tag2"]%0A` +
      `category: "General"%0A` +
      `description: "설명을 입력하세요"%0A` +
      `---%0A%0A` +
      `# 제목%0A%0A내용을 작성하세요.%0A`;

    const url = `https://github.com/${repo}/new/${branch}?filename=${encodeURIComponent(
      path
    )}&value=${template}`;
    btn.setAttribute("href", url);
  }

  // Render category filter buttons
  function renderCategoryFilter() {
    const container = document.getElementById("categoryFilter");

    allCategories.forEach((category) => {
      const btn = document.createElement("button");
      btn.className = "filter-btn";
      btn.textContent = category;
      btn.setAttribute("data-category", category);
      btn.addEventListener("click", () => filterByCategory(category));
      container.appendChild(btn);
    });
  }

  // Render tag filter buttons
  function renderTagFilter() {
    const container = document.getElementById("tagFilter");

    allTags.forEach((tag) => {
      const btn = document.createElement("button");
      btn.className = "filter-btn";
      btn.textContent = `#${tag}`;
      btn.setAttribute("data-tag", tag);
      btn.addEventListener("click", () => filterByTag(tag));
      container.appendChild(btn);
    });
  }

  // Filter by category
  function filterByCategory(category) {
    // Toggle active state
    const buttons = document.querySelectorAll("[data-category]");
    buttons.forEach((btn) => btn.classList.remove("active"));

    const clickedBtn = document.querySelector(
      `[data-category="${category}"], [data-category="all"]`
    );
    if (clickedBtn) {
      clickedBtn.classList.add("active");
    }

    // Reset tag filter
    const tagButtons = document.querySelectorAll("[data-tag]");
    tagButtons.forEach((btn) => btn.classList.remove("active"));
    document.querySelector('[data-tag="all"]').classList.add("active");

    const currentTag = document
      .querySelector("[data-tag].active")
      ?.getAttribute("data-tag");

    if (category === "all") {
      if (currentTag === "all") {
        filteredPosts = [...posts];
      } else {
        filteredPosts = posts.filter(
          (post) => post.tags && post.tags.includes(currentTag)
        );
      }
    } else {
      if (currentTag === "all") {
        filteredPosts = posts.filter((post) => post.category === category);
      } else {
        filteredPosts = posts.filter(
          (post) =>
            post.category === category &&
            post.tags &&
            post.tags.includes(currentTag)
        );
      }
    }

    renderPosts(filteredPosts);
    updatePostsCount(filteredPosts.length, posts.length);
  }

  // Filter by tag
  function filterByTag(tag) {
    // Toggle active state
    const buttons = document.querySelectorAll("[data-tag]");
    buttons.forEach((btn) => btn.classList.remove("active"));

    const clickedBtn = document.querySelector(
      `[data-tag="${tag}"], [data-tag="all"]`
    );
    if (clickedBtn) {
      clickedBtn.classList.add("active");
    }

    // Reset category filter
    const categoryButtons = document.querySelectorAll("[data-category]");
    categoryButtons.forEach((btn) => btn.classList.remove("active"));
    document.querySelector('[data-category="all"]').classList.add("active");

    const currentCategory = document
      .querySelector("[data-category].active")
      ?.getAttribute("data-category");

    if (tag === "all") {
      if (currentCategory === "all") {
        filteredPosts = [...posts];
      } else {
        filteredPosts = posts.filter(
          (post) => post.category === currentCategory
        );
      }
    } else {
      if (currentCategory === "all") {
        filteredPosts = posts.filter(
          (post) => post.tags && post.tags.includes(tag)
        );
      } else {
        filteredPosts = posts.filter(
          (post) =>
            post.category === currentCategory &&
            post.tags &&
            post.tags.includes(tag)
        );
      }
    }

    renderPosts(filteredPosts);
    updatePostsCount(filteredPosts.length, posts.length);
  }

  // Render post cards
  function renderPosts(postsToRender) {
    const container = document.getElementById("postsContainer");

    if (postsToRender.length === 0) {
      container.innerHTML = '<div class="no-results">게시글이 없습니다.</div>';
      return;
    }

    container.innerHTML = postsToRender
      .map(
        (post) => `
      <a href="post.html?id=${post.filename}" class="post-card">
        <h3 class="post-card-title">${post.title}</h3>
        <div class="post-card-meta">
          <span class="post-date">${formatDate(post.date)}</span>
          ${
            post.category
              ? `<span class="post-category-badge">${post.category}</span>`
              : ""
          }
        </div>
        <p class="post-card-description">${post.description || ""}</p>
        ${
          post.tags && post.tags.length > 0
            ? `
          <div class="post-card-tags">
            ${post.tags
              .map((tag) => `<span class="post-tag">#${tag}</span>`)
              .join("")}
          </div>
        `
            : ""
        }
      </a>
    `
      )
      .join("");
  }

  // Update posts count
  function updatePostsCount(filtered, total) {
    const countElement = document.getElementById("postsCount");
    if (countElement) {
      countElement.textContent =
        filtered === total
          ? `전체 게시글 (${total})`
          : `게시글 검색 결과 (${filtered}/${total})`;
    }
  }

  // Format date
  function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString("ko-KR", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  }

  // Initialize on DOM ready
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
