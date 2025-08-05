# Examen

1.  Si necesitas trabajar en un proyecto antiguo que requiere una versión específica de Node.js, ¿qué herramienta deberías usar para cambiar entre versiones?
    nvm (Node Version Manager)
2.  Si tienes un proyecto que funciona con Node.js 22.14 y quieres probarlo con la última versión, ¿qué comando usarías para cambiar a la versión más reciente?
    nvm install latest - X --- nvm use 23
3.  Si quisieras crear un paquete en Node.js que maneje fechas en diferentes formatos, ¿cuál sería el primer paso para inicializar el proyecto?
    Usar 'npm init -y' para crear un package.json con configuraciones por defecto.
4.  Si necesitas que una función de tu paquete devuelva la fecha en un formato específico por país, ¿cómo lo implementarías?
    Usar 'toLocaleDateString' con el código de idioma y país.
5.  Si necesitas mostrar una advertencia en la consola de Node.js, ¿qué método deberías utilizar?
    console.warn
6.  Si deseas representar un conjunto de datos en formato de tabla en la consola, ¿qué método deberías usar?
    console.table
7.  Si necesitas reiniciar un contador en Node.js, ¿qué método de console deberías usar?
    console.countReset
8.  Para agrupar mensajes en la consola de Node.js, ¿qué método deberías utilizar?
    console.group
9.  Si quieres mostrar un mensaje solo cuando una condición es falsa en Node.js, ¿qué método de console es el adecuado?
    console.assert
10. Si necesitas obtener la arquitectura del sistema operativo en una aplicación Node.js, ¿qué método del módulo 'os' deberías usar?
    os.arch()
11. Para desarrollar una aplicación de monitoreo que muestre la memoria libre del sistema, ¿qué método del módulo 'os' sería más adecuado?
    os.freemem()
12. Si quisieras mostrar el tipo de sistema operativo en la consola, ¿cuál de las siguientes opciones sería la correcta?
    os.type()
13. Para convertir un texto en un hash utilizando el módulo 'crypto' en Node.js, ¿qué algoritmo es más adecuado para aplicaciones de seguridad de alto nivel?
    SHA-256
14. Si quisieras convertir el uso de memoria de un proceso de bytes a megabytes en Node.js, ¿qué operación matemática deberías realizar?
    Multiplicar el valor en bytes por 1024 dos veces - X --- Dividir el valor en bytes entre 1024 dos veces
15. ¿Cuál es la mejor manera de ejecutar una función en Node.js que se repita cada cierto intervalo de tiempo?
    Usar setInterval
16. ¿Qué método utilizarías para ejecutar una función en la próxima iteración del bucle de eventos en Node.js?
    setTimeout - X
17. Si necesitas procesar un archivo de texto muy grande sin cargarlo completamente en memoria, ¿qué técnica de Node.js deberías usar?
    Streams
18. Si encuentras un error al intentar leer un archivo con streams en Node.js, ¿qué evento deberías manejar para capturar este error?
    error
19. Si necesitas almacenar temporalmente datos binarios de tamaño fijo en Node.js, ¿qué método de Buffer deberías usar?
    Buffer.alloc
20. ¿Cuál es la ventaja de usar el flag --watch en Node.js al desarrollar un servidor HTTP?
    Permite reiniciar automáticamente el servidor al detectar cambios en el código.
21. ¿Qué método HTTP de Node.js se utiliza para enviar una respuesta con un mensaje 'Hello World'?
    res.writeHead para establecer el estado y res.end para enviar el mensaje.
22. Si deseas enviar un video desde un servidor Node.js al navegador en fragmentos, ¿qué técnica deberías usar?
    Streams para enviar el video en chunks
23. Si necesitas verificar el tamaño de un archivo de video antes de enviarlo desde un servidor Node.js, ¿qué método deberías usar?
    fs.statSync para obtener el tamaño del archivo
24. Si deseas crear un programa en Node.js que genere un número aleatorio entre dos valores proporcionados por el usuario, ¿qué método de JavaScript deberías usar para obtener un número aleatorio?
    Math.random()
25. Si quieres que tu programa en Node.js acepte argumentos desde la terminal, ¿qué propiedad del objeto 'process' deberías usar para capturarlos?
    process.stdin - X
26. Al trabajar con módulos nativos en Node.js, ¿cuál de las siguientes opciones es un módulo nativo que puedes utilizar sin instalación adicional?
    fs para el manejo de sistemas de archivos
27. Si necesitas que un módulo en Node.js se ejecute de manera asíncrona por diseño, ¿qué sistema de módulos deberías elegir?
    ES Modules
28. Si estás desarrollando un nuevo proyecto en Node.js con la versión 18 o superior, ¿qué sistema de módulos es más recomendable utilizar?
    ES Modules con import/export
29. Al trabajar con módulos nativos en Node.js, ¿cuál de las siguientes opciones es un módulo nativo que puedes utilizar sin instalación adicional?
    fs para el manejo de sistemas de archivos
30. Si necesitas que un módulo en Node.js se ejecute de manera asíncrona por diseño, ¿qué sistema de módulos deberías elegir?
    ES Modules
