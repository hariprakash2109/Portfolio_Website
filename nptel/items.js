const modal = document.querySelector("#imageModal");
const modalImage = document.querySelector("#modalImage");
const closeModal = document.querySelector(".close");
document.querySelectorAll("table img").forEach((img) => {
  img.addEventListener("click", () => {
    modal.style.display = "flex"; 
    modalImage.src = img.src; 
    modal.classList.add("show"); 
  });
});
closeModal.addEventListener("click", () => {
  modal.classList.remove("show"); 
  modal.style.display = "none"; 
});
modal.addEventListener("click", (e) => {
  if (e.target === modal) {
    modal.classList.remove("show"); 
    modal.style.display = "none"; 
  }
});
