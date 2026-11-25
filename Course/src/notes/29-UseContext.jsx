// ^UseContext
// ^UseContext es un hook de React que permite a los componentes acceder al contexto de manera más sencilla y directa, evitando la necesidad de pasar props manualmente a través de múltiples niveles de componentes. Esto de manera sencilla quiere decir que como vimos en la seccion anterior mediante React Router DOM podemos navegar entre diferentes componentes sin que se actualice nuestra pagina. Por lo que ahora con UseContext podemos compartir datos y funciones entre componentes sin tener que pasar props de un componente a otro, lo que facilita la gestión del estado global de la aplicación. Pudiendo resumirlo como que UseContext la cual nos permite proveer a componentes hijos de sierta informacion o datos que pueden ser consumidos por estos componentes hijos sin necesidad de pasar props manualmente a través de cada nivel del árbol de componentes, lo que simplifica la gestión del estado y la comunicación entre componentes en una aplicación React. Un ejemplo muy practico podria ser el tener 2 tipos diferentes de usuarios siendo administrador y el usuario comun, donde el administrador tendra acceso a ciertas funcionalidades que el usuario comun no tendra, por lo que podemos usar UseContext para compartir la informacion del tipo de usuario entre todos los componentes que lo necesiten, sin tener que pasar props manualmente a través de cada nivel del árbol de componentes, lo que simplifica la gestión del estado y la comunicación entre componentes en una aplicación React y evitando asi que el usuario ingrese de manera manual su informacion de tipo de usuario o que la pagina busque de manera manual la informacion del tipo de usuario, ya que esta informacion sera compartida de manera automatica entre los componentes que lo necesiten.

// ~Importacion de useContext y createContext desde React.
// ~Como bien vimos en secciones previas cuando se implementa algun hook de React, es necesario importar dicho hook desde la libreria de React, en este caso importamos useContext y createContext desde React, donde useContext nos permite acceder al contexto en un componente funcional y createContext nos permite crear un contexto que puede ser compartido entre componentes. Por lo que medianrte 'import { createContext } from 'react';' estamos importando la funcion createContext desde la libreria de React, la cual una vezd declarada podremos utilizar para crear un contexto que puede ser compartido entre componentes, permitiendo asi que los componentes hijos puedan acceder a la informacion del contexto sin necesidad de pasar props manualmente a traves de cada nivel del arbol de componentes, lo que simplifica la gestion del estado y la comunicacion entre componentes en una aplicacion React.
import { createContext, useContext } from 'react';

// ~Declaración y creación de un contexto con createContext.
// ~Primeramente para poder usar useContext ez necesario primeramente declarar y crear un contexto mediante la funcion createContext, la cual nos permite crear un contexto que puede ser compartido entre componentes, permitiendo asi que los componentes hijos puedan acceder a la informacion del contexto sin necesidad de pasar la inforemacion de manera manual a traves de cada nivel del arbol de componentes, lo que simplifica la gestion del estado y la comunicacion entre componentes en una aplicacion React. Por lo que mediante 'const nombreContexto = createContext();' estamos declarando y creando un contexto mediante la funcion createContext, el cual podra ser compartido entre componentes, permitiendo asi que los componentes hijos puedan acceder a la informacion del contexto sin necesidad de pasar props manualmente a traves de cada nivel del arbol de componentes, lo que simplifica la gestion del estado y la comunicacion entre componentes en una aplicacion React.
// *Declaramos y creamos un contexto llamado DineroContext, el cual posteriormente sera utilizado para compartir informacion relacionada con el pais y la moneda entre diferentes componentes.
const DineroContext = createContext();

