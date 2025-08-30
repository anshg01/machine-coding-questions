const button = document.getElementById("open-modal");
const closeButton = document.getElementById("close-button");
const modal = document.getElementById("modal");

let showModal = false;
function toggleModal() {
  showModal = !showModal;

  render();
}
function render() {
  modal.style.display = showModal ? "block" : "none";
}
(function () {
  button.addEventListener("click", (e) => {
    e.stopPropagation();
    toggleModal();
  });
  closeButton.addEventListener("click", (e) => {
    e.stopPropagation();

    toggleModal();
  });

  document.addEventListener("mousedown", (e) => {
    if (showModal && !modal.contains(e.target)) toggleModal();
  });
})();
