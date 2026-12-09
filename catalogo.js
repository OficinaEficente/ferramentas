const videoId = "5IzgdOgD17k";

document.querySelectorAll(".video-link").forEach((link) => {
  link.addEventListener("click", (event) => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();

    const card = link.closest(".card-content, .kit-content");
    const currentPlayer = card.querySelector(".video-player");
    if (currentPlayer) {
      currentPlayer.querySelector("iframe").focus();
      return;
    }

    const { start, end, title } = link.dataset;
    const url = new URL(`https://www.youtube-nocookie.com/embed/${videoId}`);
    url.search = new URLSearchParams({ start, autoplay: "1", playsinline: "1" });
    if (end) url.searchParams.set("end", end);

    const player = document.createElement("div");
    player.className = "video-player";
    const frame = document.createElement("iframe");
    frame.src = url.href;
    frame.title = title;
    frame.allow = "autoplay; encrypted-media; picture-in-picture";
    frame.allowFullscreen = true;
    frame.referrerPolicy = "strict-origin-when-cross-origin";

    const fallback = document.createElement("a");
    fallback.className = "text-link";
    fallback.href = link.href;
    fallback.textContent = "Assistir no YouTube";
    player.append(frame, fallback);
    link.closest(".actions").after(player);
    frame.focus();
  });
});

const photoViewer = document.querySelector(".photo-viewer");

if (photoViewer && typeof photoViewer.showModal === "function") {
  const enlargedPhoto = photoViewer.querySelector("img");
  const photoTitle = photoViewer.querySelector("#photo-viewer-title");
  const closePhoto = photoViewer.querySelector("button");

  document.querySelectorAll(".photo-zoom").forEach((link) => {
    link.addEventListener("click", (event) => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();

      const original = link.querySelector("img");
      photoTitle.textContent = original.alt;
      enlargedPhoto.alt = original.alt;
      enlargedPhoto.src = link.href;
      photoViewer.showModal();
      closePhoto.focus();
    });
  });

  photoViewer.addEventListener("click", (event) => {
    if (event.target === photoViewer) photoViewer.close();
  });

  photoViewer.addEventListener("close", () => enlargedPhoto.removeAttribute("src"));
}
