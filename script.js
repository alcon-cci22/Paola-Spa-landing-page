


const els=document.querySelectorAll('.reveal');
const obs=new IntersectionObserver(e=>{
e.forEach(x=>{if(x.isIntersecting)x.target.classList.add('active')})
});
els.forEach(el=>obs.observe(el));


function toggleSocial(){document.getElementById('social').classList.toggle('active')}
function toggleMenu(){document.getElementById('mobileMenu').classList.toggle('active')}

/* FIX */
window.addEventListener('resize',()=>{
if(window.innerWidth>768){
document.getElementById('mobileMenu').classList.remove('active')
}
})

function toggleDark(){
document.body.classList.toggle('dark');
const icon=document.getElementById('darkIcon');
icon.classList.toggle('ri-sun-line');
icon.classList.toggle('ri-moon-line');
}

new Swiper('.swiper',{
  loop:true,
  autoplay:{delay:2500, disableOnInteraction:false},
  spaceBetween:20,
  grabCursor:true,
  slidesPerView:1,
  breakpoints:{
    768:{slidesPerView:2},
    1024:{slidesPerView:3}
  }
});

const swiperSection = document.querySelector('.reveal-swiper');

const swiperObserver = new IntersectionObserver(entries=>{
  entries.forEach(entry=>{
    if(entry.isIntersecting){
      swiperSection.classList.add('active');
      swiperObserver.unobserve(swiperSection); //  solo una vez
    }
  });
},{
  threshold:0.5, //  se activa cuando está 50% visible
});

swiperObserver.observe(swiperSection);

/* REVEAL GALERIA */
const galleryItems = document.querySelectorAll('.gallery-item');

const galleryObserver = new IntersectionObserver(entries=>{
  entries.forEach(entry=>{
    if(entry.isIntersecting){
      entry.target.classList.add('active');
    }
  });
},{
  threshold:.2
});

galleryItems.forEach(el=>{
  galleryObserver.observe(el);
});





