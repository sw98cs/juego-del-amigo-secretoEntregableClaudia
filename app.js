// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.

let nombresAmigos = []; //Se crea el array para almacenar los nombres ingresados


//1. Agregar nombres: Los usuarios escribirán el nombre de un amigo en un campo de texto y 
// lo agregarán a una lista visible al hacer clic en "Adicionar".
//2. Validar entrada: Si el campo de texto está vacío, el programa mostrará 
// una alerta pidiendo un nombre válido.


function agregarNombre (){
    let nombre = document.getElementById("amigo"); //Se agrega el nombre
    let valor = (nombre.value || "").trim();

if (!valor){
        alert ('Por favor, inserte un nombre valido'); //Lanza alerta si hay un error
        return;
    }

nombresAmigos.push(valor); //Agrega el nombre a la lista
nombre.value = "";
renderLista(); //Aqui se agrega la lista del punto 3

}

//3. Visualizar la lista: Los nombres ingresados aparecerán en una lista debajo del campo de entrada.
//a. Obtener el elemento de la lista: 
function renderLista(){
    let lista = document.getElementById('listaAmigos');
    if (!lista) return;
    //b. Limpiar la lista existente: 
    lista.innerHTML = "";
    //c.Iterar sobre el arreglo.
    for (let i = 0; i < nombresAmigos.length; i++){
        let amigo = nombresAmigos[i];
    //d. Agregar elementos a la lista
    let li = document.createElement('li');
    li.textContent = amigo;
    lista.appendChild(li);
    }
}
//4. Sorteo aleatorio: Al hacer clic en el botón "Sortear Amigo", se seleccionará aleatoriamente un nombre de 
// la lista y se mostrará en la página.

//a. Validar si hay amigos disponibles.
function sortearAmigo(){
    if (nombresAmigos.length === 0){
        alert('Primedo agrega al menos un nombre');
        return;
    }

    //b. agregar un indice aleatorio
    let indice = Math.floor(Math.random() * nombresAmigos.length);
    //c. Obtener el nombre sorteado.
    let ganador = nombresAmigos[indice];
    //d. Mostrar el resultado
    let resultadoEl = document.getElementById('resultado');
    resultadoEl.innerHTML = `Felicidades, tu amigo secreto es <strong>${ganador}</strong>`;
}

