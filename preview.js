// Stand-in for the server on the static GitHub Pages preview.
(function () {
  const SUBJECTS = ["Humanities", "History", "Social Sciences", "Psychology", "Economics & Business", "Biology", "Chemistry", "Physics", "Environmental Science", "Medicine & Health", "Mathematics", "Computer Science", "Engineering", "Arts & Music", "Education", "Other"];
  const TYPES = ["Research paper", "Literature review", "Essay", "Case study", "Project report", "Other"];
  const OFF = "This is a preview copy of the site, so nothing can be posted or saved here.";
  window.api = async function (path, options) {
    const method = ((options && options.method) || "GET").toUpperCase();
    if (method !== "GET") throw new Error(OFF);
    const url = new URL(path, location.href);
    if (url.pathname === "/api/meta")
      return { subjects: SUBJECTS, types: TYPES, subjectCounts: {},
               totals: { papers: 0, views: 0, schools: 0 }, topSchools: [] };
    if (url.pathname === "/api/papers") return { total: 0, papers: [] };
    if (url.pathname.startsWith("/api/papers/")) throw new Error("Paper not found.");
    throw new Error(OFF);
  };
  api = window.api;
  document.addEventListener("DOMContentLoaded", function () {
    const bar = document.createElement("div");
    bar.className = "preview-bar";
    bar.textContent = "Preview only: this copy shows how the site looks. Posting, upvotes and reports are turned off.";
    document.body.prepend(bar);
  });
})();
