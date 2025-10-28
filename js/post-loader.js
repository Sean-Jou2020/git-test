// Post loader and parser
(function () {
  "use strict";

  let postMetadata = {};

  // Initialize on DOM ready
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }

  async function init() {
    // Get post ID from URL
    const urlParams = new URLSearchParams(window.location.search);
    const postId = urlParams.get("id");

    if (!postId) {
      document.getElementById("postContent").innerHTML =
        '<div class="no-results">게시글 ID가 없습니다.</div>';
      return;
    }

    try {
      await loadPost(postId);
    } catch (error) {
      console.error("Failed to load post:", error);
      document.getElementById("postContent").innerHTML =
        '<div class="no-results">게시글을 불러올 수 없습니다.</div>';
    }
  }

  async function loadPost(postId) {
    const filename = postId.endsWith(".md") ? postId : `${postId}.md`;
    const response = await fetch(`pages/${filename}`);

    if (!response.ok) {
      throw new Error(`Failed to load ${filename}`);
    }

    const markdown = await response.text();
    const { frontMatter, content } = parseMarkdown(markdown);

    postMetadata = frontMatter;

    // Update page title
    document.getElementById("postTitle").textContent =
      postMetadata.title || "게시글";
    document.title = `${postMetadata.title} - Sean's Blog`;

    // Update header
    document.getElementById("postHeaderTitle").textContent =
      postMetadata.title || "";

    // Update metadata
    if (postMetadata.date) {
      document.getElementById("postDate").textContent = formatDate(
        postMetadata.date
      );
    }

    // Update tags
    if (postMetadata.tags && postMetadata.tags.length > 0) {
      const tagsContainer = document.getElementById("postTags");
      tagsContainer.innerHTML = postMetadata.tags
        .map((tag) => `<span class="post-tag-badge">#${tag}</span>`)
        .join("");
    }

    // Update category
    if (postMetadata.category) {
      const categoryContainer = document.getElementById("postCategory");
      categoryContainer.innerHTML = `<span class="post-category-badge">${postMetadata.category}</span>`;
    }

    // Render markdown content
    const html = marked.parse(content);
    document.getElementById("postContent").innerHTML = html;

    // Apply syntax highlighting
    if (typeof Prism !== "undefined") {
      Prism.highlightAll();
    }

    // Load Giscus comments
    loadGiscus();
  }

  function parseMarkdown(markdown) {
    const frontMatterRegex = /^---\s*\n([\s\S]*?)\n---\s*\n([\s\S]*)$/;
    const match = markdown.match(frontMatterRegex);

    if (!match) {
      return { frontMatter: {}, content: markdown };
    }

    const frontMatterText = match[1];
    const content = match[2];

    const frontMatter = {};

    // Parse YAML front matter
    const lines = frontMatterText.split("\n");
    for (const line of lines) {
      const colonIndex = line.indexOf(":");
      if (colonIndex === -1) continue;

      const key = line.substring(0, colonIndex).trim();
      let value = line.substring(colonIndex + 1).trim();

      // Remove quotes if present
      if (
        (value.startsWith('"') && value.endsWith('"')) ||
        (value.startsWith("'") && value.endsWith("'"))
      ) {
        value = value.slice(1, -1);
      }

      // Parse arrays
      if (value.startsWith("[") && value.endsWith("]")) {
        value = value
          .slice(1, -1)
          .split(",")
          .map((v) => v.trim().slice(1, -1));
      }

      frontMatter[key] = value;
    }

    return { frontMatter, content };
  }

  function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString("ko-KR", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  }

  function loadGiscus() {
    // Configure marked.js for code highlighting
    marked.setOptions({
      highlight: function (code, lang) {
        if (typeof Prism !== "undefined") {
          return Prism.highlight(
            code,
            Prism.languages[lang] || Prism.languages.plaintext,
            lang
          );
        }
        return code;
      },
    });

    // Giscus configuration
    const script = document.createElement("script");
    script.src = "https://giscus.app/client.js";
    script.setAttribute("data-repo", "Sean-Jou2020/git-test");
    script.setAttribute("data-repo-id", "PLACEHOLDER_REPO_ID"); // 실제 값으로 교체 필요
    script.setAttribute("data-category", "General");
    script.setAttribute("data-category-id", "PLACEHOLDER_CATEGORY_ID"); // 실제 값으로 교체 필요
    script.setAttribute("data-mapping", "pathname");
    script.setAttribute("data-strict", "1");
    script.setAttribute("data-reactions-enabled", "1");
    script.setAttribute("data-emit-metadata", "1");
    script.setAttribute("data-input-position", "bottom");
    script.setAttribute("data-theme", "preferred_color_scheme");
    script.setAttribute("data-lang", "ko");
    script.crossOrigin = "anonymous";
    script.async = true;

    const container = document.getElementById("giscusContainer");
    if (container) {
      container.appendChild(script);
    }
  }
})();
