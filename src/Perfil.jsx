import React from 'react'


export default function Perfil() {
return (
<div>
<h2 className="mb-4">Mi Perfil</h2>


<div className="card p-4 shadow-sm">
<h4>Información del Usuario</h4>
<p><strong>Nombre:</strong> Usuario Ejemplo</p>
<p><strong>Correo:</strong> usuario@correo.com</p>
<p><strong>Membresía:</strong> Cliente regular</p>


<button className="btn btn-primary mt-3">Editar perfil</button>
</div>
</div>
)
}