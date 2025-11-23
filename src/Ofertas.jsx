import React from 'react'


export default function Ofertas() {
return (
<div>
<h2 className="mb-4">Ofertas del Día</h2>


<div className="alert alert-warning text-center">
<h4> Aprovecha estas ofertas por tiempo limitado </h4>
</div>


<div className="row mt-3">
<div className="col-md-4 mb-3">
<div className="card shadow-sm">
<img src="https://i.ibb.co/mr9sPnzx/aceite.jpg" className="card-img-top" />
<div className="card-body">
<h5>Aceite 20% descuento</h5>
<p>Antes: $50 — Ahora: $40</p>
</div>
</div>
</div>


<div className="col-md-4 mb-3">
<div className="card shadow-sm">
<img src="https://i.ibb.co/fzzzN4M0/papel.jpg" className="card-img-top" />
<div className="card-body">
<h5>Papel higiénico paquete 12</h5>
<p>Antes: $65 — Ahora: $48</p>
</div>
</div>
</div>


<div className="col-md-4 mb-3">
<div className="card shadow-sm">
<img src="https://i.ibb.co/F4XDXmYN/detergente.webp" className="card-img-top" />
<div className="card-body">
<h5>Detergente líquido</h5>
<p>Antes: $80 — Ahora: $60</p>
</div>
</div>
</div>
</div>
</div>
)
}