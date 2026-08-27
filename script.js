const navbar=document.querySelector(".navbar");
const menuToggle=document.querySelector(".menu-toggle");
const navLinks=document.querySelector(".nav-links");

window.addEventListener("scroll",()=>navbar.classList.toggle("scrolled",window.scrollY>30));

menuToggle.addEventListener("click",()=>{
  const open=navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded",String(open));
});

document.querySelectorAll(".nav-links a").forEach(link=>{
  link.addEventListener("click",()=>{
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded","false");
  });
});

const observer=new IntersectionObserver(entries=>{
  entries.forEach(entry=>{
    if(entry.isIntersecting){
      entry.target.classList.add("active");
      observer.unobserve(entry.target);
    }
  });
},{threshold:.14});

document.querySelectorAll(".reveal").forEach((element,index)=>{
  element.style.transitionDelay=`${Math.min(index*45,250)}ms`;
  observer.observe(element);
});

document.getElementById("year").textContent=new Date().getFullYear();
