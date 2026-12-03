# Pruebas de API: excursiones, incidencias y medidas

Base URL: `https://4mllsmrbvi.execute-api.us-east-1.amazonaws.com`


## Caso 1: alta y listado de excursiones



curl -i -X POST "$api_url/excursiones" \
  -H 'Content-Type: application/json' \
  -d '{"nombre":"Ruta de las ermitas","duracionHoras":4,"comarca":"Somontano"}'

curl -i "$api_url/excursiones"



## Caso 2: crear, listar y modificar una incidencia

excursion_id=1796297694997
incidencia_1=1796298305019

curl -i -X POST "$api_url/excursiones/$excursion_id/incidencias" \
  -H 'Content-Type: application/json' \
  -d '{"descripcion":"Tramo del sendero cortado","prioridad":1,"ubicacion":"Cruce del kilometro 2"}'

curl -i "$api_url/excursiones/$excursion_id/incidencias"

curl -i "$api_url/excursiones/$excursion_id/incidencias/$incidencia_1"

curl -i -X POST "$api_url/excursiones/$excursion_id/incidencias/$incidencia_1" \
  -H 'Content-Type: application/json' \
  -d '{"prioridad":3}'

curl -i "$api_url/excursiones/$excursion_id/incidencias"

## Caso 3: crear y listar medidas correctivas


curl -i -X POST "$api_url/medidas-correctivas" \
  -H 'Content-Type: application/json' \
  -d '{"nombre":"Actualizar el itinerario","categoria":"preventiva"}'

curl -i -X POST "$api_url/excursiones/medidas-correctivas" \
  -H 'Content-Type: application/json' \
  -d '{"nombre":"Marcar el desvio","categoria":"correccion"}'

curl -i "$api_url/medidas-correctivas"



## Caso 4: crear incidencias y vincular medidas

excursion_id=1796297694997
incidencia_1=1796298305019
incidencia_2=1796299278876
medida_1=1796298708975
medida_2=1796298709397

curl -i -X POST "$api_url/excursiones/$excursion_id/incidencias" \
  -H 'Content-Type: application/json' \
  -d '{"descripcion":"Señal del itinerario confusa","prioridad":2,"ubicacion":"Desvio a la ermita"}'

curl -i -X POST "$api_url/incidencias/$incidencia_1/medidas" \
  -H 'Content-Type: application/json' \
  -d "{\"medidaId\":\"$medida_1\",\"observacion\":\"comprobar el resultado(cruce del kilometro 2).\"}"

curl -i -X POST "$api_url/incidencias/$incidencia_1/medidas" \
  -H 'Content-Type: application/json' \
  -d "{\"medidaId\":\"$medida_2\",\"observacion\":\"registrar la actuacion(cruce del kilometro 2).\"}"

curl -i -X POST "$api_url/incidencias/$incidencia_2/medidas" \
  -H 'Content-Type: application/json' \
  -d "{\"medidaId\":\"$medida_1\",\"observacion\":\"comprobar la segunda zona(desvio a la ermita).\"}"

curl -i "$api_url/incidencias/$incidencia_1/medidas"
curl -i "$api_url/incidencias/$incidencia_2/medidas"
