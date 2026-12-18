(() => {
  const money = value => `${Number(value).toLocaleString('fr-FR')} DA`;
  const toast = document.querySelector('.toast');
  let toastTimer;
  function notify(message) { if (!toast) return; toast.textContent = message; toast.classList.add('show'); clearTimeout(toastTimer); toastTimer = setTimeout(() => toast.classList.remove('show'), 2300); }

  const drawer = document.querySelector('.cart-drawer');
  const cartItemsEl = document.querySelector('.cart-items');
  const emptyEl = document.querySelector('.cart-empty');
  const summaryEl = document.querySelector('.cart-summary');
  let cart = [];
  try { cart = JSON.parse(localStorage.getItem('safar-cart') || '[]'); } catch (_) { cart = []; }
  function saveCart() { localStorage.setItem('safar-cart', JSON.stringify(cart)); renderCart(); }
  function renderCart() {
    const count = cart.reduce((sum, item) => sum + item.qty, 0);
    document.querySelectorAll('.cart-count').forEach(el => el.textContent = count);
    if (!cartItemsEl) return;
    cartItemsEl.innerHTML = cart.map(item => `<div class="cart-item"><img src="${item.image}" alt=""><div><b>${item.name}</b><small>${money(item.price)} · Qté ${item.qty}</small></div><button type="button" data-remove="${item.id}" aria-label="Retirer">×</button></div>`).join('');
    const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
    const totalEl = document.querySelector('.cart-total'); if (totalEl) totalEl.textContent = money(total);
    const hasItems = cart.length > 0;
    if (emptyEl) emptyEl.style.display = hasItems ? 'none' : 'block';
    if (summaryEl) summaryEl.style.display = hasItems ? 'block' : 'none';
  }
  function addProduct(id) {
    const card = document.querySelector(`[data-product-card][data-id="${id}"]`);
    const productFromPage = window.SAFAR_PRODUCT;
    let product = productFromPage && String(productFromPage.id) === String(id) ? productFromPage : null;
    if (!product && card) product = { id: Number(id), name: card.dataset.name, price: Number(card.dataset.price), image: card.querySelector('img')?.src || '' };
    if (!product) { notify('Impossible de trouver ce produit.'); return; }
    const found = cart.find(item => item.id === Number(id));
    if (found) found.qty += 1; else cart.push({ id: Number(id), name: product.name, price: Number(product.price), image: product.image, qty: 1 });
    saveCart(); notify('Produit ajouté à votre panier.');
  }
  document.addEventListener('click', event => {
    const add = event.target.closest('[data-add]');
    if (add) { event.preventDefault(); addProduct(add.dataset.add); }
    const remove = event.target.closest('[data-remove]');
    if (remove) { cart = cart.filter(item => item.id !== Number(remove.dataset.remove)); saveCart(); }
    if (event.target.closest('[data-open-cart]')) { drawer?.classList.add('open'); drawer?.setAttribute('aria-hidden', 'false'); document.body.style.overflow = 'hidden'; }
    if (event.target.closest('[data-close-cart]')) { drawer?.classList.remove('open'); drawer?.setAttribute('aria-hidden', 'true'); document.body.style.overflow = ''; }
  });
  renderCart();

  const menuButton = document.querySelector('.mobile-menu');
  const nav = document.querySelector('.main-nav');
  menuButton?.addEventListener('click', () => { const open = nav.classList.toggle('open'); menuButton.setAttribute('aria-expanded', String(open)); });

  const search = document.getElementById('product-search');
  const grid = document.getElementById('catalogue-grid');
  const sort = document.getElementById('sort-products');
  if (search && grid) {
    const cards = [...grid.querySelectorAll('[data-product-card]')];
    const noResults = document.querySelector('.no-results');
    const count = document.getElementById('result-count');
    function filterAndSort() {
      const term = search.value.trim().toLocaleLowerCase('fr');
      let visible = cards.filter(card => `${card.dataset.name} ${card.dataset.brand} ${card.dataset.category}`.toLocaleLowerCase('fr').includes(term));
      const mode = sort?.value || 'featured';
      visible.sort((a,b) => mode === 'price-asc' ? Number(a.dataset.price)-Number(b.dataset.price) : mode === 'price-desc' ? Number(b.dataset.price)-Number(a.dataset.price) : mode === 'name' ? a.dataset.name.localeCompare(b.dataset.name) : cards.indexOf(a)-cards.indexOf(b));
      cards.forEach(card => { card.hidden = !visible.includes(card); });
      visible.forEach(card => grid.appendChild(card));
      if (count) count.textContent = visible.length;
      if (noResults) noResults.hidden = visible.length !== 0;
      grid.hidden = visible.length === 0;
    }
    search.addEventListener('input', filterAndSort); sort?.addEventListener('change', filterAndSort);
    document.addEventListener('keydown', e => { if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); search.focus(); } });
  }
})();
