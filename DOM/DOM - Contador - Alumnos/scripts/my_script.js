
const $d=document,
    $buttons = $d.querySelector('#button-contenedor'),
    $minus = $d.querySelector('minus'),
    $plus = $d.querySelector('plus'),
    $reset = $d.querySelector('reset')

const $valor = $d.querySelector('valor')

function buttonsEvent(){
$minus.addEventListener("click", ev=>{
    
    let id = ev.target.id
    if(id){
        return $valor = $valor-1
    }
})

$plus.addEventListener("click",ev=>{

    let id = ev.target.id
    if(id){
        $valor++
    }
})

$reset.addEventListener("click", ev=>{
    if(id){
        $valor=0
    }
})
}

buttonsEvent()

