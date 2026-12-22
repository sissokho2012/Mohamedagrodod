(function(){
var b=document.getElementById("mb"),n=document.getElementById("nav");
if(b&&n){b.addEventListener("click",function(){n.classList.toggle("on")})}
var r=document.querySelectorAll(".rv");
if(!("IntersectionObserver" in window)){r.forEach(function(x){x.classList.add("in")});return}
var io=new IntersectionObserver(function(a){a.forEach(function(x){if(x.isIntersecting){x.target.classList.add("in");io.unobserve(x.target)}})},{threshold:.08});
r.forEach(function(x){io.observe(x)});
})();
