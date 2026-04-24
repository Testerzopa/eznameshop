let slides = document.querySelectorAll(".slide")
let dotbox = document.querySelector(".slide-dot")
let index = 0

slides.forEach((slide,i)=>{
    let dot = document.createElement("div")
    dot.classList.add("dot")
    
    if(i===0){
        dot.classList.add("active")
    }

    dot.onclick = function(){
        showPic(i)
    }

    dotbox.appendChild(dot)
})

let dots = document.querySelectorAll(".dot")

function showPic(i){
    slides.forEach(slide=>{
        slide.classList.remove("active")
    })

    dots.forEach(dot=>{
        dot.classList.remove("active")
    })

    slides[i].classList.add("active")
    dots[i].classList.add("active")
    index = i;
}