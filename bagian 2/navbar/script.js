let search = document.querySelector('#search input');
let searchBtn = document.querySelector('#search i');
let toggle = document.getElementById('toggle');
let toggleContain = document.getElementById('toggleContainer');
let icon = document.querySelector('#toggle i');
let navbar = document.querySelector('.navbar');
let searchicon = document.querySelector('.fa-magnifying-glass');
let allIcon = document.querySelectorAll('.navbar-item i');
let navItem = document.querySelector('.navbar-item ul')
let productBtn = document.getElementById('BTNproduct');
let actBtn = document.getElementById('BTNact');
let productDiplay = document.querySelector('.box-option-product');
let actDispay = document.querySelector('.box-option-act');
let searchinput = document.querySelector('.search input');
let hmbrgrMenu = document.getElementById('menu');
searchBtn.addEventListener('click' , function(){
    search.classList.toggle('active')
})
toggle.addEventListener('click' , function(){
    toggleContain.classList.toggle('dark')
    toggle.classList.toggle('moon')
    icon.classList.toggle('fa-moon')
    document.body.classList.toggle('darkMode')
    navbar.classList.toggle('navbardark')
    for(var i = 0 ; i < allIcon.length;i++){
        allIcon[i].classList.toggle('iconItem')
    }
    searchicon.classList.toggle('iconS')
    productDiplay.classList.toggle('hitam')
    actDispay.classList.toggle('hitam')
    searchinput.classList.toggle('gelap')
    navItem.classList.toggle('item-dark')
})
productBtn.addEventListener('click' , function(){
    productDiplay.classList.toggle('muncul')
    this.classList.toggle('fa-angle-down')
    this.classList.toggle('fa-angle-up')
})
actBtn.addEventListener('click' , function(){
    actDispay.classList.toggle('muncul')
    this.classList.toggle('fa-angle-down')
    this.classList.toggle('fa-angle-up')
})
hmbrgrMenu.addEventListener('click' , function(){
    navItem.classList.toggle('flex')
    if(navItem.classList.contains('flex') === false){
        productDiplay.classList.remove('muncul')
        actDispay.classList.remove('muncul')
        actBtn.classList.remove('fa-angle-up')
        actBtn.classList.toggle('fa-angle-down')
        productBtn.classList.remove('fa-angle-up')
        productBtn.classList.toggle('fa-angle-down')
    }
})

