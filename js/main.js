var swichtoggle=document.getElementById("swichtoggle");

var basicprice=document.getElementById("basicprice");
var proprice=document.getElementById("proprice");
var masterprice=document.getElementById("masterprice");

swichtoggle.addEventListener("change", ()=> {
  if(swichtoggle.checked){
    basicprice.textContent="$19.99";
    proprice.textContent="$24.99";
    masterprice.textContent="$49.99";
  } else {
    basicprice.textContent="$199.99";
    proprice.textContent="$249.99";
    masterprice.textContent="$349.99";
  }
})