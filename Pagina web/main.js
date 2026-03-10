// ==========================
// SIMULADOR DE ARRAYS
// ==========================

let array = []
let score = 0

const arrayContainer = document.getElementById("arrayContainer")
const arrayInput = document.getElementById("arrayInput")
const arraySize = document.getElementById("arraySize")
const scoreBoard = document.getElementById("scoreBoard")
const message = document.getElementById("gameMessage")


// ==========================
// MOSTRAR ARRAY
// ==========================

function renderArray(){

arrayContainer.innerHTML=""

array.forEach((value,index)=>{

const box=document.createElement("div")
box.className="array-box"

const valueElement=document.createElement("div")
valueElement.className="array-value"
valueElement.textContent=value

const indexElement=document.createElement("div")
indexElement.className="array-index"
indexElement.textContent=index

box.appendChild(valueElement)
box.appendChild(indexElement)

arrayContainer.appendChild(box)

})

arraySize.textContent="Tamaño: "+array.length

}


// ==========================
// INSERTAR
// ==========================

function arrayInsert(){

const value=arrayInput.value

if(value===""){
alert("Ingresa un valor")
return
}

array.push(Number(value))

showMessage("Insertaste "+value+" usando PUSH()")

score+=5
updateScore()

arrayInput.value=""

renderArray()

}


// ==========================
// ELIMINAR
// ==========================

function arrayRemove(){

if(array.length===0){

alert("El array está vacío")
return

}

let removed=array.pop()

showMessage("Eliminaste "+removed+" usando POP()")

score+=5
updateScore()

renderArray()

}


// ==========================
// BUSQUEDA ANIMADA
// ==========================

async function arraySearch(){

const value=Number(arrayInput.value)

if(arrayInput.value===""){

alert("Ingresa un número para buscar")
return

}

const boxes=document.querySelectorAll(".array-box")

for(let i=0;i<boxes.length;i++){

boxes[i].classList.add("searching")

await sleep(500)

if(array[i]===value){

boxes[i].classList.remove("searching")
boxes[i].classList.add("found")

showMessage("Elemento encontrado en índice "+i)

score+=10
updateScore()

return

}

boxes[i].classList.remove("searching")

}

showMessage("Elemento no encontrado")

}


// ==========================
// LIMPIAR
// ==========================

function arrayClear(){

if(confirm("¿Reiniciar array?")){

array=[]

renderArray()

showMessage("Array reiniciado")

}

}


// ==========================
// RETO
// ==========================

function startChallenge(){

if(array.length===0){

alert("Primero agrega números al array")
return

}

let randomIndex=Math.floor(Math.random()*array.length)

let value=array[randomIndex]

let answer=prompt("¿En qué índice está el número "+value+" ?")

if(Number(answer)===randomIndex){

alert("Correcto")

score+=20

}else{

alert("Incorrecto, estaba en el índice "+randomIndex)

}

updateScore()

}


// ==========================
// MENSAJES
// ==========================

function showMessage(text){

message.textContent=text

}


// ==========================
// PUNTOS
// ==========================

function updateScore(){

scoreBoard.textContent="Puntos: "+score

}


// ==========================
// UTILIDAD
// ==========================

function sleep(ms){

return new Promise(resolve=>setTimeout(resolve,ms))

}


// ==========================
// INICIO
// ==========================

window.onload=function(){

renderArray()
updateScore()

}



//JUEGO DE LINKED LISTS

// ===============================
// VARIABLES DE LA LISTA
// ===============================

let lista = [];
let size = 0;


// ===============================
// OBTENER ELEMENTOS DEL DOM
// ===============================

const input = document.getElementById("listInput");
const container = document.getElementById("listContainer");
const sizeText = document.getElementById("listSize");


// ===============================
// ACTUALIZAR VISUALIZACIÓN
// ===============================

