function login(e){
    e.preventDefault()

    let user = document.getElementById("user").value
    let pass = document.getElementById("pass").value

    if(user === "admin" && pass === "1234"){
        window.location = "dashboard.html"
    } else {
        alert("Credenciales incorrectas")
    }
}

// SIMULACIÓN CRUD
let pacientes = []

function agregarPaciente(){
    let nombre = prompt("Nombre:")
    let edad = prompt("Edad:")

    pacientes.push({nombre, edad})
    render()
}

function render(){
    let tabla = document.getElementById("tablaPacientes")
    tabla.innerHTML = ""

    pacientes.forEach((p, i)=>{
        tabla.innerHTML += `
        <tr>
        <td>${p.nombre}</td>
        <td>${p.edad}</td>
        <td><button onclick="eliminar(${i})" class="btn btn-danger">Eliminar</button></td>
        </tr>
        `
    })
}

function eliminar(i){
    pacientes.splice(i,1)
    render()
}