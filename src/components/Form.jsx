import { useState } from "react";
import "./Form.css";

function Form() {
  let [visible, setVisible] = useState(true); //Crea una variable llamada visible
  // luego setVisible permite que se actualice el contenido
  // useState inicia en true lo que permite que sea visible siempre al principio
  return (
    <div className="general">
      <button className="botonVisible" onClick={() => setVisible(!visible)}>
        Formulario
      </button> 
      {visible && (
        <div className="container">
          <div className="formulario">
            <h1>Formulario</h1>
            <form action="">
              <label htmlFor="">Usuario</label>
              <input type="text" placeholder="Escribe tu usuario:" />
              <label htmlFor="">Contasena</label>
              <input type="text" placeholder="Escribe tu contasena:" />
              <div className="button">
                <button>Enviar</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default Form;
