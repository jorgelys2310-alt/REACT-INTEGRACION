import GestorPosts from "./components/GestorPosts";

function App(){
  return(
    <main className="container">
      <h1>Laboratorio React: Hook y Axios</h1>
      <p className="descripcion">
        Aplicacion practica para consultar, crear y eliminar publicacones usando React, hook y Axios.
      </p>
      <GestorPosts />
    </main>
  );
}

export default App;