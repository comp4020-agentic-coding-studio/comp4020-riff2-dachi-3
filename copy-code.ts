function attachCopyButton(pre: HTMLPreElement): void {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "copy-btn";
  button.textContent = "Copy";
  button.setAttribute("aria-label", "Copy command to clipboard");

  button.addEventListener("click", () => {
    const text = pre.textContent ?? "";
    void navigator.clipboard.writeText(text).then(() => {
      button.textContent = "Copied";
      button.dataset.copied = "true";
      window.setTimeout(() => {
        button.textContent = "Copy";
        delete button.dataset.copied;
      }, 1500);
    });
  });

  pre.after(button);
}

document.querySelectorAll<HTMLPreElement>("pre").forEach(attachCopyButton);
