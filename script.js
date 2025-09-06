let display=document.getElementById("display");
function append(value){
  if(display.innerText==='0'){
    display.innerText=value;
  }else{
  display.innerText+=value;
  }
}
function clearDisplay(){
  display.innerText= "0";
}
function del(){
  display.innerText=display.innerText.slice(0,-1) || "0";
}
function cal(){
  display.innerText=eval(display.innerText);
}

