document.addEventListener("click", async (event) => {
  const link = event.target.closest("a.copy-link");
  if (!link || event.ctrlKey || event.metaKey || event.shiftKey) return;
  try {
    await navigator.clipboard.writeText(link.href);
  } catch {
    return;
  }
  link.classList.add("copied");
  setTimeout(() => link.classList.remove("copied"), 1500);
});
