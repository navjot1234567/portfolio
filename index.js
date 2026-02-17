let collapse = document.getElementById('collapse')

let nav = document.querySelectorAll('.navbar div')[0]

collapse.addEventListener('click',()=>{
    let coltext = collapse.innerText
    if(coltext == '='){
        collapse.innerText = 'x'
        nav.style.height = '200px'
    }else{
        collapse.innerText = '='
        nav.style.height = '0px'
    }
})