function renderList(){

    container.innerHTML = "";

    for(let i = 0; i < lista.length; i++){

        const nodo = document.createElement("div");
        nodo.className = "node";
        nodo.textContent = lista[i];

        container.appendChild(nodo);

        // agregar flecha si no es el último
        if(i < lista.length - 1){

            const arrow = document.createElement("span");
            arrow.className = "arrow";
            arrow.textContent = "→";

            container.appendChild(arrow);

        }

    }

    sizeText.textContent = "Nodos: " + lista.length;

}


// ===============================
// INSERTAR NODO
// ===============================

function listInsert(){

    const value = input.value;

    if(value === ""){
        alert("Ingresa un valor");
        return;
    }

    lista.push(Number(value));

    input.value = "";

    renderList();

}


// ===============================
// ELIMINAR NODO
// ===============================

function listDelete(){

    if(lista.length === 0){

        alert("La lista está vacía");
        return;

    }

    lista.pop();

    renderList();

}


// ===============================
// BUSCAR NODO
// ===============================

async function listSearch(){

    const value = Number(input.value);

    if(input.value === ""){
        alert("Ingresa un valor para buscar");
        return;
    }

    const nodes = document.querySelectorAll(".node");

    for(let i = 0; i < nodes.length; i++){

        nodes[i].classList.add("searching");

        await sleep(500);

        if(lista[i] === value){

            nodes[i].classList.remove("searching");
            nodes[i].classList.add("found");

            alert("Nodo encontrado en posición " + i);

            return;

        }

        nodes[i].classList.remove("searching");

    }

    alert("Nodo no encontrado");

}


// ===============================
// RECORRER LISTA
// ===============================

async function listTraverse(){

    const nodes = document.querySelectorAll(".node");

    for(let i = 0; i < nodes.length; i++){

        nodes[i].classList.add("traversing");

        await sleep(400);

        nodes[i].classList.remove("traversing");

    }

}


// ===============================
// LIMPIAR LISTA
// ===============================

function listClear(){

    lista = [];

    renderList();

}


// ===============================
// FUNCIÓN DE ESPERA
// ===============================

function sleep(ms){

    return new Promise(resolve => setTimeout(resolve, ms));

}




//JUEGO DE COLAS

// =====================
// ARRAY QUE REPRESENTA LA COLA
// =====================

let queue = [];


// =====================
// ELEMENTOS DEL DOM
// =====================

const queueInput = document.getElementById("queueInput");
const queueContainer = document.getElementById("queueContainer");
const queueSizeText = document.getElementById("queueSize");


// =====================
// RENDERIZAR COLA
// =====================

function renderQueue(){

    queueContainer.innerHTML = "";

    for(let i = 0; i < queue.length; i++){

        const box = document.createElement("div");
        box.className = "queueNode";
        box.textContent = queue[i];

        queueContainer.appendChild(box);

    }

    queueSizeText.textContent = "Elementos: " + queue.length;

}


// =====================
// ENQUEUE
// =====================

function enqueue(){

    const value = queueInput.value;

    if(value === ""){

        alert("Ingresa un valor");
        return;

    }

    queue.push(Number(value));

    queueInput.value = "";

    renderQueue();

}


// =====================
// DEQUEUE
// =====================

function dequeue(){

    if(queue.length === 0){

        alert("La cola está vacía");
        return;

    }

    queue.shift();

    renderQueue();

}


// =====================
// PEEK
// =====================

function peek(){

    if(queue.length === 0){

        alert("La cola está vacía");
        return;

    }

    const nodes = document.querySelectorAll(".queueNode");

    nodes[0].classList.add("frontNode");

    setTimeout(()=>{
        nodes[0].classList.remove("frontNode");
    },1000);

}


// =====================
// LIMPIAR
// =====================

function clearQueue(){

    queue = [];

    renderQueue();

}


//JUEGO DE PILAS

// =======================
// STACK
// =======================

let stack = [];

