import React from 'react'


export default function Productos() {
return (
<div>
<h2 className="mb-4">Productos</h2>


<div className="row">
<div className="col-md-4 mb-3">
<div className="card shadow-sm">
<img src="https://i.ibb.co/tMdTs4fx/manzana.jpg" className="card-img-top" />
<div className="card-body">
<h5 className="card-title">Manzanas</h5>
<p className="card-text">Frescas y jugosas.</p>
<button className="btn btn-success">Agregar al carrito</button>
</div>
</div>
</div>


<div className="col-md-4 mb-3">
<div className="card shadow-sm">
<img src="https://i.ibb.co/Zz4xR7Wx/leche.jpg" className="card-img-top" />
<div className="card-body">
<h5 className="card-title">Leche</h5>
<p className="card-text">Entera, deslactosada o light</p>
<button className="btn btn-success">Agregar al carrito</button>
</div>
</div>
</div>


<div className="col-md-4 mb-3">
<div className="card shadow-sm">
<img src="https://i.ibb.co/703RGCn/huevos.png" className="card-img-top" />
<div className="card-body">
<h5 className="card-title">Huevos</h5>
<p className="card-text">Paquete de 12 piezas frescas.</p>
<button className="btn btn-success">Agregar al carrito</button>
</div>
</div>
</div>
</div>
</div>
)
}