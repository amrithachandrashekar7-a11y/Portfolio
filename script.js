function scrollToContact(){
document
.getElementById("contact")
.scrollIntoView({
behavior:"smooth"
});
}
document.querySelectorAll(".card").forEach(card=>{
card.addEventListener("mousemove",()=>{
card.style.transform="translateY(-12px) rotate(1deg)";
});

card.addEventListener("mouseleave",()=>{
card.style.transform="translateY(0)";
});
});

function showMessage(){
alert("Thanks for visiting my portfolio ✨");
}
document.querySelectorAll(".card").forEach(card=>{
card.addEventListener("dblclick",()=>{
card.innerHTML=
"<h3>🚀 Surprise!</h3><p>You discovered an interaction!</p>";
});
});