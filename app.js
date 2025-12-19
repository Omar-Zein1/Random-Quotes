let txt=document.querySelector(".txt");
let copy=document.querySelector(".copy");
let refresh=document.querySelector(".refresh");
async function init(url) {
    let respons =await fetch(url);
    let quote=await respons.json();
    txt.textContent=`"${quote.quote}"`
}
init("https://dummyjson.com/quotes/random")
copy.onclick=()=>{
    navigator.clipboard.writeText(txt.textContent);
    copy.classList.remove("fa-regular")
    copy.classList.add("fa-solid")
    setTimeout(()=>{
        copy.classList.remove("fa-solid")
        copy.classList.add("fa-regular")
    },200)
}