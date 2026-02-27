import { useState, useEffect, useRef } from "react";

function SimpleForm() {
    const [matricula, setMatricula] = useState("");
    const [name, setName] = useState("");
    const [lastName, setLastName] = useState("");
    const [age, setAge] = useState("");
    const [university, setUniversity] = useState("");
    const [career, setCareer] = useState("");

    const [submitted, setSubmitted] = useState(false);

    const matriculaRef = useRef(null);
    const nameRef = useRef(null);
    const lastNameRef = useRef(null);

    // useFocus: auto-focus on matricula when component mounts
    useEffect(() => {
        matriculaRef.current.focus();
    }, []);

    // useEffect to log/track form values when they change
    useEffect(() => {
        console.log("Formulario actualizado:", { matricula, name, lastName, age, university, career });
    }, [matricula, name, lastName, age, university, career]);

    const handleSubmit = () => {
        setSubmitted(true);
    };

    return (
        <div>
            <h2>Formulario</h2>
            <form>
                <div>
                    <label>Matrícula</label>
                    <input
                        ref={matriculaRef}
                        type="text"
                        placeholder="Matrícula"
                        value={matricula}
                        onChange={(e) => setMatricula(e.target.value)}
                    />
                </div>

                <div>
                    <label>Nombre</label>
                    <input
                        ref={nameRef}
                        type="text"
                        placeholder="Nombre"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                    />
                </div>

                <div>
                    <label>Apellidos</label>
                    <input
                        ref={lastNameRef}
                        type="text"
                        placeholder="Apellidos"
                        value={lastName}
                        onChange={(e) => setLastName(e.target.value)}
                    />
                </div>

                <div>
                    <label>Edad</label>
                    <input
                        type="number"
                        placeholder="Edad"
                        value={age}
                        onChange={(e) => setAge(e.target.value)}
                    />
                </div>

                <div>
                    <label>Universidad</label>
                    <input
                        type="text"
                        placeholder="Universidad"
                        value={university}
                        onChange={(e) => setUniversity(e.target.value)}
                    />
                </div>

                <div>
                    <label>Carrera</label>
                    <input
                        type="text"
                        placeholder="Carrera"
                        value={career}
                        onChange={(e) => setCareer(e.target.value)}
                    />
                </div>

                <button type="button" onClick={handleSubmit}>
                    Enviar
                </button>
            </form>

            {submitted && (
                <div>
                    <p>Matrícula: {matricula}</p>
                    <p>Nombre: {name}</p>
                    <p>Apellidos: {lastName}</p>
                    <p>Edad: {age}</p>
                    <p>Universidad: {university}</p>
                    <p>Carrera: {career}</p>
                </div>
            )}
        </div>
    );
}

export default SimpleForm;