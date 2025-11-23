import React from 'react'


export default function Contacto() {
return (
<div>
<h2 className="mb-4">Contáctanos</h2>


<div className="card p-4 shadow-sm">
<form>
<div className="mb-3">
<label className="form-label">Nombre</label>
<input type="text" className="form-control" />
</div>


<div className="mb-3">
<label className="form-label">Correo electrónico</label>
<input type="email" className="form-control" />
</div>


<div className="mb-3">
<label className="form-label">Mensaje</label>
<textarea className="form-control" rows="4"></textarea>
</div>


<button className="btn btn-success">Enviar</button>
</form>
</div>
</div>
)
}