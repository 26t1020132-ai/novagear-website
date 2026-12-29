const searchInput=document.getElementById('searchInput');
const cards=[...document.querySelectorAll('.product-card')];
const filters=[...document.querySelectorAll('.filter')];
const emptyState=document.getElementById('emptyState');
let activeFilter='all';
function updateProducts(){
  const term=(searchInput?.value||'').trim().toLocaleLowerCase('vi');
  let shown=0;
  cards.forEach(card=>{
    const matchesCategory=activeFilter==='all'||card.dataset.category===activeFilter;
    const matchesText=(card.dataset.name||'').toLocaleLowerCase('vi').includes(term);
    card.hidden=!(matchesCategory&&matchesText);
    if(!card.hidden)shown++;
  });
  emptyState.hidden=shown!==0;
}
filters.forEach(btn=>btn.addEventListener('click',()=>{
  filters.forEach(item=>item.classList.remove('active'));
  btn.classList.add('active');activeFilter=btn.dataset.filter;updateProducts();
}));
searchInput?.addEventListener('input',updateProducts);
let cart=0;
const count=document.getElementById('cartCount');
const toast=document.getElementById('toast');
let toastTimer;
document.querySelectorAll('.add-btn').forEach(btn=>btn.addEventListener('click',()=>{
  cart++;count.textContent=cart;
  const name=btn.closest('.product-card').dataset.name;
  toast.textContent=`Đã thêm "${name}" vào giỏ hàng!`;
  toast.classList.add('show');clearTimeout(toastTimer);
  toastTimer=setTimeout(()=>toast.classList.remove('show'),2200);
}));
document.getElementById('cartBtn')?.addEventListener('click',()=>{
  toast.textContent=cart?`Giỏ hàng hiện có ${cart} sản phẩm.`:'Giỏ hàng của bạn đang trống.';
  toast.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove('show'),2200);
});
document.getElementById('loginBtn')?.addEventListener('click',()=>{
  toast.textContent='Chức năng đăng nhập là phần minh họa cho bài tập.';
  toast.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove('show'),2400);
});
document.getElementById('mobileToggle')?.addEventListener('click',()=>{
  document.getElementById('mainNav').classList.toggle('open');
});
