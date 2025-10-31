


const TarjetaPresentacion = ({ nombre, profesion, edad, email }) => {
  return (
    <div
      style={{
        width: "330px",
        borderRadius: "12px",
        height: "285px",
        

        fontFamily: "Arial, sans-serif",
        
      }}
    >
      <h2 style={{ color: "#333", marginBottom: "8px" }}>{nombre}</h2>
      <p style={{ margin: "4px 0", fontWeight: "bold" }}>{profesion}</p>
      <p style={{ margin: "4px 0" }}>Edad: {edad}</p>
      <p style={{ margin: "4px 0", color: "#555" }}>📧 {email}</p>
    </div>
  );
};

export default TarjetaPresentacion;
