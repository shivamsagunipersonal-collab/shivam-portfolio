document.getElementById("year").textContent = new Date().getFullYear();

const io = new IntersectionObserver(entries => {
  entries.forEach(e => { if(e.isIntersecting) e.target.classList.add("show"); });
},{threshold:.12});
document.querySelectorAll(".reveal").forEach(el=>io.observe(el));

const dialog=document.getElementById("bookDialog");
document.querySelectorAll(".book").forEach(b=>{
  b.addEventListener("click",()=>{
    document.getElementById("bookTitle").textContent=b.dataset.title;
    document.getElementById("bookAuthor").textContent=b.dataset.author;
    dialog.showModal();
  });
});
document.querySelector(".close").addEventListener("click",()=>dialog.close());
dialog.addEventListener("click",e=>{if(e.target===dialog)dialog.close()});
