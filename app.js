document.addEventListener("DOMContentLoaded", () => {

const menuBtn = document.querySelector(".menu-btn");
const navMenu = document.querySelector(".nav-menu");

if(menuBtn && navMenu){
    menuBtn.addEventListener("click", () => {
        navMenu.classList.toggle("active");
        menuBtn.innerHTML = navMenu.classList.contains("active") ? "✕" : "☰";
    });
}

document.querySelectorAll(".nav-menu a").forEach(a=>{
    a.addEventListener("click",()=>{
        navMenu.classList.remove("active");
        menuBtn.innerHTML="☰";
    });
});

// fade animation
const observer = new IntersectionObserver(entries=>{
    entries.forEach(e=>{
        if(e.isIntersecting){
            e.target.classList.add("show");
            observer.unobserve(e.target);
        }
    });
},{threshold:0.15});

document.querySelectorAll(".fade-up").forEach(el=>{
    observer.observe(el);
});

// scroll top
const btn=document.createElement("button");
btn.innerHTML="↑";
btn.style="position:fixed;right:20px;bottom:20px;width:50px;height:50px;border-radius:50%;background:#3b82f6;color:#fff;border:none;display:none;z-index:999;";
document.body.appendChild(btn);

window.addEventListener("scroll",()=>{
    btn.style.display=window.scrollY>500?"block":"none";
});

btn.onclick=()=>window.scrollTo({top:0,behavior:"smooth"});

});