(() => {
  const refs = {
    openModalBtn: document.querySelector("[open-modal-side-menu]"), 
    closeModalBtn: document.querySelector("[close-modal-side-menu]"),
    modal: document.querySelector("[modal-side-menu]"),
  };

  refs.openModalBtn.addEventListener("click", toggleModal);
  refs.closeModalBtn.addEventListener("click", toggleModal);
  
  function toggleModal() {
    refs.modal.classList.toggle("is-open");
  }
})();

(() => {
  const refs = {
    openModalBtn: document.querySelector("[open-modal-form-button]"),
    closeModalBtn: document.querySelector("[close-modal-form-button]"),
    modal: document.querySelector("[modal-form]"),
  };

  refs.openModalBtn.addEventListener("click", toggleModal);
  refs.closeModalBtn.addEventListener("click", toggleModal);

  function toggleModal() {
    refs.modal.classList.toggle("is-open");
  }
})();