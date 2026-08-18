const reviews=[
 {name:'Екатерина Киселева',date:'28 мая 2025',text:'Огромная благодарность Тимуру, замечательный доктор. Лечение прошло безболезненно и быстро, советую!'},
 {name:'Кирилл Антонов',date:'27 июля 2024',text:'Отличная стоматология! Врач всегда приветлив, выслушает и подскажет, что и в каком порядке лечить. В кабинете и на ресепшене чисто.'},
 {name:'Денис Д.',date:'22 октября 2023',text:'Очень чуткий и аккуратный стоматолог, человеческое отношение и профессионализм. Теперь планирую лечить зубы только здесь.'},
 {name:'Наталья',date:'26 марта 2023',text:'Вы не просто помогли в сложной ситуации — вы вернули качество полноценной жизни. Спасибо вам огромное!'},
 {name:'Эл К.',date:'6 сентября 2023',text:'Отличная стоматология, врачи грамотные и отзывчивые, приятные цены и качество.'}
];
let reviewIndex=0;const reviewText=document.querySelector('.review-text'),reviewName=document.querySelector('.review-name'),reviewDate=document.querySelector('.review-date'),reviewCount=document.querySelector('.review-count');
function renderReview(){const r=reviews[reviewIndex];reviewText.textContent=r.text;reviewName.textContent=r.name;reviewDate.textContent=r.date;reviewCount.textContent=`${String(reviewIndex+1).padStart(2,'0')} / ${String(reviews.length).padStart(2,'0')}`}
document.querySelector('.review-prev').onclick=()=>{reviewIndex=(reviewIndex-1+reviews.length)%reviews.length;renderReview()};document.querySelector('.review-next').onclick=()=>{reviewIndex=(reviewIndex+1)%reviews.length;renderReview()};renderReview();

const menuBtn=document.querySelector('.menu-btn'),nav=document.querySelector('.nav');menuBtn.onclick=()=>{nav.classList.toggle('open');menuBtn.textContent=nav.classList.contains('open')?'×':'☰'};nav.onclick=()=>{nav.classList.remove('open');menuBtn.textContent='☰'};

document.querySelectorAll('.faq-list article').forEach(article=>article.querySelector('button').onclick=()=>{document.querySelectorAll('.faq-list article').forEach(other=>{if(other!==article){other.classList.remove('active');other.querySelector('b').textContent='+'}});article.classList.toggle('active');article.querySelector('b').textContent=article.classList.contains('active')?'−':'+'});

const photos=['clinic-02.webp','clinic-06.webp','clinic-03.webp','clinic-07.webp','clinic-01.webp','clinic-04.webp','clinic-05.webp'];const modal=document.querySelector('.lightbox'),modalImg=modal.querySelector('img'),modalCount=modal.querySelector('span');let photoIndex=0;
function showPhoto(i){photoIndex=(i+photos.length)%photos.length;modalImg.src=`assets/images/${photos[photoIndex]}`;modalCount.textContent=`${photoIndex+1} / ${photos.length}`}
function openPhoto(i){showPhoto(i);modal.showModal()}
document.querySelectorAll('[data-photo]').forEach(el=>el.onclick=()=>openPhoto(Number(el.dataset.photo)));document.querySelector('.gallery-open').onclick=()=>openPhoto(0);document.querySelector('.light-close').onclick=()=>modal.close();document.querySelector('.light-prev').onclick=()=>showPhoto(photoIndex-1);document.querySelector('.light-next').onclick=()=>showPhoto(photoIndex+1);modal.onclick=e=>{if(e.target===modal)modal.close()};document.addEventListener('keydown',e=>{if(!modal.open)return;if(e.key==='ArrowLeft')showPhoto(photoIndex-1);if(e.key==='ArrowRight')showPhoto(photoIndex+1)});
