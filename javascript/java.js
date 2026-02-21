const btns    = document.getElementById('#btn-menu')
const nav = document.getElementById('.menu')

btns.addEventListener("click", () =>{
    nav.classList.toggle ("visible")
    document.body.classList.toggle('scroll-behevior')
})

// fermeture 
const liens = document.querySelectorAll('#menu a')
liens.forEach( lien =>{
    lien.addEventListener('click', () => {
        menu.classList.remove('visible')
        document.body.classlist.remove('scroll-behevior')
    })
})










// debut du filtre des image


const buttons = document.querySelectorAll(".lastest-works-btn-wrapper button")
const image = document.querySelectorAll(".lastest-works-image img")



buttons.forEach( button =>{
    button.addEventListener("click", () =>{
        const filter = button.getAttribute("data-filter")

        image.forEach( img =>{
            if( filter === "all"){
                img.classList.remove("hidden")
            }
            else{
                img.classList.toggle("hidden", !img.classList.contains(filter))
            }
        })
    })
} )







const carousel  = document.querySelector('.carousel')
const buttonss = document.querySelectorAll('.controls [data-index]')

buttonss.forEach(btn =>{
    btn.addEventListener('click',() =>{
        const index  = parseInt(btn.getAttribute( 'data-index'), 10) -1
        carousel.style.transform = `translateX'(-${index * 100}% )`

    })
})