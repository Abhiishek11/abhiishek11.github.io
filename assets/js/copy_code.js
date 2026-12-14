const excludedLanguages = new Set(["chartjs", "diff2html", "echarts", "geojson", "mermaid", "plotly", "vega_lite"]);

if (navigator.clipboard) {
  for (const block of document.querySelectorAll("pre")) {
    const code = block.querySelector("code");
    if (!code || [...code.classList].some((name) => excludedLanguages.has(name.replace("language-", "")))) continue;

    const wrapper = document.createElement("div");
    wrapper.className = "code-display-wrapper";

    const button = document.createElement("button");
    button.className = "copy";
    button.type = "button";
    button.textContent = block.classList.contains("publication-citation") ? "Copy BibTeX" : "Copy code";

    const status = document.createElement("span");
    status.setAttribute("role", "status");

    button.addEventListener("click", async () => {
      const text = block.querySelector("pre:not(.lineno)") || code;
      try {
        await navigator.clipboard.writeText(text.textContent.trim());
        status.textContent = "Copied.";
      } catch {
        status.textContent = "Copy failed. You can select and copy the text.";
      }
    });

    block.before(wrapper);
    wrapper.append(block, button, status);
  }
}