const stackInput = document.getElementById("stackInput");
const stackContainer = document.getElementById("stackContainer");
const stackSize = document.getElementById("stackSize");


// =======================
// RENDER STACK
// =======================

function renderStack(){

stackContainer.innerHTML = "";

for(let i = stack.length - 1; i >= 0; i--){

const node = document.createElement("div");

node.className = "stackNode";

node.textContent = stack[i];

stackContainer.appendChild(node);

}

stackSize.textContent = "Tamaño: " + stack.length;

}


// =======================
// PUSH
// =======================

function stackPush(){

const value = stackInput.value;

if(value === ""){

alert("Ingresa un valor");

return;

}

stack.push(Number(value));

stackInput.value = "";

renderStack();

}


// =======================
// POP
// =======================

function stackPop(){

if(stack.length === 0){

alert("La pila está vacía");

return;

}

stack.pop();

renderStack();

}


// =======================
// PEEK
// =======================

function stackPeek(){

if(stack.length === 0){

alert("La pila está vacía");

return;

}

const nodes = document.querySelectorAll(".stackNode");

nodes[0].classList.add("topNode");

setTimeout(()=>{

nodes[0].classList.remove("topNode");

},1000);

}


// =======================
// CLEAR
// =======================

function stackClear(){

stack = [];

renderStack();

}








//JUEGO GRAFOS

// ===============================
// VARIABLES DEL GRAFO
// ===============================

let grafo = {}
let listaNodos = []
let puntos = 0

const areaGrafo = document.getElementById("areaGrafo")
const inputNodo = document.getElementById("nodeInput")
const contadorNodos = document.getElementById("contadorNodos")
const mensajeJuego = document.getElementById("mensajeJuego")
const puntosJuego = document.getElementById("puntosJuego")

// ===============================
// CREAR NODO
// ===============================

function crearNodo(){

let nombre = inputNodo.value

if(nombre === ""){
alert("Ingresa un nombre para el nodo")
return
}

if(grafo[nombre]){
alert("Ese nodo ya existe")
return
}

grafo[nombre] = []
listaNodos.push(nombre)

inputNodo.value=""

mostrarGrafo()

mostrarMensaje("Nodo "+nombre+" creado")

puntos +=5
actualizarPuntos()

}

// ===============================
// CONECTAR NODOS
// ===============================

function conectarNodos(){

let nodo1 = prompt("Primer nodo")
let nodo2 = prompt("Segundo nodo")

if(!grafo[nodo1] || !grafo[nodo2]){
alert("Alguno de los nodos no existe")
return
}

grafo[nodo1].push(nodo2)
grafo[nodo2].push(nodo1)

mostrarMensaje("Conectaste "+nodo1+" con "+nodo2)

puntos +=10
actualizarPuntos()

}

// ===============================
// MOSTRAR GRAFO
// ===============================

function mostrarGrafo(){

areaGrafo.innerHTML=""

listaNodos.forEach(nodo=>{

let elemento = document.createElement("div")

elemento.className="nodo"

elemento.textContent=nodo

areaGrafo.appendChild(elemento)

})

contadorNodos.textContent="Nodos: "+listaNodos.length

}

// ===============================
// BFS
// ===============================

async function recorridoBFS(){

let inicio = prompt("Nodo inicial")

if(!grafo[inicio]){
alert("Nodo no existe")
return
}

let visitados = new Set()
let cola=[inicio]

while(cola.length>0){

let actual = cola.shift()

if(!visitados.has(actual)){

visitados.add(actual)

resaltarNodo(actual)

await dormir(800)

grafo[actual].forEach(vecino=>{

if(!visitados.has(vecino)){
cola.push(vecino)
}

})

}

}

mostrarMensaje("Recorrido BFS terminado")

puntos +=20
actualizarPuntos()

}

// ===============================
// RESALTAR NODO
// ===============================

