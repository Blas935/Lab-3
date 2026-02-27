import { useState, useEffect, useRef } from "react";

function Formhook() {
  const [matricula, setMatricula] = useState("");
  const [name, setName] = useState("");
  const [lastName, setLastName] = useState("");
  const [age, setAge] = useState("");
  const [university, setUniversity] = useState("");
  const [career, setCareer] = useState("");

  const [submitted, setSubmitted] = useState(false);

  const matriculaRef = useRef(null);

  useEffect(() => {
    matriculaRef.current.focus();
  }, []);

  const handleSubmit = () => {
    setSubmitted(true);
  };

  return (
    <div className="container mt-5 d-flex justify-content-center">
      
      <div className="card shadow p-4" style={{ width: "400px" }}>
        
        <h3 className="text-center mb-4">Formulario de Estudiante</h3>

        <div className="mb-3">
          <label className="form-label">Matrícula</label>
          <input
            ref={matriculaRef}
            type="text"
            className="form-control"
            value={matricula}
            onChange={(e) => setMatricula(e.target.value)}
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Nombre</label>
          <input
            type="text"
            className="form-control"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Apellidos</label>
          <input
            type="text"
            className="form-control"
            value={lastName}
            onChange={(e) => setLastName(e.target.value)}
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Edad</label>
          <input
            type="number"
            className="form-control"
            value={age}
            onChange={(e) => setAge(e.target.value)}
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Universidad</label>
          <input
            type="text"
            className="form-control"
            value={university}
            onChange={(e) => setUniversity(e.target.value)}
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Carrera</label>
          <input
            type="text"
            className="form-control"
            value={career}
            onChange={(e) => setCareer(e.target.value)}
          />
        </div>

        <button
          className="btn btn-primary w-100 mt-2"
          onClick={handleSubmit}
        >
          Enviar
        </button>

        {submitted && (
          <div className="mt-4 border-top pt-3">
            <h5 className="text-center mb-3">Datos ingresados</h5>

            <p><strong>Matrícula:</strong> {matricula}</p>
            <p><strong>Nombre:</strong> {name}</p>
            <p><strong>Apellidos:</strong> {lastName}</p>
            <p><strong>Edad:</strong> {age}</p>
            <p><strong>Universidad:</strong> {university}</p>
            <p><strong>Carrera:</strong> {career}</p>
          </div>
        )}

      </div>

    </div>
  );
}

export default Formhook;
