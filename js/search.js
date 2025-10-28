// Search functionality
(function () {
  "use strict";

  const searchInput = document.getElementById("searchInput");

  if (!searchInput) return;

  searchInput.addEventListener("input", (e) => {
    const searchTerm = e.target.value.trim().toLowerCase();

    if (searchTerm === "") {
      // Reset to filtered posts
      const activeCategory =
        document
          .querySelector("[data-category].active")
          ?.getAttribute("data-category") || "all";
      const activeTag =
        document.querySelector("[data-tag].active")?.getAttribute("data-tag") ||
        "all";

      if (typeof window.filteredPosts !== "undefined") {
        window.searchFilteredPosts = [...window.filteredPosts];
        window.renderPosts(window.searchFilteredPosts);
        window.updatePostsCount(
          window.searchFilteredPosts.length,
          posts.length
        );
      }
      return;
    }

    // Get current filtered posts
    const currentFilteredPosts = window.filteredPosts || [];

    // Search within filtered posts
    const searchResults = currentFilteredPosts.filter((post) => {
      const titleMatch = post.title.toLowerCase().includes(searchTerm);
      const descMatch = post.description?.toLowerCase().includes(searchTerm);
      const tagMatch = post.tags?.some((tag) =>
        tag.toLowerCase().includes(searchTerm)
      );

      return titleMatch || descMatch || tagMatch;
    });

    window.searchFilteredPosts = searchResults;

    if (typeof window.renderPosts === "function") {
      window.renderPosts(searchResults);
      window.updatePostsCount(searchResults.length, posts.length);
    }
  });
})();