function resaltarNodo(nombre){

let nodosDOM = document.querySelectorAll(".nodo")

nodosDOM.forEach(n=>{

if(n.textContent === nombre){

n.classList.add("visitado")

}

})

}

// ===============================
// REINICIAR
// ===============================

function reiniciarGrafo(){

grafo={}
listaNodos=[]

mostrarGrafo()

mostrarMensaje("Grafo reiniciado")

}

// ===============================
// MODO RETO
// ===============================

function modoReto(){

if(listaNodos.length===0){

alert("Primero crea nodos")
return

}

let nodoRandom = listaNodos[Math.floor(Math.random()*listaNodos.length)]

let respuesta = prompt("¿Cuántas conexiones tiene el nodo "+nodoRandom+" ?")

let correcta = grafo[nodoRandom].length

if(Number(respuesta)===correcta){

alert("Correcto")
puntos+=30

}else{

alert("Incorrecto. Tenía "+correcta)

}

actualizarPuntos()

}

// ===============================
// MENSAJES
// ===============================

function mostrarMensaje(texto){

mensajeJuego.textContent=texto

}

// ===============================
// PUNTOS
// ===============================

function actualizarPuntos(){

puntosJuego.textContent="Puntos: "+puntos

}

// ===============================
// UTILIDAD
// ===============================

function dormir(ms){

return new Promise(resolve => setTimeout(resolve,ms))

}

document.addEventListener("DOMContentLoaded", () => {

// ===============================
// CLASE NODO
// ===============================

class Node {

constructor(value){
this.value = value
this.left = null
this.right = null
}

}


// ===============================
// VARIABLES
// ===============================

let root = null

const input = document.getElementById("treeInput")
const container = document.getElementById("treeContainer")
const info = document.getElementById("treeInfo")


// ===============================
// INSERTAR NODO
// ===============================

window.insertNode = function(){

const value = input.value

if(value === ""){
alert("Ingresa un valor")
return
}

const newNode = new Node(Number(value))

if(root === null){

root = newNode

}else{

insertRecursive(root,newNode)

}

input.value = ""

renderTree()

}


// ===============================
// INSERTAR RECURSIVO
// ===============================

function insertRecursive(node,newNode){

if(newNode.value < node.value){

if(node.left === null){

node.left = newNode

}else{

insertRecursive(node.left,newNode)

}

}else{

if(node.right === null){

node.right = newNode

}else{

insertRecursive(node.right,newNode)

}

}

}


// ===============================
// MOSTRAR ÁRBOL
// ===============================

function renderTree(){

container.innerHTML = ""

function traverse(node,level=0){

if(node === null) return

const element = document.createElement("div")

element.className = "treeNode"

element.style.marginLeft = (level * 40) + "px"

element.textContent = node.value

container.appendChild(element)

traverse(node.left, level + 1)
traverse(node.right, level + 1)

}

traverse(root)

}


// ===============================
// RECORRIDO INORDER
// ===============================

window.inOrder = function(){

let result = []

function traverse(node){

if(node){

traverse(node.left)
result.push(node.value)
traverse(node.right)

}

}

traverse(root)

info.textContent = "InOrder: " + result.join(" - ")

}


// ===============================
// PREORDER
// ===============================

window.preOrder = function(){

let result = []

function traverse(node){

if(node){

result.push(node.value)
traverse(node.left)
traverse(node.right)

}

}

traverse(root)

info.textContent = "PreOrder: " + result.join(" - ")

}


// ===============================
// POSTORDER
// ===============================

window.postOrder = function(){

let result = []

function traverse(node){

if(node){

traverse(node.left)
traverse(node.right)
result.push(node.value)

}

}

traverse(root)

info.textContent = "PostOrder: " + result.join(" - ")

}


// ===============================
// LIMPIAR ÁRBOL
// ===============================

window.clearTree = function(){

root = null

container.innerHTML = ""

info.textContent = "Árbol vacío"

}

})