// ~Proveer del contexto.
// ~Una vez creado un contexto es necesario crear un componente el cual sera el encargado de proveer la informacion del contexto a los componentes hijos, por lo que para esto es necesario crear un componente el cual recibe como props un valor que sera compartido entre los componentes hijos. El cual debera cumplir con diferentes caractyeristicas para poder proveer de manera correcta a los componentes hijos, donde primeramente se integrara como parametro a {children} mediante el cual podremos acceder a los componentes hijos que esten dentro del componente proveedor, ademas posteriormente se debera mandar al elemento que definimos con createContext mediante el uso de etiquetas siendo por ejemplo <nombreContext.Provider>, donde dentro de este elemento se debera pasar como props el valor que queremos compartir entre los componentes hijos mediante value={{ valor: 'valor' }}, donde este valor puede ser un objeto, un array, una funcion o cualquier otro tipo de dato que queramos compartir entre los componentes hijos. Quedando por ejemplo de la siguiente manera: <nombreContext.Provider value={{ valor: 'valor' }}>{children}</nombreContext.Provider>, donde este componente sera el encargado de proveer la informacion del contexto a los componentes hijos, permitiendo asi que los componentes hijos puedan acceder a la informacion del contexto sin necesidad de pasar props manualmente a traves de cada nivel del arbol de componentes, lo que simplifica la gestion del estado y la comunicacion entre componentes en una aplicacion React.
// *Creamos y exportamos nuestro componente proveedor, el cual recibira mediante props a los componentes hijos que se encuentren dentro de el.
export const DineroProveedor = ({ children }) => {
    return (
        // *Utilizamos el Provider del contexto DineroContext para compartir la informacion con todos los componentes hijos que se encuentren dentro de este componente.
        // *Mediante la propiedad value enviamos un objeto que contiene los datos pais y moneda, los cuales podran ser consumidos posteriormente por los componentes hijos.
        <DineroContext.Provider value={{ pais: 'Mexico', moneda: 'MXN' }}>
            {/* *Mediante children renderizamos todos los componentes que sean colocados dentro de DineroProveedor, permitiendo que estos puedan acceder a la informacion del contexto. */}
            {children}
        </DineroContext.Provider>
    )
}

// ~Uso del contexto en un componente hijo.
// ~Para poder usar el contexto en un componente hijo, es necesario ya tener declarado y creado un contexto mediante la funcion createContext y haberlo provisto a los componentes hijos mediante un componente proveedor, ademas de claramente mandarlo llamar en el componente padre que proveera por lo que una vez tenemos esto hecho podremos ahora usar el contexto en un componente hijo mediante el hook useContext, el cual nos permite acceder al contexto en un componente funcional. Por lo que para esto es necesario importar el hook useContext desde la libreria de React, ademas de declarar dentro del componente hijo una constante la cual sera la encargada de recibir el valor del contexto mediante el hook useContext, el cual recibe como parametro el contexto que queremos consumir, por lo que este valor puede ser un objeto, un array, una funcion o cualquier otro tipo de dato que queramos compartir entre los componentes hijos. Por lo que mediante 'const { pais, moneda } = useContext(UserContext);' estamos declarando una constante llamada pais y moneda, las cuales reciben el valor del contexto UserContext mediante el hook useContext, el cual nos permite acceder al contexto en un componente funcional.
// *Creamos un componente hijo, el cual sera el encargado de consumir y utilizar la informacion proporcionada por DineroContext.
const ComponenteHijo = () => {
    // *Mediante useContext accedemos directamente a la informacion compartida por DineroContext y desestructuramos las propiedades pais y moneda para poder utilizarlas dentro del componente.
    const { pais, moneda } = useContext(DineroContext);
    return (
        <>
            {/* *Mostramos el contenido del componente y los valores obtenidos directamente desde el contexto. */}
            <div>HomeComponent</div>
            {/* *Accedemos a la propiedad pais que fue compartida mediante el Provider de DineroContext. */}
            <p>Pais: {pais}</p>
            {/* *Accedemos a la propiedad moneda que fue compartida mediante el Provider de DineroContext. */}
            <p>Moneda: {moneda}</p>
        </>
    )
}

// ~Uso del componente proveedor en un componente padre.
// ~Una vez finalizado nuestro componente proveedor deberemos de declarar en nuestro componente padre que proveera a absolutamennte todos sus componentes hijos de la informacion del contexto, por lo que para esto es necesario importar el componente proveedor y envolver a todos los componentes hijos que queramos proveer de la informacion del contexto. Por lo que para esto es necesario importar el componente proveedor y envolver a todos los componentes hijos que queramos proveer de la informacion del contexto, quedando de la siguiente manera: <nombreProvedor><ComponenteHijo /></nombreProvedor>, donde este componente sera el encargado de proveer la informacion del contexto a los componentes hijos, permitiendo asi que los componentes hijos puedan acceder a la informacion del contexto sin necesidad de pasar props manualmente a traves de cada nivel del arbol de componentes, lo que simplifica la gestion del estado y la comunicacion entre componentes en una aplicacion React.
// *Creamos el componente padre, el cual se encargara de utilizar el componente proveedor para compartir la informacion del contexto con sus componentes hijos.
export const ComponentePadre = () => {
    return (
        // ^Envolvemos a ComponenteHijo dentro de DineroProveedor, por lo que ComponenteHijo podra acceder a los datos proporcionados por DineroContext.
        <DineroProveedor>
            <ComponenteHijo />
        </DineroProveedor>
    )
}

