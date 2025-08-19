const shareButtons = document.querySelectorAll(".btn-share");
const shareBar = document.getElementById("share-bar");
const btnShare = document.getElementById("btn-share"); // restore focus to this button
const menuStatus = document.getElementById("share-status");

shareButtons.forEach((button) => {
  button.addEventListener("click", (e) => {
    const isHidden = shareBar.getAttribute("aria-hidden") === "true";
    if (isHidden) {
      shareBar.classList.remove("hidden");
      shareBar.removeAttribute("inert");
      shareBar.setAttribute("aria-hidden", "false");
      menuStatus.textContent = "Share menu opened";
      // Wait for CSS transition, then focus
      setTimeout(() => {
        const focusable = shareBar.querySelector("[href]");
        if (focusable) focusable.focus();
      }, 400);
    } else {
      btnShare.focus();
      shareBar.classList.add("hidden");
      shareBar.setAttribute("inert", "");
      shareBar.setAttribute("aria-hidden", "true");
      menuStatus.textContent = "Share menu closed";
    }
    e.currentTarget.classList.toggle("active");
  });
});