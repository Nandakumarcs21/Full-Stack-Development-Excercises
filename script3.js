function myfunction(message){
    document.getElementById("result").innerText=message  
}
document.getElementById('myButton1').addEventListener('click',function(){
    myfunction("Button 1 was Clicked")
})
document.getElementById('myButton2').addEventListener('click',function(){
    myfunction('Button 2 was Clicked')
})
document.getElementById('myButton3').addEventListener('click',function(){
    myfunction('Button 3 was Clicked')
})
