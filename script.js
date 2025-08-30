/*Evento para mudar a cor quando o cursor do mouse estiver sobre o link */

let link1 = document.querySelector("#link1");
link1.style.color="black";
let clicado=false;
link1.addEventListener("mouseover",e =>{
    if(clicado=false);
    link1.style.color="blue";

});

let link2 = document.querySelector("#link2");
link2.style.color="black";
link2.addEventListener("mouseover",e =>{
    if(clicado=false);
    link2.style.color="blue";
});

let link3 = document.querySelector("#link3");
link3.style.color="black";
link3.addEventListener("mouseover",e =>{
    if(clicado=false);
    link3.style.color="blue";
      
});
let link4 = document.querySelector("#link4");
link4.style.color="black";
link4.addEventListener("mouseover",e =>{
    if(clicado=false);
    link4.style.color="blue";
   
});
/*Evento para mudar a cor quando o cursor do mouse não estiver mais sob o link */

link1.addEventListener("mouseout",e =>{
    link1.style.color="black";   
});

link2.addEventListener("mouseout",e =>{
    link2.style.color="black";   
});

link3.addEventListener("mouseout",e =>{
    link3.style.color="black";   
});

link4.addEventListener("mouseout",e =>{
    link4.style.color="black";   
});