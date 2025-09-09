const a = document.getElementById('a')
a.style.color='blue'
const b = document.getElementsByName('b')
for(let i = 0;i<b.length;i++){
    b[i].style.fontWeight="bold"
}
const paragraphs = document.getElementsByTagName("p")
paragraphs[0].style.backgroundColor='yellow'
const firstpara = document.querySelector('.b')
firstpara.innerText=`updated using queryselector`
const allparas = document.querySelectorAll('.b')
allparas.forEach((p,index)=>{
    p.innerText+=`(para${index+1})`
})
console.log("heading",a)
console.log("description",b)
console.log("paragraph",paragraphs)
console.log("first Description",firstpara)
console.log("All Description",allparas)