let sueldo=0,aumento,nuevoSueldo,acum=0,i=0,invalido=0;

while (sueldo!=-1){
    sueldo=Number(prompt("ingrese un sueldo"));
if((sueldo>0) && (sueldo<1000)){
    aumento=sueldo*0.15;
    nuevoSueldo=sueldo+aumento;
    acum=acum+nuevoSueldo;
    i++;
    alert("el aumento es de 15% Q"+aumento+"el nuevo sueldo es Q"+nuevoSueldo);
}else if (sueldo>=1000){
    aumento=sueldo*0.12;
    nuevoSueldo=sueldo+aumento;
    acum=acum+nuevoSueldo;
    i++;
    alert("el aumento es de 12% Q"+aumento+"el nuevo sueldo es Q" +nuevoSueldo);
}else{
    if(sueldo===-1){
        alert("orale");

    }else{
    alert("REVISE EL MONTO"); 
    invalido++;
    }

}
}
document.getElementById("respuesta").innerHTML="la suma de los nuevos sueldos es"+acum;
document.getElementById("contador").innerHTML="se ingresaron " +i+" sueldos. se encontraron "+ invalido + " sueldos invalidos";