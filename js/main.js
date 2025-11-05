
const galleryData = [
  {id:1,cat:'normal', src:'https://commons.wikimedia.org/wiki/Special:FilePath/Fundus_photograph_of_normal_right_eye.jpg', ar:'قاع عين طبيعي - يمين', en:'Normal fundus (right eye)', srcPage:'https://commons.wikimedia.org/wiki/File:Fundus_photograph_of_normal_right_eye.jpg'},
  {id:2,cat:'normal', src:'https://commons.wikimedia.org/wiki/Special:FilePath/Fundus_photograph_of_normal_left_eye.jpg', ar:'قاع عين طبيعي - يسار', en:'Normal fundus (left eye)', srcPage:'https://commons.wikimedia.org/wiki/File:Fundus_photograph_of_normal_left_eye.jpg'},
  {id:3,cat:'dry', src:'https://commons.wikimedia.org/wiki/Special:FilePath/Macular_Soft_Drusen.jpg', ar:'Drusen - ترسبات في التنكس الجاف', en:'Soft drusen in Dry AMD', srcPage:'https://commons.wikimedia.org/wiki/File:Macular_Soft_Drusen.jpg'},
  {id:4,cat:'dry', src:'https://commons.wikimedia.org/wiki/Special:FilePath/Macular_hard_drusen.png', ar:'Drusen قاسية', en:'Hard drusen', srcPage:'https://commons.wikimedia.org/wiki/File:Macular_hard_drusen.png'},
  {id:5,cat:'dry', src:'https://commons.wikimedia.org/wiki/Special:FilePath/Illustration_of_Dry_AMD_(48608255362).jpg', ar:'رسم توضيحي للتنكس الجاف (NIH)', en:'Dry AMD illustration (NIH)', srcPage:'https://commons.wikimedia.org/wiki/File:Illustration_of_Dry_AMD_(48608255362).jpg'},
  {id:6,cat:'wet', src:'https://commons.wikimedia.org/wiki/Special:FilePath/Macular_Degeneration.png', ar:'تنكس بقعي رطب - أوعية دموية وتسرب', en:'Wet AMD - neovascularization', srcPage:'https://commons.wikimedia.org/wiki/File:Macular_Degeneration.png'},
  {id:7,cat:'wet', src:'https://commons.wikimedia.org/wiki/Special:FilePath/Fundus_geographic_atrophy.jpg', ar:'ضمور بقعي موضعي - حالة متقدمة', en:'Geographic atrophy (advanced AMD)', srcPage:'https://commons.wikimedia.org/wiki/File:Fundus_geographic_atrophy.jpg'},
  {id:8,cat:'oct', src:'https://commons.wikimedia.org/wiki/Special:FilePath/Optical_coherence_tomography_of_human_retina.gif', ar:'صورة OCT - مقطع شبكي', en:'OCT image (cross-section)', srcPage:'https://commons.wikimedia.org/wiki/File:Optical_coherence_tomography_of_human_retina.gif'},
  {id:9,cat:'oct', src:'https://commons.wikimedia.org/wiki/Special:FilePath/SD-OCT_Macula_Cross-Section.png', ar:'OCT - مقطع البقعة', en:'SD-OCT macula cross-section', srcPage:'https://commons.wikimedia.org/wiki/File:SD-OCT_Macula_Cross-Section.png'},
  {id:10,cat:'oct', src:'https://commons.wikimedia.org/wiki/Special:FilePath/Macula_Histology_OCT.jpg', ar:'OCT مع هيستولوجي البقعة', en:'Macula histology / OCT', srcPage:'https://commons.wikimedia.org/wiki/File:Macula_Histology_OCT.jpg'},
  {id:11,cat:'treatment', src:'https://commons.wikimedia.org/wiki/Special:FilePath/Intravitreal_treatment.jpg', ar:'شرح موضع الحقن داخل الجسم الزجاجي (Anti-VEGF)', en:'Intravitreal injection illustration', srcPage:'https://commons.wikimedia.org/wiki/File:Intravitreal_treatment.jpg'},
  {id:12,cat:'treatment', src:'https://commons.wikimedia.org/wiki/Special:FilePath/Amsler_grid_-_age-related_macular_degeneration_EC04.JPG', ar:'شبكة Amsler - اختبار التشوه', en:'Amsler grid example', srcPage:'https://commons.wikimedia.org/wiki/File:Amsler_grid_-_age-related_macular_degeneration_EC04.JPG'}
];

let lang = 'ar';
const grid = document.getElementById('grid');
const searchInput = document.getElementById('searchInput');
const filterSelect = document.getElementById('filterSelect');
const langBtn = document.getElementById('langBtn');
const pdfBtn = document.getElementById('pdfBtn');
const themeBtn = document.getElementById('themeBtn');

