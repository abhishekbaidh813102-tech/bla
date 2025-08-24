
function filterList(){
  const q = (document.getElementById('searchInput')?.value || '').toLowerCase();
  document.querySelectorAll('#postList .list-item').forEach(item=>{
    item.style.display = item.innerText.toLowerCase().includes(q) ? 'block' : 'none';
  });
}
// back-to-top button
const topBtn = document.createElement('button');
topBtn.id = 'topBtn'; topBtn.textContent = '↑ Top';
document.addEventListener('DOMContentLoaded', ()=>{
  document.body.appendChild(topBtn);
});
window.addEventListener('scroll', ()=>{
  topBtn.style.display = (document.documentElement.scrollTop > 200) ? 'block' : 'none';
});
topBtn.addEventListener('click', ()=> window.scrollTo({top:0, behavior:'smooth'}));
