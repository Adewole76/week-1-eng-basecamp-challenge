'use strict'
const sideBarOn = document.querySelector('.hamburger-menu');
console.log(sideBarOn);
const sideBarOff = document.querySelector('.close-btn');
console.log(sideBarOff)
const sideBar = document.querySelector('.sidebar')
const overLay = document.querySelector('.overlay')

sideBarOn.addEventListener('click', function(){
sideBar.classList.add('active');
overLay.classList.remove('hidden')
});
sideBarOff.addEventListener('click', function(){
sideBar.classList.remove('active');
overLay.classList.add('hidden')
})
overLay.addEventListener('click', function(){
    sideBar.classList.remove('active');
overLay.classList.add('hidden')
})