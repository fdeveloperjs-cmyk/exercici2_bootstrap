import React from "react";
import PropTypes from "prop-types";

function TarjetaProducto({
  nombre,
  precio,
  enStock,
  imagen = "https://dummyimage.com/200x100/f21bf2/fff",
  descuento = 0,
}) {
  const precioConDescuento = precio - (precio * descuento) / 100;

  return (
    <div
      style={{
        maxWidth: 250,
        padding: 12,
        borderRadius: 8,
      }}
    >
      <h2 style={{ margin: "8px 0" }}>{nombre}</h2>
      <img
        src={imagen}
        alt={nombre}
        style={{
          width: "100%",
          height: "auto",
          objectFit: "cover",
          borderRadius: 6,
        }}
      />

      {enStock ? (
        <p style={{ margin: "8px 0", fontWeight: "600" }}>
          Precio: ${Number(precio).toFixed(2)}
        </p>
      ) : (
        <p style={{ color: "red", margin: "8px 0", fontWeight: "700" }}>
          AGOTADO
        </p>
      )}

      {descuento > 0 && (
        <p style={{ margin: "8px 0" }}>
          Precio original:{" "}
          <span style={{ textDecoration: "line-through" }}>
            ${Number(precio).toFixed(2)}
          </span>
          <br />
          Precio con descuento: ${Number(precioConDescuento).toFixed(2)}
        </p>
      )}
    </div>
  );
}

TarjetaProducto.propTypes = {
  nombre: PropTypes.string,
  precio: PropTypes.number,
  enStock: PropTypes.bool,
  imagen: PropTypes.string,
  descuento: PropTypes.number,
};

export default TarjetaProducto;
