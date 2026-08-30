(function(){
  // ==================================================================
  // PRODUCT CATALOG — all real, distinct photos (no duplicates)
  // ==================================================================
  const PRODUCTS = [
    // ---------------- MEN ----------------
    {id:"m1", gender:"men", cat:"outerwear", name:"Tailored Wool Coat", price:15200,
      sizes:["S", "M", "L", "XL"], colors:[{name:"Black", hex:"#15140F"}],
      img:"https://images.unsplash.com/photo-1618886614638-80e3c103d31a?fm=jpg&q=80&w=1200&auto=format&fit=crop",
      desc:"Structured wool coat with a clean single-breasted front. Cut for a sharp silhouette over knitwear or a shirt."},
    {id:"m2", gender:"men", cat:"basics", name:"Everyday Crew Tee", price:2400,
      sizes:["S", "M", "L", "XL"], colors:[{name:"Black", hex:"#15140F"}],
      img:"https://images.unsplash.com/photo-1622519407650-3df9883f76a5?fm=jpg&q=80&w=1200&auto=format&fit=crop",
      desc:"Soft-hand cotton crew tee, garment-washed for a broken-in feel from the first wear."},
    {id:"m3", gender:"men", cat:"outerwear", name:"Tan Field Jacket", price:9800,
      sizes:["S", "M", "L", "XL"], colors:[{name:"Tan", hex:"#C6A473"}],
      img:"https://images.unsplash.com/photo-1617114919297-3c8ddb01f599?fm=jpg&q=80&w=1200&auto=format&fit=crop",
      desc:"Cotton field jacket in tan twill with patch pockets. Layers cleanly over denim."},
    {id:"m4", gender:"men", cat:"bottoms", name:"Relaxed Dress Trouser", price:6200,
      sizes:["S", "M", "L", "XL"], colors:[{name:"Black", hex:"#15140F"}],
      img:"https://images.unsplash.com/photo-1617113930975-f9c7243ae527?fm=jpg&q=80&w=1200&auto=format&fit=crop",
      desc:"Relaxed-through-the-leg dress trouser with a clean break, built for the office and after."},
    {id:"m5", gender:"men", cat:"sets", name:"Suspender Shirt Set", price:8600,
      sizes:["S", "M", "L", "XL"], colors:[{name:"White", hex:"#F5F4EF"}],
      img:"https://images.unsplash.com/photo-1618001789159-ffffe6f96ef2?fm=jpg&q=80&w=1200&auto=format&fit=crop",
      desc:"Poplin shirt and suspender set for a formal look that still feels considered off-duty."},
    {id:"m6", gender:"men", cat:"outerwear", name:"Shadow Suit Jacket", price:15800,
      sizes:["S", "M", "L", "XL"], colors:[{name:"Black", hex:"#15140F"}],
      img:"https://images.unsplash.com/photo-1617127365659-c47fa864d8bc?fm=jpg&q=80&w=1200&auto=format&fit=crop",
      desc:"Two-button suit jacket in deep charcoal wool-blend, tailored close through the waist."},
    {id:"m7", gender:"men", cat:"basics", name:"Essential Crew Sweatshirt", price:4200,
      sizes:["S", "M", "L", "XL"], colors:[{name:"Grey", hex:"#8A897F"}],
      img:"https://images.unsplash.com/photo-1496345875659-11f7dd282d1d?fm=jpg&q=80&w=1200&auto=format&fit=crop",
      desc:"Midweight fleece crewneck in a boxy, considered fit. A wardrobe constant."},
    {id:"m10", gender:"men", cat:"outerwear", name:"City Walker Jacket", price:8900,
      sizes:["S", "M", "L", "XL"], colors:[{name:"Black", hex:"#15140F"}],
      img:"https://images.unsplash.com/photo-1559582798-678dfc71ccd8?fm=jpg&q=80&w=1200&auto=format&fit=crop",
      desc:"Lightweight shell jacket built for commutes — packable, water-resistant, unlined."},
    {id:"m11", gender:"men", cat:"outerwear", name:"Downtown Blazer", price:16200,
      sizes:["S", "M", "L", "XL"], colors:[{name:"Navy Blue", hex:"#2B4270"}],
      img:"https://images.unsplash.com/photo-1617137968427-85924c800a22?fm=jpg&q=80&w=1200&auto=format&fit=crop",
      desc:"Soft-shoulder blazer in indigo wool, styled to move between meetings and dinner."},
    {id:"m12", gender:"men", cat:"basics", name:"Monochrome Tee", price:2200,
      sizes:["S", "M", "L", "XL"], colors:[{name:"Black", hex:"#15140F"}],
      img:"https://images.unsplash.com/photo-1488161628813-04466f872be2?fm=jpg&q=80&w=1200&auto=format&fit=crop",
      desc:"Heavyweight tee in a single tone, cut with a slightly dropped shoulder."},

    // ---------------- WOMEN ----------------
    {id:"w1", gender:"women", cat:"outerwear", name:"Ash Grey Trench", price:13200,
      sizes:["S", "M", "L", "XL"], colors:[{name:"Ash Grey", hex:"#A8A79E"}],
      img:"https://images.unsplash.com/photo-1601762603339-fd61e28b698a?fm=jpg&q=80&w=1200&auto=format&fit=crop",
      desc:"Belted trench in ash grey cotton twill, cut long with a clean, unfussy collar."},
    {id:"w2", gender:"women", cat:"sets", name:"Sunset Tracksuit Set", price:8600,
      sizes:["S", "M", "L", "XL"], colors:[{name:"Sunset Yellow", hex:"#E0A83A"}],
      img:"https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?fm=jpg&q=80&w=1200&auto=format&fit=crop",
      desc:"Matching zip jacket and jogger in brushed-back jersey. Built for movement, styled for the street."},
    {id:"w3", gender:"women", cat:"knitwear", name:"Longline Knit Top", price:4200,
      sizes:["S", "M", "L", "XL"], colors:[{name:"Grey", hex:"#8A897F"}],
      img:"https://images.unsplash.com/photo-1574015974293-817f0ebebb74?fm=jpg&q=80&w=1200&auto=format&fit=crop",
      desc:"Fine-gauge longline knit that layers under a coat or stands alone with tailored trousers."},
    {id:"w4", gender:"women", cat:"sets", name:"Denim Short Set", price:3600,
      sizes:["S", "M", "L", "XL"], colors:[{name:"Denim Blue", hex:"#4C6280"}],
      img:"https://images.unsplash.com/photo-1617922001439-4a2e6562f328?fm=jpg&q=80&w=1200&auto=format&fit=crop",
      desc:"Tank and denim short set in washed cotton, built for warm-weather days on repeat."},
    {id:"w5", gender:"women", cat:"basics", name:"Blush Boxy Blouse", price:3900,
      sizes:["S", "M", "L", "XL"], colors:[{name:"Blush Pink", hex:"#E3B9AE"}],
      img:"https://images.unsplash.com/photo-1500917293891-ef795e70e1f6?fm=jpg&q=80&w=1200&auto=format&fit=crop",
      desc:"Relaxed blouse in a soft blush poplin, cut boxy through the body with a dropped hem."},
    {id:"w6", gender:"women", cat:"dresses", name:"Evening Slip Dress", price:9200,
      sizes:["S", "M", "L", "XL"], colors:[{name:"Black", hex:"#15140F"}],
      img:"https://images.unsplash.com/photo-1554412933-514a83d2f3c8?fm=jpg&q=80&w=1200&auto=format&fit=crop",
      desc:"Bias-cut slip dress in matte satin, weighted to fall clean without clinging."},
    {id:"w7", gender:"women", cat:"outerwear", name:"Winter White Coat", price:15800,
      sizes:["S", "M", "L", "XL"], colors:[{name:"White", hex:"#F5F4EF"}],
      img:"https://images.unsplash.com/photo-1632149877166-f75d49000351?fm=jpg&q=80&w=1200&auto=format&fit=crop",
      desc:"Wool-blend overcoat in winter white, cut oversized through the shoulder for layering."},
    {id:"w8", gender:"women", cat:"outerwear", name:"Camel Overcoat", price:14200,
      sizes:["S", "M", "L", "XL"], colors:[{name:"Camel", hex:"#B08655"}],
      img:"https://images.unsplash.com/photo-1618244972963-dbee1a7edc95?fm=jpg&q=80&w=1200&auto=format&fit=crop",
      desc:"Classic camel overcoat with a notch lapel, tailored to work over almost anything."},
    {id:"w9", gender:"women", cat:"outerwear", name:"City Walk Jacket", price:8700,
      sizes:["S", "M", "L", "XL"], colors:[{name:"Brown", hex:"#6B4A32"}],
      img:"https://images.unsplash.com/photo-1513094735237-8f2714d57c13?fm=jpg&q=80&w=1200&auto=format&fit=crop",
      desc:"Cropped jacket in brushed cotton, sized to move easily from desk to dinner."},

    // ---------------- KIDS ----------------
    {id:"k1", gender:"kids", cat:"outerwear", name:"Little Rider Jacket", price:4200,
      sizes:["2-3Y", "4-5Y", "6-7Y", "8-9Y"], colors:[{name:"Green", hex:"#5B6E4E"}],
      img:"https://images.unsplash.com/photo-1596870230751-ebdfce98ec42?fm=jpg&q=80&w=1200&auto=format&fit=crop",
      desc:"Zip-up jacket in durable ripstop, sized for scooters, bikes and everything after school."},
    {id:"k2", gender:"kids", cat:"basics", name:"Everyday Boy Tee", price:1500,
      sizes:["2-3Y", "4-5Y", "6-7Y", "8-9Y"], colors:[{name:"Blue", hex:"#4C6280"}],
      img:"https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?fm=jpg&q=80&w=1200&auto=format&fit=crop",
      desc:"Soft cotton tee built for daily wear and daily washing, without losing its shape."},
    {id:"k3", gender:"kids", cat:"sets", name:"Floral Sun Set", price:2900,
      sizes:["2-3Y", "4-5Y", "6-7Y", "8-9Y"], colors:[{name:"Floral Print", hex:"#E3B9AE"}],
      img:"https://images.unsplash.com/photo-1590480598135-3be152c87913?fm=jpg&q=80&w=1200&auto=format&fit=crop",
      desc:"Floral tank and sun hat set in lightweight cotton for warm days outdoors."},
    {id:"k4", gender:"kids", cat:"basics", name:"Polka Dot Blouse", price:2100,
      sizes:["2-3Y", "4-5Y", "6-7Y", "8-9Y"], colors:[{name:"White & Black Polka Dot", hex:"#EDEAE2"}],
      img:"https://images.unsplash.com/photo-1518831959646-742c3a14ebf7?fm=jpg&q=80&w=1200&auto=format&fit=crop",
      desc:"Long-sleeved polka-dot blouse in brushed cotton, easy to layer through spring."},
    {id:"k5", gender:"kids", cat:"sets", name:"Weekend Wall Set", price:3200,
      sizes:["2-3Y", "4-5Y", "6-7Y", "8-9Y"], colors:[{name:"Pink", hex:"#D98A96"}],
      img:"https://images.unsplash.com/photo-1519457431-44ccd64a579b?fm=jpg&q=80&w=1200&auto=format&fit=crop",
      desc:"Two-piece weekend set built for play, park visits and everything between."},
    {id:"k6", gender:"kids", cat:"sets", name:"Explorer Shorts Set", price:2600,
      sizes:["2-3Y", "4-5Y", "6-7Y", "8-9Y"], colors:[{name:"Khaki", hex:"#B8A971"}],
      img:"https://images.unsplash.com/photo-1529756148791-fbca69bfe693?fm=jpg&q=80&w=1200&auto=format&fit=crop",
      desc:"Cotton tee and shorts set, reinforced at the knees for climbing and scrambling."},
    {id:"k7", gender:"kids", cat:"outerwear", name:"Little Formal Jacket", price:5200,
      sizes:["2-3Y", "4-5Y", "6-7Y", "8-9Y"], colors:[{name:"Black", hex:"#15140F"}],
      img:"https://images.unsplash.com/photo-1758782213532-bbb5fd89885e?fm=jpg&q=80&w=1200&auto=format&fit=crop",
      desc:"Structured jacket for the occasions that call for one — parties, portraits, holidays."},
    {id:"k8", gender:"kids", cat:"outerwear", name:"Fox Toddler Jacket", price:3800,
      sizes:["2-3Y", "4-5Y", "6-7Y", "8-9Y"], colors:[{name:"Orange", hex:"#C56A34"}],
      img:"https://images.unsplash.com/photo-1534880786429-7cb3199b7b0f?fm=jpg&q=80&w=1200&auto=format&fit=crop",
      desc:"Padded toddler jacket with a soft fleece lining for cold-morning drop-offs."}
  ];

  const CAT_LABELS = {
    outerwear:"Outerwear", basics:"Basics", bottoms:"Bottoms", sets:"Sets",
    knitwear:"Knitwear", dresses:"Dresses"
  };

  const $ = (sel, ctx=document) => ctx.querySelector(sel);
  const $$ = (sel, ctx=document) => Array.from(ctx.querySelectorAll(sel));
  const money = n => "Rs " + n.toLocaleString('en-PK');
  const byId = id => PRODUCTS.find(p => p.id === id);

  // ==================================================================
  // GLOBAL IMAGE FALLBACK — never show a broken/empty image box.
  // If any <img> on the site fails to load (slow network, hotlink
  // hiccup, etc.) swap it for a branded placeholder instead of a
  // blank box or broken-image icon.
  // ==================================================================
  function placeholderFor(imgEl){
    const label = (imgEl.getAttribute('alt') || 'FRAME').trim().slice(0, 28);
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 500">
      <rect width="400" height="500" fill="#E6E4DC"/>
      <rect x="0" y="0" width="400" height="500" fill="none" stroke="#C9C7BC" stroke-width="2"/>
      <circle cx="200" cy="200" r="34" fill="none" stroke="#2244D6" stroke-width="3"/>
      <path d="M180 200 l14 14 26 -28" fill="none" stroke="#2244D6" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" opacity="0"/>
      <path d="M186 214 a34 34 0 0 1 28 -28" fill="none" stroke="#2244D6" stroke-width="3" stroke-linecap="round"/>
      <text x="200" y="270" font-family="Arial, sans-serif" font-size="15" fill="#4B4A43" text-anchor="middle">${label.replace(/&/g,'&amp;').replace(/</g,'').replace(/>/g,'')}</text>
      <text x="200" y="292" font-family="Arial, sans-serif" font-size="11" letter-spacing="2" fill="#8B8A80" text-anchor="middle">FRAME</text>
    </svg>`;
    return 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(svg);
  }
  document.addEventListener('error', function(e){
    const el = e.target;
    if(el && el.tagName === 'IMG' && !el.dataset.fallbackApplied){
      el.dataset.fallbackApplied = '1';
      el.src = placeholderFor(el);
    }
  }, true);

  // ---------- STATE (persisted) ----------
  let cart = safeLoad('frame_cart', []);
  let wishlist = safeLoad('frame_wishlist', []);

  function safeLoad(key, fallback){
    try{ const v = JSON.parse(localStorage.getItem(key)); return v || fallback; }
    catch(e){ return fallback; }
  }
  function saveCart(){ try{ localStorage.setItem('frame_cart', JSON.stringify(cart)); }catch(e){} }
  function saveWish(){ try{ localStorage.setItem('frame_wishlist', JSON.stringify(wishlist)); }catch(e){} }

  // ==================================================================
  // MOBILE MENU
  // ==================================================================
  const burger = $('#burgerBtn'), mobileMenu = $('#mobileMenu');
  if(burger){
    burger.addEventListener('click', ()=>{
      burger.classList.toggle('open');
      mobileMenu.classList.toggle('open');
    });
    $$('#mobileMenu a').forEach(a=>a.addEventListener('click', ()=>{
      burger.classList.remove('open'); mobileMenu.classList.remove('open');
    }));
  }

  // ==================================================================
  // SHARED OVERLAY / PANELS
  // ==================================================================
  const overlay = $('#overlay');
  function openPanel(el){
    closeAllPanels();
    el.classList.add('open');
    if(overlay) overlay.classList.add('show');
    document.body.style.overflow = 'hidden';
  }
  function closeAllPanels(){
    $$('.cart-drawer, .modal').forEach(p=>p.classList.remove('open'));
    if(overlay) overlay.classList.remove('show');
    document.body.style.overflow = '';
  }
  if(overlay) overlay.addEventListener('click', closeAllPanels);
  document.addEventListener('keydown', e=>{ if(e.key === 'Escape'){ closeAllPanels(); closeSearch(); } });

  // ==================================================================
  // CART
  // ==================================================================
  const cartDrawer = $('#cartDrawer'), cartItemsEl = $('#cartItems'),
        cartSubtotalEl = $('#cartSubtotal'), cartCountEl = $('#cartCount');

  function addToCart(id, size, color){
    size = size || (byId(id) ? byId(id).sizes[0] : 'M');
    color = color || (byId(id) ? byId(id).colors[0].name : '');
    const existing = cart.find(c => c.id === id && c.size === size && c.color === color);
    if(existing){ existing.qty += 1; } else { cart.push({id, size, color, qty:1}); }
    saveCart(); renderCart(); showToast('Added to bag — ' + byId(id).name);
  }
  function changeQty(id, size, color, delta){
    const row = cart.find(c => c.id === id && c.size === size && c.color === color);
    if(!row) return;
    row.qty += delta;
    if(row.qty <= 0){ cart = cart.filter(c => !(c.id === id && c.size === size && c.color === color)); }
    saveCart(); renderCart();
  }
  function removeFromCart(id, size, color){
    cart = cart.filter(c => !(c.id === id && c.size === size && c.color === color));
    saveCart(); renderCart();
  }
  function renderCart(){
    if(!cartItemsEl) return;
    cartItemsEl.innerHTML = '';
    if(cart.length === 0){
      cartItemsEl.innerHTML = '<div class="cart-empty mono">Your bag is empty.</div>';
    } else {
      cart.forEach(row=>{
        const p = byId(row.id);
        if(!p) return;
        const div = document.createElement('div');
        div.className = 'cart-row';
        div.innerHTML = `
          <img src="${p.img}" alt="${p.name}">
          <div class="cart-row-info">
            <div class="cart-row-top">
              <h4>${p.name}</h4>
              <span class="mono">${money(p.price * row.qty)}</span>
            </div>
            <div class="cart-row-meta mono">${row.color ? row.color + ' · ' : ''}Size ${row.size}</div>
            <div class="cart-row-bottom">
              <div class="qty-stepper">
                <button data-qty-minus>−</button>
                <span>${row.qty}</span>
                <button data-qty-plus>+</button>
              </div>
              <button class="cart-remove" data-remove>Remove</button>
            </div>
          </div>`;
        div.querySelector('[data-qty-minus]').addEventListener('click', ()=>changeQty(row.id,row.size,row.color,-1));
        div.querySelector('[data-qty-plus]').addEventListener('click', ()=>changeQty(row.id,row.size,row.color,1));
        div.querySelector('[data-remove]').addEventListener('click', ()=>removeFromCart(row.id,row.size,row.color));
        cartItemsEl.appendChild(div);
      });
    }
    const subtotal = cart.reduce((sum,row)=> sum + (byId(row.id) ? byId(row.id).price * row.qty : 0), 0);
    if(cartSubtotalEl) cartSubtotalEl.textContent = money(subtotal);
    const totalQty = cart.reduce((s,r)=>s+r.qty,0);
    if(cartCountEl){
      cartCountEl.textContent = totalQty;
      cartCountEl.style.display = totalQty > 0 ? 'flex' : 'none';
    }
  }
  const cartBtn = $('#cartBtn');
  if(cartBtn) cartBtn.addEventListener('click', ()=>openPanel(cartDrawer));
  const cartClose = $('#cartClose');
  if(cartClose) cartClose.addEventListener('click', closeAllPanels);

  // ---------- CHECKOUT "SLIP" ----------
  const slipModal = $('#slipModal');
  const checkoutBtn = $('#checkoutBtn');
  if(checkoutBtn) checkoutBtn.addEventListener('click', ()=>{
    if(cart.length === 0){ showToast('Your bag is empty'); return; }
    renderSlip();
    openPanel(slipModal);
  });
  function renderSlip(){
    const slipBody = $('#slipBody');
    if(!slipBody) return;
    const orderNo = 'FR-' + Math.floor(10000 + Math.random()*89999);
    const date = new Date().toLocaleDateString('en-GB', {day:'2-digit', month:'short', year:'numeric'});
    let rowsHtml = '';
    let subtotal = 0;
    cart.forEach(row=>{
      const p = byId(row.id);
      if(!p) return;
      const lineTotal = p.price * row.qty;
      subtotal += lineTotal;
      rowsHtml += `<tr><td>${p.name}<br><span class="slip-meta">${row.color ? row.color + ' · ' : ''}Size ${row.size} × ${row.qty}</span></td><td class="slip-amt">${money(lineTotal)}</td></tr>`;
    });
    const shipping = subtotal >= 5000 ? 0 : 250;
    const total = subtotal + shipping;
    slipBody.innerHTML = `
      <div class="slip-head">
        <div><span class="mono">Order No.</span><strong>${orderNo}</strong></div>
        <div><span class="mono">Date</span><strong>${date}</strong></div>
      </div>
      <table class="slip-table">${rowsHtml}</table>
      <div class="slip-totals">
        <div><span>Subtotal</span><span>${money(subtotal)}</span></div>
        <div><span>Shipping</span><span>${shipping === 0 ? 'Free' : money(shipping)}</span></div>
        <div class="slip-grand"><span>Total</span><span>${money(total)}</span></div>
      </div>
      <p class="slip-note">This is a demo checkout slip — no payment was processed. Cash on delivery and card options appear at real checkout.</p>`;
  }
  const slipClose = $('#slipClose');
  if(slipClose) slipClose.addEventListener('click', ()=>{
    closeAllPanels();
  });
  const slipDone = $('#slipDone');
  if(slipDone) slipDone.addEventListener('click', ()=>{
    cart = []; saveCart(); renderCart();
    closeAllPanels();
    showToast('Order placed — thank you!');
  });

  const slipPrintBtn = $('#slipPrint');
  if(slipPrintBtn) slipPrintBtn.addEventListener('click', ()=>window.print());

  const slipDownloadBtn = $('#slipDownload');
  if(slipDownloadBtn) slipDownloadBtn.addEventListener('click', ()=>{
    const orderNo = 'FR-' + Math.floor(10000 + Math.random()*89999);
    const date = new Date().toLocaleDateString('en-GB', {day:'2-digit', month:'short', year:'numeric'});
    let lines = [];
    lines.push('FRAME — ORDER SLIP');
    lines.push('='.repeat(32));
    lines.push('Order No.: ' + orderNo);
    lines.push('Date: ' + date);
    lines.push('-'.repeat(32));
    let subtotal = 0;
    cart.forEach(row=>{
      const p = byId(row.id);
      if(!p) return;
      const lineTotal = p.price * row.qty;
      subtotal += lineTotal;
      lines.push(p.name + ' (' + (row.color ? row.color + ', ' : '') + 'Size ' + row.size + ' x' + row.qty + ')');
      lines.push('  ' + money(lineTotal));
    });
    const shipping = subtotal >= 5000 ? 0 : 250;
    const total = subtotal + shipping;
    lines.push('-'.repeat(32));
    lines.push('Subtotal: ' + money(subtotal));
    lines.push('Shipping: ' + (shipping === 0 ? 'Free' : money(shipping)));
    lines.push('TOTAL: ' + money(total));
    lines.push('='.repeat(32));
    lines.push('This is a demo checkout slip — no payment was processed.');
    const blob = new Blob([lines.join('\n')], {type:'text/plain'});
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = orderNo + '-frame-slip.txt';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(()=>URL.revokeObjectURL(url), 1000);
    showToast('Slip downloaded');
  });

  // ==================================================================
  // WISHLIST
  // ==================================================================
  const wishCountEl = $('#wishCount');
  function toggleWish(id, btn){
    const idx = wishlist.indexOf(id);
    if(idx > -1){ wishlist.splice(idx,1); if(btn) btn.classList.remove('active'); }
    else{ wishlist.push(id); if(btn) btn.classList.add('active'); showToast('Saved to wishlist'); }
    saveWish(); renderWishCount();
  }
  function renderWishCount(){
    if(!wishCountEl) return;
    wishCountEl.textContent = wishlist.length;
    wishCountEl.style.display = wishlist.length > 0 ? 'flex' : 'none';
  }
  const wishlistNavBtn = $('#wishlistNavBtn');
  if(wishlistNavBtn) wishlistNavBtn.addEventListener('click', ()=>{
    if(wishlist.length === 0){ showToast('Your wishlist is empty'); return; }
    const names = wishlist.map(id => byId(id) ? byId(id).name : '').filter(Boolean).join(', ');
    showToast('Wishlist: ' + names);
  });
  renderWishCount();

  // ==================================================================
  // QUICK VIEW MODAL
  // ==================================================================
  const qvModal = $('#quickViewModal');
  let currentModalId = null, currentSize = null, currentColor = null;

  function renderSizeRow(p){
    const sizeRow = $('#sizeRow');
    if(!sizeRow) return;
    sizeRow.innerHTML = p.sizes.map((s,i)=>
      `<button type="button" class="size-chip${i===0 ? ' active' : ''}" data-size="${s}">${s}</button>`
    ).join('');
    currentSize = p.sizes[0];
    $$('.size-chip', sizeRow).forEach(chip=>{
      chip.addEventListener('click', ()=>{
        $$('.size-chip', sizeRow).forEach(c=>c.classList.remove('active'));
        chip.classList.add('active');
        currentSize = chip.getAttribute('data-size');
      });
    });
  }

  function renderColorRow(p){
    const colorRow = $('#colorRow');
    if(!colorRow) return;
    colorRow.innerHTML = p.colors.map((c,i)=>
      `<button type="button" class="color-chip${i===0 ? ' active' : ''}" data-color="${c.name}" style="background:${c.hex}" title="${c.name}"></button>`
    ).join('') + `<span class="color-name mono" id="colorName">${p.colors[0].name}</span>`;
    currentColor = p.colors[0].name;
    $$('.color-chip', colorRow).forEach(chip=>{
      chip.addEventListener('click', ()=>{
        $$('.color-chip', colorRow).forEach(c=>c.classList.remove('active'));
        chip.classList.add('active');
        currentColor = chip.getAttribute('data-color');
        const nameEl = $('#colorName', colorRow);
        if(nameEl) nameEl.textContent = currentColor;
      });
    });
  }

  function openQuickView(id){
    const p = byId(id);
    if(!p || !qvModal) return;
    currentModalId = id;
    $('#modalImg').src = p.img; $('#modalImg').alt = p.name;
    $('#modalRun').textContent = CAT_LABELS[p.cat] + ' · ' + p.gender[0].toUpperCase()+p.gender.slice(1);
    $('#modalName').textContent = p.name;
    $('#modalPrice').textContent = money(p.price);
    $('#modalDesc').textContent = p.desc;
    $('#modalNote').textContent = '';
    renderColorRow(p);
    renderSizeRow(p);
    const wb = $('#modalWishBtn');
    if(wb){
      wb.classList.toggle('active', wishlist.includes(id));
      wb.onclick = ()=>toggleWish(id, wb);
    }
    openPanel(qvModal);
  }
  const modalAddBtn = $('#modalAddBtn');
  if(modalAddBtn) modalAddBtn.addEventListener('click', ()=>{
    if(!currentModalId) return;
    addToCart(currentModalId, currentSize, currentColor);
    $('#modalNote').textContent = 'Added — ' + currentColor + ', size ' + currentSize;
  });
  const modalClose = $('#modalClose');
  if(modalClose) modalClose.addEventListener('click', closeAllPanels);

  // ==================================================================
  // SIZE GUIDE MODAL
  // ==================================================================
  const sgModal = $('#sizeGuideModal');
  $$('[data-open-sizeguide]').forEach(btn=>btn.addEventListener('click', ()=>openPanel(sgModal)));
  const sgClose = $('#sgClose');
  if(sgClose) sgClose.addEventListener('click', closeAllPanels);

  // ==================================================================
  // PRODUCT GRID RENDERING (per page, driven by data-gender)
  // ==================================================================
  function cardHtml(p, wide){
    const wishActive = wishlist.includes(p.id) ? ' active' : '';
    const dots = p.colors.map(c=>`<span class="card-dot" style="background:${c.hex}" title="${c.name}"></span>`).join('');
    return `
    <div class="card${wide ? ' wide' : ''}" data-cat="${p.cat}" data-price="${p.price}" data-id="${p.id}">
      <div class="card-media" data-open="${p.id}">
        <span class="card-num mono">${CAT_LABELS[p.cat]}</span>
        <button class="wish-btn${wishActive}" data-wish="${p.id}" aria-label="Add to wishlist">
          <svg viewBox="0 0 24 24"><path d="M12 21s-7.5-4.6-10-9.2C.4 8 2 4.5 5.4 4c2-.3 3.9.6 5.1 2.2C11.7 4.6 13.6 3.7 15.6 4c3.4.5 5 4 3.4 7.8C16.5 16.4 12 21 12 21z"/></svg>
        </button>
        <img src="${p.img}" alt="${p.name}">
      </div>
      <div class="card-body">
        <div>
          <h3 data-open="${p.id}">${p.name}</h3>
          <div class="meta mono">${p.gender[0].toUpperCase()+p.gender.slice(1)} · ${p.sizes.length} sizes</div>
          <div class="card-dots">${dots}</div>
        </div>
        <div class="card-price mono">${money(p.price)}</div>
      </div>
      <div class="card-foot"><button class="quickadd" data-quickadd="${p.id}">Quick Add</button></div>
    </div>`;
  }

  function wireCard(cardEl){
    $$('[data-open]', cardEl).forEach(el=>el.addEventListener('click', ()=>openQuickView(el.getAttribute('data-open'))));
    $$('[data-wish]', cardEl).forEach(btn=>btn.addEventListener('click', (e)=>{ e.stopPropagation(); toggleWish(btn.getAttribute('data-wish'), btn); }));
    $$('[data-quickadd]', cardEl).forEach(btn=>btn.addEventListener('click', (e)=>{ e.stopPropagation(); addToCart(btn.getAttribute('data-quickadd')); }));
  }

  function initGrid(container){
    const gender = container.getAttribute('data-gender');
    const limit = container.getAttribute('data-limit');
    let list = gender === 'all' ? PRODUCTS.slice() : PRODUCTS.filter(p => p.gender === gender);
    if(limit) list = list.slice(0, parseInt(limit,10));

    container.innerHTML = list.map((p,i)=>cardHtml(p, i === 0 && container.hasAttribute('data-wide-first'))).join('');
    $$('.card', container).forEach(wireCard);

    // build filter bar if present for this grid
    const filterBarId = container.getAttribute('data-filterbar');
    if(filterBarId){
      const bar = document.getElementById(filterBarId);
      if(bar){
        const cats = Array.from(new Set(list.map(p=>p.cat)));
        const catWrap = $('.filter-cats', bar);
        if(catWrap){
          catWrap.innerHTML = '<button class="active" data-filter="all">All</button>' +
            cats.map(c=>`<button data-filter="${c}">${CAT_LABELS[c] || c}</button>`).join('');
          $$('button', catWrap).forEach(btn=>{
            btn.addEventListener('click', ()=>{
              $$('button', catWrap).forEach(b=>b.classList.remove('active'));
              btn.classList.add('active');
              applyFilterSort(container, bar);
            });
          });
        }
        const sortSel = $('.sort-select', bar);
        if(sortSel) sortSel.addEventListener('change', ()=>applyFilterSort(container, bar));
      }
    }
  }

  function applyFilterSort(container, bar){
    const activeFilter = ($('.filter-cats .active', bar) || {}).getAttribute
      ? $('.filter-cats .active', bar).getAttribute('data-filter') : 'all';
    const sortSel = $('.sort-select', bar);
    const sortVal = sortSel ? sortSel.value : 'default';
    const cards = $$('.card', container);
    cards.forEach(card=>{
      const cat = card.getAttribute('data-cat');
      card.hidden = !(activeFilter === 'all' || cat === activeFilter);
    });
    if(sortVal !== 'default'){
      const visible = cards.filter(c=>!c.hidden);
      visible.sort((a,b)=>{
        const pa = parseFloat(a.getAttribute('data-price')), pb = parseFloat(b.getAttribute('data-price'));
        return sortVal === 'price-asc' ? pa-pb : pb-pa;
      });
      visible.forEach(c=>container.appendChild(c));
    }
  }

  $$('[data-product-grid]').forEach(initGrid);

  // ==================================================================
  // SEARCH (global, across all products)
  // ==================================================================
  const searchBtn = $('#searchBtn'), searchPanel = $('#searchPanel'), searchClose = $('#searchClose'),
        searchInput = $('#searchInput'), searchResults = $('#searchResults');
  function openSearch(){ if(!searchPanel) return; searchPanel.classList.add('open'); setTimeout(()=>searchInput && searchInput.focus(), 200); }
  function closeSearch(){ if(!searchPanel) return; searchPanel.classList.remove('open'); if(searchInput) searchInput.value=''; if(searchResults) searchResults.innerHTML=''; }
  if(searchBtn) searchBtn.addEventListener('click', openSearch);
  if(searchClose) searchClose.addEventListener('click', closeSearch);
  if(searchInput) searchInput.addEventListener('input', ()=>{
    const q = searchInput.value.trim().toLowerCase();
    searchResults.innerHTML = '';
    if(!q) return;
    const matches = PRODUCTS.filter(p => p.name.toLowerCase().includes(q) || p.cat.includes(q) || p.gender.includes(q));
    matches.slice(0,10).forEach(p=>{
      const a = document.createElement('a');
      a.href = '#';
      a.innerHTML = `<span>${p.name} <span class="search-gender mono">${p.gender}</span></span><span>${money(p.price)}</span>`;
      a.addEventListener('click', (e)=>{ e.preventDefault(); closeSearch(); setTimeout(()=>openQuickView(p.id), 300); });
      searchResults.appendChild(a);
    });
    if(matches.length === 0){
      searchResults.innerHTML = '<div style="padding:14px 0; color:var(--ink-soft); font-size:0.85rem;">No matches found.</div>';
    }
  });

  // ==================================================================
  // FAQ ACCORDION
  // ==================================================================
  $$('.faq-item').forEach(item=>{
    const q = $('.faq-q', item), a = $('.faq-a', item);
    q.addEventListener('click', ()=>{
      const isOpen = item.classList.contains('open');
      $$('.faq-item').forEach(i=>{ i.classList.remove('open'); $('.faq-a', i).style.maxHeight = null; });
      if(!isOpen){ item.classList.add('open'); a.style.maxHeight = a.scrollHeight + 'px'; }
    });
  });

  // ==================================================================
  // NEWSLETTER
  // ==================================================================
  const signupForm = $('#signupForm');
  if(signupForm) signupForm.addEventListener('submit', function(e){
    e.preventDefault();
    const btn = $('#signupBtn');
    const note = $('#signupNote');
    btn.textContent = 'Added ✓';
    note.textContent = "You're on the list — check your inbox for confirmation.";
    setTimeout(()=>{ btn.textContent = 'Notify me'; }, 3000);
  });

  // ==================================================================
  // CONTACT FORM
  // ==================================================================
  const contactForm = $('#contactForm');
  if(contactForm){
    const nameField = $('#contactName'), emailField = $('#contactEmail'), msgField = $('#contactMessage');
    contactForm.addEventListener('submit', function(e){
      e.preventDefault();
      let valid = true;
      [
        [nameField, nameField.value.trim().length > 0],
        [emailField, /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailField.value.trim())],
        [msgField, msgField.value.trim().length > 4]
      ].forEach(([field, ok])=>{
        const wrap = field.closest('.field');
        wrap.classList.toggle('invalid', !ok);
        if(!ok) valid = false;
      });
      if(!valid) return;
      const successEl = $('#contactSuccess');
      if(successEl){
        successEl.textContent = "Thanks, " + nameField.value.trim().split(' ')[0] + " — we'll reply within one business day.";
        successEl.classList.add('show');
      }
      contactForm.reset();
      $$('.field', contactForm).forEach(f=>f.classList.remove('invalid'));
    });
  }

  // ==================================================================
  // TOAST
  // ==================================================================
  const toast = $('#toast'), toastMsg = $('#toastMsg');
  let toastTimer = null;
  function showToast(msg){
    if(!toast) return;
    toastMsg.textContent = msg;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(()=>toast.classList.remove('show'), 2600);
  }

  // ==================================================================
  // HERO SLIDER (used on pages with .hero-slider)
  // ==================================================================
  $$('.hero-slider').forEach(slider=>{
    const slides = $$('.hero-slide', slider);
    const dotsWrap = $('.hero-dots', slider);
    if(slides.length <= 1) return;
    let idx = 0;
    slides.forEach((s,i)=>{
      const dot = document.createElement('button');
      dot.className = 'hero-dot' + (i===0 ? ' active' : '');
      dot.addEventListener('click', ()=>go(i));
      if(dotsWrap) dotsWrap.appendChild(dot);
    });
    function go(i){
      slides[idx].classList.remove('active');
      $$('.hero-dot', dotsWrap)[idx].classList.remove('active');
      idx = i;
      slides[idx].classList.add('active');
      $$('.hero-dot', dotsWrap)[idx].classList.add('active');
    }
    let timer = setInterval(()=>go((idx+1)%slides.length), 5500);
    slider.addEventListener('mouseenter', ()=>clearInterval(timer));
    slider.addEventListener('mouseleave', ()=>{ timer = setInterval(()=>go((idx+1)%slides.length), 5500); });
  });

  // ==================================================================
  // BACK TO TOP + SCROLL REVEAL
  // ==================================================================
  const totop = $('#totop');
  const revealEls = $$('.reveal');
  const io = new IntersectionObserver((entries)=>{
    entries.forEach(en=>{ if(en.isIntersecting){ en.target.classList.add('in'); io.unobserve(en.target); } });
  }, {threshold:0.12});
  revealEls.forEach(el=>io.observe(el));

  window.addEventListener('scroll', ()=>{
    if(totop) totop.classList.toggle('show', window.scrollY > 700);
  });
  if(totop) totop.addEventListener('click', ()=>window.scrollTo({top:0, behavior:'smooth'}));

  // ==================================================================
  // INIT
  // ==================================================================
  renderCart();
})();
