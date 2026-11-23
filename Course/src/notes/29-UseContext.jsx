// ^UseContext
// ^UseContext es un hook de React que permite a los componentes acceder al contexto de manera más sencilla y directa, evitando la necesidad de pasar props manualmente a través de múltiples niveles de componentes. Esto de manera sencilla quiere decir que como vimos en la seccion anterior mediante React Router DOM podemos navegar entre diferentes componentes sin que se actualice nuestra pagina. Por lo que ahora con UseContext podemos compartir datos y funciones entre componentes sin tener que pasar props de un componente a otro, lo que facilita la gestión del estado global de la aplicación. Pudiendo resumirlo como que UseContext la cual nos permite proveer a componentes hijos de sierta informacion o datos que pueden ser consumidos por estos componentes hijos sin necesidad de pasar props manualmente a través de cada nivel del árbol de componentes, lo que simplifica la gestión del estado y la comunicación entre componentes en una aplicación React. Un ejemplo muy practico podria ser el tener 2 tipos diferentes de usuarios siendo administrador y el usuario comun, donde el administrador tendra acceso a ciertas funcionalidades que el usuario comun no tendra, por lo que podemos usar UseContext para compartir la informacion del tipo de usuario entre todos los componentes que lo necesiten, sin tener que pasar props manualmente a través de cada nivel del árbol de componentes, lo que simplifica la gestión del estado y la comunicación entre componentes en una aplicación React y evitando asi que el usuario ingrese de manera manual su informacion de tipo de usuario o que la pagina busque de manera manual la informacion del tipo de usuario, ya que esta informacion sera compartida de manera automatica entre los componentes que lo necesiten.
// ~Importacion de useContext y createContext desde React.
// ~Como bien vimos en secciones previas cuando se implementa algun hook de React, es necesario importar dicho hook desde la libreria de React, en este caso importamos useContext y createContext desde React, donde useContext nos permite acceder al contexto en un componente funcional y createContext nos permite crear un contexto que puede ser compartido entre componentes. Por lo que medianrte 'import { createContext } from 'react';' estamos importando la funcion createContext desde la libreria de React, la cual una vezd declarada podremos utilizar para crear un contexto que puede ser compartido entre componentes, permitiendo asi que los componentes hijos puedan acceder a la informacion del contexto sin necesidad de pasar props manualmente a traves de cada nivel del arbol de componentes, lo que simplifica la gestion del estado y la comunicacion entre componentes en una aplicacion React.
import { createContext } from 'react';

// ~Declaración y creación de un contexto con createContext.
// ~El uso e implementación de useContext esta dividido en dos partes siendo la primera su declaracion y creación de un contexto mediante la funcion createContext y la segunda su consumo mediante el hook useContext, por lo que para poder declarar y usar a useContext es necesario primero crear un contexto mediante la funcion createContext, la cual nos permite crear un contexto que puede ser compartido entre componentes, permitiendo asi que los componentes hijos puedan acceder a la informacion del contexto sin necesidad de pasar props manualmente a traves de cada nivel del arbol de componentes, lo que simplifica la gestion del estado y la comunicacion entre componentes en una aplicacion React. Por lo que mediante 'const nombreContexto = createContext();' estamos creando un contexto llamado UserContext, el cual podra ser compartido entre componentes, permitiendo asi que los componentes hijos puedan acceder a la informacion del contexto sin necesidad de pasar props manualmente a traves de cada nivel del arbol de componentes, lo que simplifica la gestion del estado y la comunicacion entre componentes en una aplicacion React.
const DineroContext = createContext();

// ~Proveer del contexto.
// ~Para poder proveer del contexto a los componentes hijos, es necesario ya tener declarado y creado un contexto mediante la funcion createContext, por lo que una vez tenemos esto hecho podremos ahora proveer del contexto a los componentes hijos mediante un componente proveedor, el cual sera el encargado de envolver a los componentes hijos y proporcionarles acceso al contexto. Por lo que deberemos primeramente declarar un componente comun, en el cual lo convertiremos en un componente proveedor, por lo que para esto es necesa4rio integrarle a nuestro componente un parametro el cual sera el encargado de recibir a los componentes hijos, ademas este componente debera de rtetornar a nuestra constante de tipo createContext, e el cual se mandara llamar dentro del return como un componente proveedor y como etiqueta mediante <nombreContexto.Provider> y dentro de este componente proveedor se debera de colocar a los componentes hijos mediante {children} que recibimos de parametro, los cuales seran recibidos mediante el parametro declarado en nuestro componente proveedor. ademas de que dentro de la etiqueta de nuestro componente proveedor se debera de colocar un valor mediante el atributo value, el cual sera el encargado de proporcionar la informacion del contexto a los componentes hijos, por lo que este valor puede ser un objeto, un array, una funcion o cualquier otro tipo de dato que queramos compartir entre los componentes hijos. Por lo que mediante 'export const ejemploProvider = ({ children }) => { return ( <UserContext.Provider value={{ pais: 'Mexico', moneda: 'MXN' }}> {children} </UserContext.Provider> ) }' estamos creando un componente proveedor llamado ejemploProvider, el cual recibe a los componentes hijos mediante el parametro children y les proporciona acceso al contexto UserContext mediante el componente proveedor UserContext.Provider, el cual tiene un valor de tipo objeto con las propiedades pais y moneda, las cuales seran compartidas entre los componentes hijos que consuman este contexto.
export const Proveedor = ({ children }) => {
    return (
        <DineroContext.Provider value={{ pais: 'Mexico', moneda: 'MXN' }}>
            {children}
        </DineroContext.Provider>
    )
}

// ~Uso del contexto en un componente hijo.
// ~Para poder usar el contexto en un componente hijo, es necesario ya tener declarado y creado un contexto mediante la funcion createContext y haberlo provisto a los componentes hijos mediante un componente proveedor, por lo que una vez tenemos esto hecho podremos ahora usar el contexto en un componente hijo mediante el hook useContext, el cual nos permite acceder al contexto en un componente funcional. Por lo que para esto es necesario importar el hook useContext desde la libreria de React, ademas de declarar dentro del componente hijo una constante la cual sera la encargada de recibir el valor del contexto mediante el hook useContext, el cual recibe como parametro el contexto que queremos consumir, por lo que este valor puede ser un objeto, un array, una funcion o cualquier otro tipo de dato que queramos compartir entre los componentes hijos. Por lo que mediante 'const { pais, moneda } = useContext(UserContext);' estamos declarando una constante llamada pais y moneda, las cuales reciben el valor del contexto UserContext mediante el hook useContext, el cual nos permite acceder al contexto en un componente funcional.
const MainComponent = () => {
    const { pais, moneda } = useContext(DineroContext);
    return (
        <>
            <div>HomeComponent</div>
            <p>Pais: {pais}</p>
            <p>Moneda: {moneda}</p>
        </>
    )
}


const user = {
    nombre: 'Juan',
    tecnologia: 'React',
    mail: 'juan@gmail.com'
}


const UserContext = createContext();

export const HomeComponent = () => {
    const { user } = useContext(UserContext);
    return (
        <>
            <div>HomeComponent</div>
            <p>Nombre: {user.nombre}</p>
            <p>Tecnologia: {user.tecnologia}</p>
            <p>Mail: {user.mail}</p>
        </>
    )
}


export const UsuarioProvider = ({ children }) => {
    return (
        <UserContext.Provider value={{ user }}>
            {children}
        </UserContext.Provider>
    )
}




