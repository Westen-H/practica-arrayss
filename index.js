  
    console.log(" ")
    console.log("============================== 1 ==============================")   
    // #region 1. Obtener el primer elemento del array
        const array1 = ['manzana', 'banana', 'cereza'];
        function primerElemento () {
          console.log(array1[0])  
        }
        primerElemento();        

    // #endregion
    

    // #region 2. Obtener el último elemento del array
    console.log(" ")
    console.log("============================== 2 ==============================")    
    const array2 = [10, 20, 30, 40, 50];
    function obtenerUlt () {
            let ultimoArray = null;
            for (let i = 0; i < array2.length; i++) {
                ultimoArray = array2[i]
            } 
            console.log(ultimoArray)           
        }
        obtenerUlt();
    // alternativa corta const ultimoArray = array2[array2.lenght -1]
        

    // #endregion
    
    
    // #region 3. Agregar un elemento al inicio del array
    console.log(" ")
    console.log("============================== 3 ==============================")    
    const array3 = [2, 4, 6, 8];
    function agregar () {
            array3.unshift(3)
            console.log(array3)            
        }

        agregar()
    // #endregion
    
    
    // #region 4. Eliminar el primer elemento del array
    console.log(" ")
    console.log("============================== 4 ==============================")    
    const array4 = ['a', 'b', 'c', 'd'];
    function eliminarPrim () {
            array4.shift()
            console.log(array4) 
        }

        eliminarPrim()
    // #endregion
    
    
    // #region 5. Agregar un elemento al final del array
    console.log(" ")
    console.log("============================== 5 ==============================")    
    const array5 = ['sol', 'luna', 'estrella'];
    function agregarFinal () {
            array5.push("cometa")
            console.log(array5)            
        }

        agregarFinal();
    // #endregion
    
    
    // #region 6. Eliminar el último elemento del array
    console.log(" ")
    console.log("============================== 6 ==============================")    
    const array6 = [100, 200, 300, 400];
    function eliminarUlt () {
            array6.pop()
            console.log(array6)
        }

        eliminarUlt();
    // #endregion
    
    
    // #region 7. Combinar dos arrays
    console.log(" ")
    console.log("============================== 7 ==============================")    
    const array7 = ['rojo', 'verde'];
    const array7b = ['azul', 'amarillo'];
        function cambiarArray () {
            return array7.concat(array7b);
        }
    
         console.log(cambiarArray());
    // #endregion


    // #region 8. Encontrar si un array incluye un elemento
    console.log(" ")
    console.log("============================== 8 ==============================")    
    const array8 = [1, 3, 5, 7, 9];
        function encontrar () {
            console.log(array8.includes(4)) 
        }
       
        encontrar()
    // #endregionconst elemento8 = 5;


    // #region 9. Buscar el índice de un elemento
    console.log(" ")
    console.log("============================== 9 ==============================")    
    const array9 = ['perro', 'gato', 'pez', 'pájaro'];
        function buscarIndice (array9, elemento) {
           return array9.indexOf(elemento);         
        }
    
        console.log(buscarIndice(array9, "leon"));
        console.log(buscarIndice(array9, "gato"));
    // #endregion


    // #region 10. Reemplazar un elemento en un array    
    console.log(" ")
    console.log("============================== 10 ==============================")
        const array10 = [10, 20, 30, 40, 50];
            function remplazarElemento(array10,indice, nuevoValor) {
                array10[indice] = nuevoValor
                return array10; 
        }
        console.log(remplazarElemento(array10, 3, 100));
    // #endregionconst nuevoValor10 = 99;


    // #region 11. Sumar todos los elementos del array
 console.log(" ")   
 console.log("============================== 11 ==============================")    
    const array11 = [5, 15, 25, 35];
        function sumarElementosDeArray (array11) {
            return array11.reduce((acumlador, numero) => acumlador + numero, 0)
        }
    console.log(sumarElementosDeArray(array11))

    // #endregion
   

    // #region 12. Multiplicar todos los elementos del array
    console.log(" ")
    console.log("============================== 12 ==============================")    
    const array12 = [1, 2, 3, 4, 5];
        function multiplicarElementos(array12, valor) {
            return array12.map(multiplicar => multiplicar * valor )
        }
    console.log(multiplicarElementos(array12, 3))    
    
    // #endregionconst multiplicador12 = 3;


    // #region 13. Filtrar números mayores a un valor
    console.log(" ")
    console.log("============================== 13 ==============================")    
    const array13 = [3, 6, 9, 12, 15];
        function filtrarNum (array13, numero) {
            return array13.filter(mayores => numero > mayores )
        }

    console.log(filtrarNum(array13, 9))    
    
    // #endregionconst valor13 = 8;


    // #region 14. Verificar si todos los elementos son mayores a un número
    console.log(" ")
    console.log("============================== 14 ==============================")    
    const array14 = [21, 22, 23, 24];
        function verificarSiMayores(array14, numero) {
            return array14.every(mayores => numero > mayores )
        }
    console.log(verificarSiMayores(array14, 8));
    console.log(verificarSiMayores(array14, 80))    
    
    // #endregionconst minimo14 = 20;
  

    // #region 15. Obtener el primer elemento que cumple una condición
    console.log(" ")
    console.log("============================== 15 ==============================")    
    const array15 = [2, 4, 6, 8, 10];
        function primerValor(array15, valor) {
            return array15.find(primero => primero > valor);
        }
    console.log(primerValor(array15, 5))    
    
    // #endregionconst condicion15 = 5;


    // #region 16. Imprimir cada elemento del array
    console.log(" ")
    console.log("============================== 16 ==============================")    
    const array16 = [11, 22, 33, 44];
        function imprimarArray (array16) {
            return array16.forEach(imprimir => console.log(imprimir))
        }
    console.log(imprimarArray(array16))
        
    // #endregion
  
  
    // #region 17. Crear un array con el doble de cada número
    console.log(" ")
    console.log("============================== 17 ==============================")    
    const array17 = [3, 7, 1, 9];
        function doblarArray () {
            return array17. map(doblar => doblar*2)
        }

    console.log(doblarArray())

    // #endregion
    
   
    // #region 18. Convertir un array de nombres en mayúsculas
    console.log(" ")
    console.log("============================== 18 ==============================")    
    const array18 = ['ana', 'luis', 'maría', 'juan'];
        function arrayMAyusculas () {
            return array18.map(mayusculas => mayusculas.toUpperCase())
        }

    console.log(arrayMAyusculas())
    // #endregion

    
 
 
    