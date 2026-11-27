
//No tiene porqué ser seguido
setTimeout(()=>console.log(1),3000)
setTimeout(()=>console.log(2),3000)
setTimeout(()=>console.log(3),3000)
//Es seguido 100%
setTimeout(()=>{
    console.log(1)
    setTimeout(()=>{
        console.log(2)
            setTimeout(()=>console.log(3),3000*Math.random())
        },3000*Math.random())
    },3000*Math.random())

