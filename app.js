const API='http://localhost:8000/api';
const products=[
{id:'mrittika-kurti',name:'Mrittika Cotton Kurti',category:'kurti',tag:'Bestseller',price:2850,sizes:['S','M','L','XL'],image:'assets/mrittika-kurti.jpg',description:'Soft cotton · hand block print',details:'An easy everyday kurti in breathable cotton with a warm terracotta ground and delicate block-print florals. Finished with a softly shaped neckline and patterned cuffs and hem.',fabric:'100% cotton',fit:'Comfortable, straight fit',care:'Gentle cold wash · dry in shade'},
{id:'shonar-panjabi',name:'Shonar Everyday Panjabi',category:'panjabi',tag:'Hand-finished',price:3650,sizes:['S','M','L','XL','XXL'],image:'assets/shonar-panjabi.jpg',description:'Textured cotton · easy fit',details:'A clean, versatile panjabi with a quiet textured weave and a classic band collar. Made for family gatherings, Friday plans and everything in between.',fabric:'Textured cotton blend',fit:'Regular fit · knee length',care:'Gentle cold wash · iron inside out'},
{id:'nodi-shirt',name:'Nodi Linen Blend Shirt',category:'everyday',tag:'Easy favorite',price:2250,sizes:['S','M','L','XL'],image:'assets/nodi-shirt.jpg',description:'Light linen blend · relaxed fit',details:'A breathable sage shirt with a relaxed silhouette, natural texture and simple button front. An easy layer for warm days and slow weekends.',fabric:'Linen cotton blend',fit:'Relaxed fit',care:'Cold wash · hang to dry'},
{id:'arshi-magenta-kurti',name:'Arshi Magenta Cotton Kurti',category:'kurti',tag:'New color',price:3050,sizes:['S','M','L','XL'],image:'assets/arshi-magenta-kurti.jpg',description:'Soft cotton · block print',details:'A bright magenta take on our easy cotton kurti, finished with delicate floral block prints at the sleeves and hem. Made for long lunches, celebrations and everyday color.',fabric:'100% cotton',fit:'Comfortable, straight fit',care:'Gentle cold wash · dry in shade'},
{id:'noborup-olive-panjabi',name:'Noborup Olive Panjabi',category:'panjabi',tag:'New color',price:3450,sizes:['S','M','L','XL','XXL'],image:'assets/noborup-olive-panjabi.jpg',description:'Olive textured cotton · easy fit',details:'A calm olive colorway of our classic textured panjabi. The band collar and understated button placket keep it polished while the cotton weave stays comfortable.',fabric:'Textured cotton blend',fit:'Regular fit · knee length',care:'Gentle cold wash · iron inside out'},
{id:'chaya-knit-cardigan',name:'Chaya Knit Cardigan',category:'knitwear',tag:'Layering favorite',price:3250,sizes:['S','M','L','XL'],image:'assets/chaya-knit-cardigan.webp',description:'Soft knit · sage trim',details:'A soft grey knit cardigan with a gentle sage edge and an easy button front. A light layer to bring along for cool evenings and relaxed days.',fabric:'Soft cotton knit blend',fit:'Relaxed, waist length',care:'Cold hand wash · lay flat to dry'}
,
{id:'bela-indigo-kurti',name:'Bela Indigo Block-Print Kurti',category:'kurti',tag:'Kaporsha original',price:3150,sizes:['S','M','L','XL'],image:'assets/bela-indigo-kurti.svg',description:'Indigo cotton · floral block print',details:'A deep indigo kurti with a hand-drawn floral print, contrast cuffs and an easy straight silhouette. A Kaporsha original made for bright afternoons and everyday plans.',fabric:'Cotton blend',fit:'Comfortable, straight fit',care:'Gentle cold wash · dry in shade'},
{id:'megh-olive-panjabi',name:'Megh Olive Everyday Panjabi',category:'panjabi',tag:'Kaporsha original',price:3550,sizes:['S','M','L','XL','XXL'],image:'assets/megh-olive-panjabi.svg',description:'Olive cotton · clean band collar',details:'A relaxed olive panjabi with a classic band collar, subtle woven texture and a neat button front. Easy to dress up for family occasions or wear through the week.',fabric:'Textured cotton blend',fit:'Regular fit · knee length',care:'Gentle cold wash · iron inside out'},
{id:'rongdhonu-rust-overshirt',name:'Rongdhonu Rust Overshirt',category:'everyday',tag:'Kaporsha original',price:2750,sizes:['S','M','L','XL'],image:'assets/rongdhonu-rust-overshirt.svg',description:'Rust cotton · soft check texture',details:'A warm rust overshirt with a fine check texture, easy button front and roomy sleeves. Wear it open as a light layer or buttoned as a shirt.',fabric:'Soft cotton blend',fit:'Relaxed fit',care:'Cold wash · hang to dry'}

];
const money=value=>'৳'+Number(value).toLocaleString('en-BD');
let category='all',selectedProduct=null,selectedTryonSize='M',activeJobId='',activeWorkspaceId='',personObjectUrl='',resultObjectUrl='';
let cart=JSON.parse(localStorage.getItem('kaporsha-cart')||'[]');
const toast=document.getElementById('toast'),main=document.getElementById('top');
const homeSections=Array.from(main.querySelectorAll(':scope > section'));
const productPage=document.createElement('section');productPage.id='productPage';productPage.className='product-detail wrap';productPage.hidden=true;main.prepend(productPage);
let toastTimer;
function notify(message){toast.textContent=message;toast.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove('show'),2600)}
function sizeOptions(p,selected){return p.sizes.map(size=>'<option value="'+size+'"'+(size===selected?' selected':'')+'>Size '+size+'</option>').join('')}
function renderProducts(){
 const list=products.filter(p=>category==='all'||p.category===category);
 document.getElementById('productCount').textContent=list.length+(list.length===1?' piece':' pieces');
 document.getElementById('productGrid').innerHTML=list.length?list.map(p=>'<article class="product-card"><button class="product-photo product-open" data-open-product="'+p.id+'" aria-label="View '+p.name+' details"><img src="'+p.image+'" alt="'+p.name+'" loading="lazy"><span class="product-tag">'+p.tag+'</span><span class="view-detail">View details ↗</span></button><div class="product-info"><div class="product-topline"><h3 class="product-name"><button class="product-title-link" data-open-product="'+p.id+'">'+p.name+'</button></h3><span class="product-price">'+money(p.price)+'</span></div><p class="product-description">'+p.description+'</p><div class="product-controls"><label class="sr-only" for="size-'+p.id+'">Choose size</label><select class="size-select" id="size-'+p.id+'">'+sizeOptions(p,p.sizes[0])+'</select><button class="small-button try-button" data-try="'+p.id+'" data-size-source="card">Try on</button><button class="small-button" data-add="'+p.id+'" data-size-source="card">Add to bag +</button></div></div></article>').join(''):'<p class="no-results">No pieces in this collection yet.</p>';
}
function renderProductPage(id){
 const p=products.find(item=>item.id===id);if(!p)return false;
 productPage.innerHTML='<a class="detail-back" href="#shop">← Back to collection</a><div class="detail-layout"><div class="detail-photo"><img src="'+p.image+'" alt="'+p.name+'"><span class="product-tag">'+p.tag+'</span></div><div class="detail-copy"><p class="kicker">Kaporsha / '+p.category+'</p><h1>'+p.name+'</h1><div class="detail-price">'+money(p.price)+'</div><p class="detail-lede">'+p.details+'</p><div class="detail-rule"></div><p class="detail-label">Color <strong>'+p.color+'</strong></p><label class="detail-label" for="detailSize">Choose your size</label><select class="detail-size" id="detailSize">'+sizeOptions(p,p.sizes[0])+'</select><div class="detail-actions"><button class="button button-dark" data-try="'+p.id+'" data-size-source="detail">Try it on with TryFit <span>↗</span></button><button class="button button-outline" data-add="'+p.id+'" data-size-source="detail">Add to bag <span>+</span></button></div><div class="product-accordion"><details open><summary>Details & fit</summary><p>'+p.fabric+'<br>'+p.fit+'</p></details><details><summary>Care</summary><p>'+p.care+'</p></details><details><summary>Delivery</summary><p>Delivery charges are confirmed when your demo order is placed.</p></details></div><p class="detail-demo-note">Demo product · checkout is simulated and no payment is collected.</p></div></div>';
 homeSections.forEach(section=>section.hidden=true);productPage.hidden=false;window.scrollTo({top:0,behavior:'smooth'});return true;
}
function renderRoute(){
 const match=location.hash.match(/^#product\/([^/?]+)/);
 if(match){let id;try{id=decodeURIComponent(match[1])}catch{id=''}if(renderProductPage(id))return}
 productPage.hidden=true;homeSections.forEach(section=>section.hidden=false);
}
function openProduct(id){if(location.hash==='#product/'+id)renderRoute();else location.hash='product/'+id}
function renderCart(){
 localStorage.setItem('kaporsha-cart',JSON.stringify(cart));
 const count=cart.reduce((sum,i)=>sum+i.qty,0);
 document.getElementById('bagCount').textContent=count;document.getElementById('cartCountLabel').textContent=count?'('+count+')':'';
 document.getElementById('cartItems').innerHTML=cart.length?cart.map(i=>{const p=products.find(x=>x.id===i.id);return '<article class="cart-item"><img src="'+p.image+'" alt=""><div><h3>'+p.name+'</h3><small>Size '+i.size+' · '+money(p.price)+'</small><div class="quantity"><button data-quantity="'+i.key+'" data-change="-1">−</button><span>'+i.qty+'</span><button data-quantity="'+i.key+'" data-change="1">+</button></div><button class="remove-item" data-remove="'+i.key+'">Remove</button></div><span class="cart-line-price">'+money(p.price*i.qty)+'</span></article>'}).join(''):'<p class="empty-cart">Your bag is waiting for something lovely.</p>';
 document.getElementById('subtotal').textContent=money(cart.reduce((sum,i)=>sum+products.find(p=>p.id===i.id).price*i.qty,0));
}
function addToCart(id,size){const key=id+':'+size;const item=cart.find(i=>i.key===key);if(item)item.qty++;else cart.push({key,id,size,qty:1});renderCart();notify('Added to your bag')}
function sizeFrom(button){const p=products.find(item=>item.id===button.dataset.add||item.id===button.dataset.try);if(!p)return '';const selector=button.dataset.sizeSource==='detail'?'detailSize':'size-'+p.id;return document.getElementById(selector)?.value||p.sizes[0]}
function setCart(open){document.getElementById('cartPanel').classList.toggle('open',open);document.getElementById('scrim').classList.toggle('open',open);document.body.style.overflow=open?'hidden':''}
function setBusy(value,message){document.getElementById('tryonProgress').hidden=!value;document.getElementById('progressText').textContent=message||'Preparing your preview…';document.getElementById('startTryon').disabled=value;document.getElementById('startTryon').style.opacity=value?'.55':'1'}
function setError(message){document.getElementById('tryonError').textContent=message||''}
async function errorFrom(response){try{return (await response.json()).detail||'Try-on request failed ('+response.status+').'}catch{return 'Try-on request failed ('+response.status+').'}}
async function makeGarmentUpload(product){
 const response=await fetch(product.image);if(!response.ok)throw new Error('Could not load this product photo.');
 const sourceBlob=await response.blob();
 if(!product.image.toLowerCase().endsWith('.svg'))return new File([sourceBlob],product.id+'.'+(sourceBlob.type==='image/png'?'png':'jpg'),{type:sourceBlob.type||'image/jpeg'});
 const sourceUrl=URL.createObjectURL(sourceBlob);
 try{
  const image=new Image();image.src=sourceUrl;await image.decode();
  const canvas=document.createElement('canvas');canvas.width=image.naturalWidth||480;canvas.height=image.naturalHeight||600;
  canvas.getContext('2d').drawImage(image,0,0,canvas.width,canvas.height);
  const png=await new Promise((resolve,reject)=>canvas.toBlob(blob=>blob?resolve(blob):reject(new Error('Could not prepare this product image.')),'image/png'));
  return new File([png],product.id+'.png',{type:'image/png'});
 }finally{URL.revokeObjectURL(sourceUrl)}
}
function openTryon(p,size){
 selectedProduct=p;selectedTryonSize=size||p.sizes[0];activeWorkspaceId='';setError('');setBusy(false);
 document.getElementById('tryonTitle').textContent='See '+p.name+' on you.';
 document.getElementById('tryonProductImage').src=p.image;document.getElementById('tryonProductImage').alt=p.name;
 document.getElementById('tryonResult').hidden=true;document.getElementById('resultImage').removeAttribute('src');
 document.getElementById('consentCheck').checked=false;document.getElementById('personPhoto').value='';
 document.getElementById('startTryon').textContent='Create my preview →';document.getElementById('personPreview').hidden=true;
 if(personObjectUrl)URL.revokeObjectURL(personObjectUrl);personObjectUrl='';
 document.getElementById('tryonDialog').showModal();
}
function cleanPreview(){
 if(activeJobId){const id=activeJobId;activeJobId='';fetch(API+'/jobs/'+encodeURIComponent(id),{method:'DELETE',credentials:'include',headers:activeWorkspaceId?{'X-Organization-Id':activeWorkspaceId}:{}}).catch(()=>{})}
 if(resultObjectUrl)URL.revokeObjectURL(resultObjectUrl);if(personObjectUrl)URL.revokeObjectURL(personObjectUrl);resultObjectUrl='';personObjectUrl='';
}
async function startTryon(){
 const person=document.getElementById('personPhoto').files[0];
 if(!person){setError('Choose a clear photo of yourself first.');return}
 if(!document.getElementById('consentCheck').checked){setError('Please give consent before your photo is processed.');return}
 setError('');setBusy(true,'Checking your TryFit BD sign-in…');
 try{
  const me=await fetch(API+'/auth/me',{credentials:'include',cache:'no-store'});
  if(!me.ok)throw new Error('Sign in with a verified TryFit BD account first. Use the sign-in link below, then return here.');
  const session=await me.json(),workspace=(session.workspaces||[]).find(w=>w.kind==='customer')||(session.workspaces||[])[0];
  if(!workspace)throw new Error('Your TryFit BD account has no fitting-room workspace.');
  activeWorkspaceId=workspace.id;setBusy(true,'Sending the photos securely…');
  const garment=await makeGarmentUpload(selectedProduct);
  const form=new FormData();form.set('consent','true');form.set('category','upper');form.set('person_image',person);form.set('garment_image',garment);
  const createdResponse=await fetch(API+'/jobs',{method:'POST',credentials:'include',headers:{'X-Organization-Id':activeWorkspaceId},body:form});
  if(!createdResponse.ok)throw new Error(await errorFrom(createdResponse));
  activeJobId=(await createdResponse.json()).job_id;let job;
  for(let n=0;n<700;n++){setBusy(true,n?'Creating your preview…':'Preparing the fitting room…');await new Promise(resolve=>setTimeout(resolve,1200));
   const response=await fetch(API+'/jobs/'+encodeURIComponent(activeJobId),{credentials:'include',cache:'no-store',headers:{'X-Organization-Id':activeWorkspaceId}});
   if(!response.ok)throw new Error(await errorFrom(response));job=await response.json();if(job.status==='done')break;if(job.status==='failed')throw new Error(job.error_message||'Try-on generation failed. Please try another photo.');
  }
  if(!job||job.status!=='done')throw new Error('The preview took too long. Please try again.');
  setBusy(true,'Loading your preview…');const response=await fetch(API+'/jobs/'+encodeURIComponent(activeJobId)+'/result',{credentials:'include',cache:'no-store',headers:{'X-Organization-Id':activeWorkspaceId}});
  if(!response.ok)throw new Error(await errorFrom(response));resultObjectUrl=URL.createObjectURL(await response.blob());
  document.getElementById('resultImage').src=resultObjectUrl;document.getElementById('tryonResult').hidden=false;document.getElementById('startTryon').textContent='Add this piece to my bag →';setBusy(false);
 }catch(error){setBusy(false);setError(error instanceof Error?error.message:'Could not connect to TryFit BD.')}
}
function checkBackend(){
 const status=document.getElementById('apiStatus');
 fetch(API+'/health',{cache:'no-store'}).then(r=>r.ok?r.json():Promise.reject()).then(info=>{status.classList.add('online');status.classList.remove('offline');status.innerHTML='<i></i>'+(info.model_configured?'TryFit ready':'TryFit connected · model off')}).catch(()=>{status.classList.add('offline');status.innerHTML='<i></i>TryFit offline'});
}
document.addEventListener('click',event=>{
 const filter=event.target.closest('[data-category]');if(filter){category=filter.dataset.category;document.querySelectorAll('.filter').forEach(b=>b.classList.toggle('active',b===filter));renderProducts();return}
 const productLink=event.target.closest('[data-open-product]');if(productLink){openProduct(productLink.dataset.openProduct);return}
 const tryButton=event.target.closest('[data-try]');if(tryButton){openTryon(products.find(p=>p.id===tryButton.dataset.try),sizeFrom(tryButton));return}
 const add=event.target.closest('[data-add]');if(add){addToCart(add.dataset.add,sizeFrom(add));return}
 const quantity=event.target.closest('[data-quantity]');if(quantity){const item=cart.find(i=>i.key===quantity.dataset.quantity);if(item){item.qty+=Number(quantity.dataset.change);if(item.qty<1)cart=cart.filter(i=>i!==item);renderCart()}return}
 const remove=event.target.closest('[data-remove]');if(remove){cart=cart.filter(i=>i.key!==remove.dataset.remove);renderCart()}
});
window.addEventListener('hashchange',renderRoute);
document.getElementById('openCart').addEventListener('click',()=>setCart(true));document.getElementById('closeCart').addEventListener('click',()=>setCart(false));document.getElementById('scrim').addEventListener('click',()=>setCart(false));
document.getElementById('closeTryon').addEventListener('click',()=>document.getElementById('tryonDialog').close());document.getElementById('tryonDialog').addEventListener('close',()=>{cleanPreview();setBusy(false)});
document.getElementById('personUpload').addEventListener('click',()=>document.getElementById('personPhoto').click());
document.getElementById('personPhoto').addEventListener('change',event=>{const file=event.target.files[0];if(personObjectUrl)URL.revokeObjectURL(personObjectUrl);personObjectUrl='';if(!file){document.getElementById('personPreview').hidden=true;return}if(!['image/jpeg','image/png'].includes(file.type)){setError('Please choose a JPG or PNG photo.');event.target.value='';return}personObjectUrl=URL.createObjectURL(file);const preview=document.getElementById('personPreview');preview.src=personObjectUrl;preview.hidden=false;setError('')});
document.getElementById('startTryon').addEventListener('click',async()=>{if(document.getElementById('tryonResult').hidden)await startTryon();else{addToCart(selectedProduct.id,selectedTryonSize);document.getElementById('tryonDialog').close()}});
document.getElementById('checkoutButton').addEventListener('click',()=>{if(!cart.length){notify('Your bag is empty');return}setCart(false);const count=cart.reduce((s,i)=>s+i.qty,0),total=cart.reduce((s,i)=>s+products.find(p=>p.id===i.id).price*i.qty,0);document.getElementById('orderItemSummary').textContent=count+' item'+(count===1?'':'s')+' · delivery calculated later';document.getElementById('orderTotal').textContent=money(total);document.getElementById('checkoutDialog').showModal()});
document.getElementById('closeCheckout').addEventListener('click',()=>document.getElementById('checkoutDialog').close());
document.getElementById('orderForm').addEventListener('submit',event=>{event.preventDefault();if(!cart.length)return;const form=new FormData(event.currentTarget),total=cart.reduce((s,i)=>s+products.find(p=>p.id===i.id).price*i.qty,0),orderId='KP-'+Math.random().toString(36).slice(2,8).toUpperCase();const order={orderId,createdAt:new Date().toISOString(),customer:{name:form.get('name'),phone:form.get('phone'),email:form.get('email'),address:form.get('address')},items:cart.map(i=>({...i})),total,payment:'Cash on delivery (demo)'};const orders=JSON.parse(localStorage.getItem('kaporsha-demo-orders')||'[]');orders.unshift(order);localStorage.setItem('kaporsha-demo-orders',JSON.stringify(orders));cart=[];renderCart();event.currentTarget.reset();document.getElementById('checkoutDialog').close();document.getElementById('successMessage').textContent='Thanks, '+order.customer.name+'. Demo order '+orderId+' is saved in this browser.';document.getElementById('successDialog').showModal()});
document.getElementById('continueShopping').addEventListener('click',()=>document.getElementById('successDialog').close());
document.getElementById('newsletterForm').addEventListener('submit',event=>{event.preventDefault();event.currentTarget.reset();notify('Thanks for joining Kaporsha.')});
document.addEventListener('keydown',event=>{if(event.key==='Escape')setCart(false)});
document.getElementById('year').textContent=new Date().getFullYear();renderProducts();renderCart();renderRoute();checkBackend();



