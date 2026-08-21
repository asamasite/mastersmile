// Отзывы теперь лежат прямо в разметке (три карточки в index.html) — слайдер не нужен.
// Ещё два реальных отзыва с Яндекс Карт, если понадобятся:
// Наталья, 26 марта 2023 — «Вы не просто помогли в сложной ситуации — вы вернули качество полноценной жизни. Спасибо вам огромное!»
// Эл К., 6 сентября 2023 — «Отличная стоматология, врачи грамотные и отзывчивые, приятные цены и качество.»

const menuBtn=document.querySelector('.menu-btn'),nav=document.querySelector('.nav');menuBtn.onclick=()=>{nav.classList.toggle('open');menuBtn.textContent=nav.classList.contains('open')?'×':'☰'};nav.onclick=()=>{nav.classList.remove('open');menuBtn.textContent='☰'};

document.querySelectorAll('.faq-list article').forEach(article=>article.querySelector('button').onclick=()=>{document.querySelectorAll('.faq-list article').forEach(other=>{if(other!==article){other.classList.remove('active');other.querySelector('b').textContent='+'}});article.classList.toggle('active');article.querySelector('b').textContent=article.classList.contains('active')?'−':'+'});

const photos=['dental-room.jpg','treatment.jpg','consultation.jpg'];const modal=document.querySelector('.lightbox'),modalImg=modal.querySelector('img'),modalCount=modal.querySelector('span');let photoIndex=0;
function showPhoto(i){photoIndex=(i+photos.length)%photos.length;modalImg.src=`assets/images/${photos[photoIndex]}`;modalCount.textContent=`${photoIndex+1} / ${photos.length}`}
function openPhoto(i){showPhoto(i);modal.showModal()}
document.querySelectorAll('[data-photo]').forEach(el=>el.onclick=()=>openPhoto(Number(el.dataset.photo)));document.querySelector('.gallery-open').onclick=()=>openPhoto(0);document.querySelector('.light-close').onclick=()=>modal.close();document.querySelector('.light-prev').onclick=()=>showPhoto(photoIndex-1);document.querySelector('.light-next').onclick=()=>showPhoto(photoIndex+1);modal.onclick=e=>{if(e.target===modal)modal.close()};document.addEventListener('keydown',e=>{if(!modal.open)return;if(e.key==='ArrowLeft')showPhoto(photoIndex-1);if(e.key==='ArrowRight')showPhoto(photoIndex+1)});