// ~Ejemplo practico de uso de UseContext.
// ~Para finalizar, veremos un ejemplo practico donde utilizaremos UseContext para compartir la informacion de un usuario entre diferentes componentes, evitando asi tener que pasar sus datos manualmente mediante props. Primeramente declararemos un objeto llamado user, el cual almacenara la informacion del usuario, como su nombre, la tecnologia que utiliza y su correo electronico. Posteriormente crearemos un contexto llamado UserContext mediante createContext, el cual sera el encargado de compartir esta informacion. Despues crearemos un componente proveedor llamado UsuarioProvider, donde mediante la propiedad value enviaremos el objeto user para que pueda ser utilizado por todos los componentes hijos que se encuentren dentro de este proveedor. Finalmente crearemos un componente llamado ChildComponent, el cual utilizara useContext para consumir la informacion del usuario y mostrar sus diferentes propiedades en pantalla, y un componente principal llamado MainComponent que sera el encargado de envolver a ChildComponent dentro de UsuarioProvider, permitiendo asi que ChildComponent pueda acceder directamente a la informacion del usuario sin necesidad de recibirla mediante props.
// ~De esta manera podremos observar como un componente padre puede proveer informacion a sus componentes hijos mediante un contexto, mientras que estos ultimos pueden consumir dicha informacion utilizando useContext, simplificando asi la comunicacion y el manejo de datos entre diferentes componentes de nuestra aplicacion.
// *Declaramos un objeto llamado user que contiene la informacion que queremos compartir entre los diferentes componentes de nuestra aplicacion.
const user = {
    nombre: 'Juan',
    tecnologia: 'React',
    mail: 'juan@gmail.com'
}

// *Creamos un contexto llamado UserContext, el cual sera utilizado para compartir la informacion del usuario con los componentes que necesiten acceder a ella.
const UserContext = createContext();

// *Creamos el componente proveedor UsuarioProvider, el cual recibira mediante children todos los componentes que podran consumir la informacion del usuario.
const UsuarioProvider = ({ children }) => {
    return (
        // *Utilizamos el Provider de UserContext para compartir el objeto user con todos los componentes hijos que se encuentren dentro de UsuarioProvider.
        // *Mediante value={{ user }} enviamos un objeto que contiene la propiedad user, cuyo valor corresponde al objeto que declaramos anteriormente.
        <UserContext.Provider value={{ user }}>
            {/* *Renderizamos los componentes hijos que se encuentren dentro del proveedor, permitiendo que puedan acceder al contexto UserContext. */}
            {children}
        </UserContext.Provider>
    )
}

// *Creamos el componente ChildComponent, el cual sera el encargado de consumir la informacion del usuario que fue compartida mediante UserContext.
const ChildComponent = () => {
    // *Utilizamos useContext para acceder a UserContext y obtener el objeto user que fue proporcionado por UsuarioProvider.
    const { user } = useContext(UserContext);
    return (
        <>
            {/* *Mostramos las diferentes propiedades del objeto user obtenidas directamente desde el contexto. */}
            <p>Nombre: {user.nombre}</p>
            <p>Tecnologia: {user.tecnologia}</p>
            <p>Mail: {user.mail}</p>
        </>
    )
}

// *Creamos y exportamos el componente principal MainComponent, el cual sera el encargado de utilizar UsuarioProvider para compartir la informacion con ChildComponent.
export const MainComponent = () => {
    return (
        // *Envolvemos a ChildComponent dentro de UsuarioProvider, permitiendo que pueda consumir la informacion de UserContext sin necesidad de recibirla mediante props.
        <UsuarioProvider>
            <ChildComponent />
        </UsuarioProvider>
    )
}