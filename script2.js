const button = document.getElementById('mybutton')
const output = document.getElementById('b')
button.addEventListener("click",function(){
    output.innerHTML = "Button was clicked"
    output.style.color='blue'
})
button.addEventListener("mouseover",function(){
    output.innerHTML = "mouse is over the button"
    output.style.color = "yellow"
})
button.addEventListener("mouseout",function(){
    output.innerHTML = "mouse left the button"
    output.style.color = "green"
})