```jsx
// ^UseContext
// ^UseContext es un hook de React que permite a los componentes acceder al contexto de manera más sencilla y directa, evitando la necesidad de pasar props manualmente a través de múltiples niveles de componentes. Esto de manera sencilla quiere decir que como vimos en la seccion anterior mediante React Router DOM podemos navegar entre diferentes componentes sin que se actualice nuestra pagina. Por lo que ahora con UseContext podemos compartir datos y funciones entre componentes sin tener que pasar props de un componente a otro, lo que facilita la gestión del estado global de la aplicación. Pudiendo resumirlo como que UseContext la cual nos permite proveer a componentes hijos de sierta informacion o datos que pueden ser consumidos por estos componentes hijos sin necesidad de pasar props manualmente a través de cada nivel del árbol de componentes, lo que simplifica la gestión del estado y la comunicación entre componentes en una aplicación React. Un ejemplo muy practico podria ser el tener 2 tipos diferentes de usuarios siendo administrador y el usuario comun, donde el administrador tendra acceso a ciertas funcionalidades que el usuario comun no tendra, por lo que podemos usar UseContext para compartir la informacion del tipo de usuario entre todos los componentes que lo necesiten, sin tener que pasar props manualmente a través de cada nivel del árbol de componentes, lo que simplifica la gestión del estado y la comunicación entre componentes en una aplicación React y evitando asi que el usuario ingrese de manera manual su informacion de tipo de usuario o que la pagina busque de manera manual la informacion del tipo de usuario, ya que esta informacion sera compartida de manera automatica entre los componentes que lo necesiten.
// \~Importacion de useContext y createContext desde React.
// \~Como bien vimos en secciones previas cuando se implementa algun hook de React, es necesario importar dicho hook desde la libreria de React, en este caso importamos useContext y createContext desde React, donde useContext nos permite acceder al contexto en un componente funcional y createContext nos permite crear un contexto que puede ser compartido entre componentes. Por lo que medianrte 'import { createContext } from 'react';' estamos importando la funcion createContext desde la libreria de React, la cual una vezd declarada podremos utilizar para crear un contexto que puede ser compartido entre componentes, permitiendo asi que los componentes hijos puedan acceder a la informacion del contexto sin necesidad de pasar props manualmente a traves de cada nivel del arbol de componentes, lo que simplifica la gestion del estado y la comunicacion entre componentes en una aplicacion React.
import { createContext, useContext } from 'react'; // ^Importamos createContext para crear contextos y useContext para consumirlos dentro de los componentes.

// \~Declaración y creación de un contexto con createContext.
// \~Primeramente para poder usar useContext ez necesario primeramente declarar y crear un contexto mediante la funcion createContext, la cual nos permite crear un contexto que puede ser compartido entre componentes, permitiendo asi que los componentes hijos puedan acceder a la informacion del contexto sin necesidad de pasar la inforemacion de manera manual a traves de cada nivel del arbol de componentes, lo que simplifica la gestion del estado y la comunicacion entre componentes en una aplicacion React. Por lo que mediante 'const nombreContexto = createContext();' estamos declarando y creando un contexto mediante la funcion createContext, el cual podra ser compartido entre componentes, permitiendo asi que los componentes hijos puedan acceder a la informacion del contexto sin necesidad de pasar props manualmente a traves de cada nivel del arbol de componentes, lo que simplifica la gestion del estado y la comunicacion entre componentes en una aplicacion React.
const DineroContext = createContext(); // ^Creamos el contexto DineroContext, el cual posteriormente podremos utilizar para compartir información entre los componentes.

// \~Proveer del contexto.
// \~Una vez creado un contexto es necesario crear un componente el cual sera el encargado de proveer la informacion del contexto a los componentes hijos, por lo que para esto es necesario crear un componente el cual recibe como props un valor que sera compartido entre los componentes hijos. El cual debera cumplir con diferentes caractyeristicas para poder proveer de manera correcta a los componentes hijos, donde primeramente se integrara como parametro a {children} mediante el cual podremos acceder a los componentes hijos que esten dentro del componente proveedor, ademas posteriormente se debera mandar al elemento que definimos con createContext mediante el uso de etiquetas siendo por ejemplo \<nombreContext.Provider>, donde dentro de este elemento se debera pasar como props el valor que queremos compartir entre los componentes hijos mediante value={{ valor: 'valor' }}, donde este valor puede ser un objeto, un array, una funcion o cualquier otro tipo de dato que queramos compartir entre los componentes hijos. Quedando por ejemplo de la siguiente manera: \<nombreContext.Provider value={{ valor: 'valor' }}>{children}\</nombreContext.Provider>, donde este componente sera el encargado de proveer la informacion del contexto a los componentes hijos, permitiendo asi que los componentes hijos puedan acceder a la informacion del contexto sin necesidad de pasar props manualmente a traves de cada nivel del arbol de componentes, lo que simplifica la gestion del estado y la comunicacion entre componentes en una aplicacion React.
export const DineroProveedor = ({ children }) => { // ^Creamos el componente proveedor, el cual recibe children para poder envolver y proporcionar el contexto a los componentes que se encuentren dentro de él.
    return (
        <DineroContext.Provider value={{ pais: 'Mexico', moneda: 'MXN' }}> {/* ^Proporcionamos los valores pais y moneda mediante la propiedad value, permitiendo que los componentes hijos puedan consumirlos. */}
            {children} {/* ^Renderizamos los componentes hijos que se encuentren dentro de DineroProveedor. */}
        </DineroContext.Provider>
    )
}

// \~Uso del contexto en un componente hijo.
// \~Para poder usar el contexto en un componente hijo, es necesario ya tener declarado y creado un contexto mediante la funcion createContext y haberlo provisto a los componentes hijos mediante un componente proveedor, ademas de claramente mandarlo llamar en el componente padre que proveera por lo que una vez tenemos esto hecho podremos ahora usar el contexto en un componente hijo mediante el hook useContext, el cual nos permite acceder al contexto en un componente funcional. Por lo que para esto es necesario importar el hook useContext desde la libreria de React, ademas de declarar dentro del componente hijo una constante la cual sera la encargada de recibir el valor del contexto mediante el hook useContext, el cual recibe como parametro el contexto que queremos consumir, por lo que este valor puede ser un objeto, un array, una funcion o cualquier otro tipo de dato que queramos compartir entre los componentes hijos. Por lo que mediante 'const { pais, moneda } = useContext(UserContext);' estamos declarando una constante llamada pais y moneda, las cuales reciben el valor del contexto UserContext mediante el hook useContext, el cual nos permite acceder al contexto en un componente funcional.
const ComponenteHijo = () => { // ^Creamos un componente hijo que consumirá la información proporcionada por DineroContext.
    const { pais, moneda } = useContext(DineroContext); // ^Utilizamos useContext para acceder a los valores compartidos por el contexto y desestructurarlos en las constantes pais y moneda.
    return (
        <>
            <div>HomeComponent</div> {/* ^Mostramos el nombre del componente dentro de un elemento div. */}
            <p>Pais: {pais}</p> {/* ^Mostramos el valor de pais obtenido desde el contexto. */}
            <p>Moneda: {moneda}</p> {/* ^Mostramos el valor de moneda obtenido desde el contexto. */}
        </>
    )
}

// \~Uso del componente proveedor en un componente padre.
// \~Una vez finalizado nuestro componente proveedor deberemos de declarar en nuestro componente padre que proveera a absolutamennte todos sus componentes hijos de la informacion del contexto, por lo que para esto es necesario importar el componente proveedor y envolver a todos los componentes hijos que queramos proveer de la informacion del contexto. Por lo que para esto es necesario importar el componente proveedor y envolver a todos los componentes hijos que queramos proveer de la informacion del contexto, quedando de la siguiente manera: \<nombreProvedor>\<ComponenteHijo />\</nombreProvedor>, donde este componente sera el encargado de proveer la informacion del contexto a los componentes hijos, permitiendo asi que los componentes hijos puedan acceder a la informacion del contexto sin necesidad de pasar props manualmente a traves de cada nivel del arbol de componentes, lo que simplifica la gestion del estado y la comunicacion entre componentes en una aplicacion React.
export const ComponentePadre = () => { // ^Creamos el componente padre, desde el cual envolveremos a los componentes que necesitan acceder al contexto.
    return (
        <DineroProveedor> {/* ^Utilizamos el componente proveedor para poner a disposición el contexto dentro de todos los componentes que se encuentren en su interior. */}
            <ComponenteHijo /> {/* ^Renderizamos el componente hijo dentro del proveedor para que pueda consumir la información del contexto. */}
        </DineroProveedor>
    )
}

// \~Ejemplo practico de uso de UseContext.
// \~
const user = { // ^Declaramos un objeto con información de un usuario que posteriormente compartiremos mediante el contexto.
    nombre: 'Juan', // ^Definimos el nombre del usuario.
    tecnologia: 'React', // ^Definimos la tecnología relacionada con el usuario.
    mail: 'juan@gmail.com' // ^Definimos el correo electrónico del usuario.
}


const UserContext = createContext(); // ^Creamos un nuevo contexto destinado a compartir la información del usuario entre los componentes.


const UsuarioProvider = ({ children }) => { // ^Creamos el componente proveedor que recibirá los componentes hijos mediante children.
    return (
        <UserContext.Provider value={{ user }}> {/* ^Proporcionamos el objeto user mediante value para que los componentes hijos puedan acceder a su información. */}
            {children} {/* ^Renderizamos los componentes hijos dentro del proveedor para que puedan consumir UserContext. */}
        </UserContext.Provider>
    )
}


const ChildComponent = () => { // ^Creamos un componente hijo que utilizará el contexto para obtener la información del usuario.
    const { user } = useContext(UserContext); // ^Consumimos UserContext mediante useContext y obtenemos el objeto user que fue proporcionado por UsuarioProvider.
    return (
        <>
            <p>Nombre: {user.nombre}</p> {/* ^Accedemos a la propiedad nombre del objeto user y la mostramos en pantalla. */}
            <p>Tecnologia: {user.tecnologia}</p> {/* ^Accedemos a la propiedad tecnologia del objeto user y la mostramos en pantalla. */}
            <p>Mail: {user.mail}</p> {/* ^Accedemos a la propiedad mail del objeto user y la mostramos en pantalla. */}
        </>
    )
}

export const MainComponent = () => { // ^Creamos el componente principal que utilizará UsuarioProvider para compartir la información del usuario con sus componentes hijos.
    return (
        <UsuarioProvider> {/* ^Envolvemos a ChildComponent con UsuarioProvider para proporcionarle acceso al contexto UserContext. */}
            <ChildComponent /> {/* ^Renderizamos el componente hijo, el cual podrá consumir la información del usuario mediante useContext. */}
        </UsuarioProvider>
    )
}
```