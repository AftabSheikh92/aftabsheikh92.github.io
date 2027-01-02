// Apply the saved choice before any page paints.
try {
  if (localStorage.getItem("as-theme") === "dark") {
    document.documentElement.dataset.theme = "dark";
    document.querySelector('meta[name="theme-color"]').content = "#1c0e18";
  }
} catch {
  // If browser storage is unavailable, keep the default light palette.
}
