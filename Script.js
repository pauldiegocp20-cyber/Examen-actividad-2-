<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Promedio de Notas</title>

    <style>
        body{
            font-family: Arial;
            background-color: #f2f2f2;
            text-align: center;
            padding: 20px;
        }

        .contenedor{
            width: 400px;
            margin: auto;
            background: white;
            padding: 20px;
            border-radius: 10px;
        }

        input{
            width: 90%;
            padding: 10px;
            margin: 10px;
        }

        button{
            padding: 10px 20px;
            background-color: blue;
            color: white;
            border: none;
            cursor: pointer;
        }

        h2{
            margin-bottom: 20px;
        }
    </style>
</head>
<body>

    <div class="contenedor">

        <h2>Promedio de 5 Notas</h2>

        <input type="number" id="n1" placeholder="Nota 1">
        <input type="number" id="n2" placeholder="Nota 2">
        <input type="number" id="n3" placeholder="Nota 3">
        <input type="number" id="n4" placeholder="Nota 4">
        <input type="number" id="n5" placeholder="Nota 5">

        <button onclick="calcular()">Calcular</button>

        <h3 id="resultado"></h3>
        <h3 id="estado"></h3>

    </div>

    <script>

        function calcular(){

            let n1 = parseFloat(document.getElementById("n1").value);
            let n2 = parseFloat(document.getElementById("n2").value);
            let n3 = parseFloat(document.getElementById("n3").value);
            let n4 = parseFloat(document.getElementById("n4").value);
            let n5 = parseFloat(document.getElementById("n5").value);

            let promedio = (n1+n2+n3+n4+n5)/5;

            let estado = "";

            if(promedio >= 18){
                estado = "Excelente";
            }
            else if(promedio >= 14){
                estado = "Bueno";
            }
            else if(promedio >= 11){
                estado = "Regular";
            }
            else{
                estado = "Malo";
            }

            document.getElementById("resultado").innerHTML =
            "Promedio: " + promedio.toFixed(2);

            document.getElementById("estado").innerHTML =
            "Estado: " + estado;
        }

    </script>

</body>
</html>