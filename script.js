export function thriceClick(element, callback){
    let count=0;
    element.addEventListener('click',()=>{
        count++;
        setTimeout(()=>{
            count=0;
        },1000)
        if(count==3){
            callback();
        }
    })
}

