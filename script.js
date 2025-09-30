function add(){
    let num1=document.getElementById("val1").value;
    let num2= document.getElementById("val2").value;
    let result = parseInt(num1)+parseInt(num2);
    document.getElementById("res").value=result;
}
function sub(){
    let num1=document.getElementById("val1").value;
    let num2= document.getElementById("val2").value;
    let result = parseInt(num1)-parseInt(num2);
    document.getElementById("res").value=result;
}
function mul(){
    let num1=document.getElementById("val1").value;
    let num2= document.getElementById("val2").value;
    let result = parseInt(num1)*parseInt(num2);
    document.getElementById("res").value=result;
}
function div(){
    let num1=document.getElementById("val1").value;
    let num2= document.getElementById("val2").value;
    let result = parseInt(num1)/parseInt(num2);
    document.getElementById("res").value=result;
}



function clearAll(){
   
    document.getElementById("val1").value = "";
    document.getElementById("val2").value = "";
    document.getElementById("res").value = "";
}