if(langBtn) langBtn.addEventListener('click', ()=>{ lang = (lang==='ar')?'en':'ar'; langBtn.textContent = (lang==='ar')?'English':'العربية'; renderGallery(); });
if(themeBtn) themeBtn.addEventListener('click', ()=>{ document.body.classList.toggle('dark'); });
if(pdfBtn) pdfBtn.addEventListener('click', generatePDF);
if(searchInput) searchInput.addEventListener('input', ()=> renderGallery());
if(filterSelect) filterSelect.addEventListener('change', ()=> renderGallery());

function showTab(key){
  if(filterSelect) filterSelect.value = (key==='all')?'all':key;
  renderGallery();
  window.scrollTo({top:document.getElementById('gallerySection').offsetTop-10, behavior:'smooth'});
}

function renderGallery(){
  const q = (searchInput && searchInput.value)? searchInput.value.trim().toLowerCase() : '';
  const cat = (filterSelect && filterSelect.value)? filterSelect.value : 'all';
  if(!grid) return;
  grid.innerHTML = '';
  const items = galleryData.filter(it=> (cat==='all' || it.cat===cat) && (it.ar.toLowerCase().includes(q) || it.en.toLowerCase().includes(q) || it.cat.includes(q)) );
  for(const it of items){
    const card = document.createElement('div'); card.className='card';
    card.innerHTML = `<img data-src="${it.src}" alt=""><div class="meta"><strong>${lang==='ar'?it.ar:it.en}</strong><small>${lang==='ar'?it.en:it.ar}</small><div style="margin-top:8px;display:flex;justify-content:space-between;align-items:center"><button class="btn" onclick="openLightbox('${encodeURIComponent(it.src)}','${encodeURIComponent(it.ar)}','${encodeURIComponent(it.en)}','${encodeURIComponent(it.srcPage)}')">${lang==='ar'?'تكبير':'Enlarge'}</button><a href="${it.srcPage}" target="_blank" rel="noopener noreferrer">${lang==='ar'?'المصدر / Source':'Source'}</a></div></div>`;
    grid.appendChild(card);
  }
  const imgs = document.querySelectorAll('img[data-src]');
  const obs = new IntersectionObserver((entries, observer)=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting){
        const img = entry.target;
        img.src = decodeURIComponent(img.getAttribute('data-src'));
        img.removeAttribute('data-src');
        observer.unobserve(img);
      }
    });
  },{rootMargin:'200px'});
  imgs.forEach(i=>obs.observe(i));
}

function openLightbox(img, ar, en, srcPage){
  const lb = document.getElementById('lightbox');
  const imgEl = document.getElementById('lightboxImg');
  if(imgEl) imgEl.src = decodeURIComponent(img);
  const cap = document.getElementById('lightboxCaption');
  if(cap) cap.innerHTML = (lang==='ar')? decodeURIComponent(ar) + '<br><em style="color:#555">'+ decodeURIComponent(en) + '</em>' : decodeURIComponent(en) + '<br><em style="color:#555">'+ decodeURIComponent(ar) + '</em>';
  const srcLink = document.getElementById('lightboxSource');
  const openNew = document.getElementById('lightboxOpen');
  if(srcLink) srcLink.href = decodeURIComponent(srcPage);
  if(openNew) openNew.href = decodeURIComponent(img);
  if(lb) lb.style.display = 'flex';
  window.scrollTo({top:0,behavior:'smooth'});
}

function closeLightbox(){ const imgEl=document.getElementById('lightboxImg'); if(imgEl) imgEl.src=''; const lb=document.getElementById('lightbox'); if(lb) lb.style.display='none'; }

function generatePDF(){ const { jsPDF } = window.jspdf; const doc = new jsPDF({unit:'pt', format:'a4'}); const title = (lang==='ar')? 'تقرير AMD' : 'AMD Gallery Report'; doc.setFontSize(18); doc.text(title,40,60); doc.setFontSize(12); const intro = (lang==='ar')? 'قائمة الصور وروابط مصادرها.' : 'List of images and source links.'; doc.text(intro,40,90); let y=120; const cats=['normal','dry','wet','oct','treatment']; for(const c of cats){ const items = galleryData.filter(i=>i.cat===c); if(items.length===0) continue; const catTitle = (lang==='ar')? (c==='normal'?'العين السليمة': c==='dry'?'التنكس الجاف': c==='wet'?'التنكس الرطب': c==='oct'?'صور OCT':'العلاج') : c; doc.setFontSize(14); doc.text(catTitle,40,y); y+=18; doc.setFontSize(10); for(const it of items){ const text = (lang==='ar')? it.ar + ' — ' + it.en : it.en + ' — ' + it.ar; const lines = doc.splitTextToSize(text,480); doc.text(lines,50,y); y += lines.length*12; doc.setTextColor(0,0,200); doc.textWithLink(it.srcPage,50,y,{url:it.srcPage}); doc.setTextColor(0,0,0); y+=14; if(y>720){ doc.addPage(); y=60; } } y+=8; } const filename = (lang==='ar')? 'تقرير_AMD_Interactive.pdf':'AMD_Interactive_Report.pdf'; doc.save(filename); }

document.addEventListener('DOMContentLoaded', ()=>{ renderGallery(); });
