// Contenido de "El ratito". Se puede ampliar: añade líneas con el mismo formato.
const DATOS={
// Palabras de 5 letras para adivinar
palabras:`abeja abril abrigo acera aguja aldea altar amigo ancla anillo apodo arena arroz avena aviso bache baile balsa banco banda barba barca barco barro bingo bolsa bomba brazo brisa broma bruja bueno burro cable cabra calle calma campo canal caoba carne carro carta casco cerca cerdo cesta chapa chico cielo cinta circo clase clavo cobre coche cofre comida conde copla coral corona correo costa crema cuero cueva cuna danza dedal delta disco ducha duque enero época feria fideo fiesta firma flaca flan flauta flecha fresa fruta fuego fuente gafas gallo ganso garza genio globo golpe gorra grano gripe grúa guapo guiso hacha hielo hierba hogar horno hotel hucha huevo huerta jabón jarra jaula joven joyas juego labio lápiz leche lento letra libro limón lince lista llave lluvia lomos lunes madre magia manta marco mareo marzo melón menta mesón metro miedo monja monte moras mosca mujer mundo museo naipe nariz nieto nieve noche novio novela nube nuera oliva olivo ovejas oveja padre palma panal papel pared parra pasta patio pavos pecas pedal peine perla perro piano pilar pinar pinza pista plato playa plaza pluma poeta pollo pomelo postre pozos prado prima pulga pulpo queso radio rampa ratón regla reina reloj remos rosal rubio rueda sabio salsa salud salto santo sastre selva señal siesta silla sirena sobre sopas sordo suave sueño suelo suegra talco tango tarde tarta tecla techo tejado tenis tigre tinta toldo tomate torre torta toros trapo trece tren trigo trozo trucha tumba turno uvas vacas vapor vejez velas verja viaje viejo viento viuda volante yerno yogur zorro zurdo`.split(' '),
// Grupos: tema | tipo | palabras. Dos temas del mismo tipo no salen juntos.
grupos:`Frutas|fruta|manzana pera naranja limón plátano fresa melón uva kiwi piña lima
Verduras|huerta|lechuga acelga espinaca coliflor pepino calabacín zanahoria berenjena puerro
Animales de granja|animal|vaca oveja gallina cerdo cabra burro caballo pavo
Animales de la selva|animal|león tigre mono elefante jirafa cebra hipopótamo
Aves|animal|gorrión paloma cigüeña águila golondrina búho loro canario
Peces|mar|sardina merluza bacalao atún trucha salmón lubina dorada
Marisco|mar|gamba mejillón almeja langosta cangrejo percebe ostra
Insectos|animal|mosca abeja hormiga mosquito avispa grillo cucaracha
Flores|flor|rosa clavel margarita tulipán azucena geranio amapola girasol
Árboles|arbol|pino roble olivo encina ciprés chopo castaño olmo laurel
Colores|color|rojo azul verde amarillo negro blanco morado gris rosa naranja castaño
Días de la semana|tiempo|lunes martes miércoles jueves viernes sábado domingo
Meses|tiempo|enero febrero abril mayo junio agosto octubre
Estancias de la casa|casa|cocina salón baño dormitorio pasillo comedor despensa
Muebles|casa|mesa silla armario sofá cama cómoda estantería
Cosas de cocina|cocina|sartén olla cazo colador cucharón rallador batidora
Lo que hay en la mesa|cocina|plato vaso cuchara tenedor cuchillo servilleta mantel
Herramientas|taller|martillo sierra alicates serrucho taladro tenazas lima pala
Ropa|ropa|camisa falda pantalón jersey abrigo chaqueta blusa
Calzado|ropa|zapato bota sandalia zapatilla alpargata zueco chancla
Partes del cuerpo|cuerpo|brazo pierna rodilla codo hombro espalda tobillo
Partes de la cara|cuerpo|nariz boca ojo frente mejilla barbilla ceja
Familia|gente|abuelo tío primo sobrino nieto cuñado suegra yerno
Oficios|gente|panadero fontanero médico maestro albañil carnicero peluquero
Instrumentos de música|musica|guitarra piano violín flauta tambor trompeta arpa
Bailes|musica|jota sevillana pasodoble vals tango rumba chotis
Deportes|deporte|fútbol tenis baloncesto ciclismo natación atletismo balonmano
Juegos de mesa|juego|parchís oca dominó ajedrez damas bingo
Palos y figuras de la baraja|juego|oros copas espadas bastos sota caballo rey
Medios de transporte|viaje|tren avión autobús barco coche tranvía bicicleta
Ciudades de España|lugar|Sevilla Bilbao Zaragoza Valencia Cádiz Toledo Burgos
Países de Europa|lugar|Francia Italia Portugal Grecia Suecia Polonia Austria
Capitales|lugar|París Roma Lisboa Londres Berlín Viena Atenas
Ríos de España|agua|Ebro Tajo Duero Guadiana Guadalquivir Júcar Segura
Islas de España|agua|Mallorca Menorca Ibiza Tenerife Lanzarote Formentera
Planetas|cielo|Mercurio Venus Tierra Marte Júpiter Saturno Neptuno
El tiempo que hace|cielo|lluvia nieve viento niebla granizo tormenta sol
Platos de cuchara|comida|cocido fabada lentejas gazpacho potaje caldereta sopa
Embutidos|comida|chorizo salchichón morcilla jamón lomo butifarra mortadela
Quesos|comida|manchego cabrales mozzarella parmesano gruyer tetilla brie
Dulces de Navidad|dulce|turrón polvorón mazapán roscón peladilla mantecado
Postres|dulce|flan natillas helado cuajada tarta mousse yogur
Bebidas|bebida|agua vino cerveza café zumo sidra leche
Especias y hierbas|especia|pimienta orégano canela perejil azafrán comino laurel tomillo
Metales|material|hierro cobre oro plata plomo aluminio estaño
Piedras preciosas|joya|diamante rubí esmeralda zafiro topacio amatista
Joyas y adornos|joya|anillo collar pulsera pendiente broche reloj cadena
Cosas del colegio|escuela|lápiz goma cuaderno pizarra tiza mochila regla tijeras
Cosas de costura|taller|aguja hilo dedal botón alfiler tijeras cremallera
Cosas del baño|aseo|jabón peine toalla champú esponja cepillo colonia
Cosas de playa|verano|sombrilla toalla bañador arena flotador hamaca pala
Escritores españoles|famosos|Cervantes Lorca Machado Galdós Quevedo Unamuno Delibes
Pintores|famosos|Goya Velázquez Picasso Dalí Murillo Sorolla Miró
Figuras geométricas|forma|círculo cuadrado triángulo rombo óvalo rectángulo pentágono
Edificios del pueblo|pueblo|iglesia ayuntamiento escuela farmacia mercado estación molino
Frutos secos|seco|nuez almendra avellana pistacho cacahuete piñón anacardo
Legumbres|huerta|garbanzo lenteja alubia haba guisante soja
Cosas que tienen ruedas|viaje|carro patín bicicleta coche camión tractor moto remolque triciclo
Cosas que dan luz|luz|vela lámpara linterna farola bombilla candil faro sol luna`.split('\n').map(l=>{const[t,k,w]=l.split('|');return{t,k,w:w.split(' ')}}),
// Crucigrama: palabra|definición
cruci:`sol|Estrella que nos da luz y calor
pan|Se compra en la panadería
sal|Se echa a la comida para darle sabor
mar|Agua salada con olas
rey|Lleva corona y manda en un reino
oro|Metal amarillo de las joyas
ojo|Sirve para ver
pie|Lo metes en el zapato
luz|Lo que da una bombilla
red|La usan los pescadores
miel|La hacen las abejas
café|Bebida caliente que despeja por la mañana
vino|Bebida que se hace con uvas
agua|Sale del grifo
sopa|Plato caliente de cuchara, a veces con fideos
flan|Postre de huevo con caramelo
queso|Se hace con leche y le gusta al ratón
huevo|Lo pone la gallina
arroz|Grano principal de la paella
jamón|Se corta en lonchas; el ibérico es el más famoso
aceite|Líquido que se saca de la aceituna
tomate|Rojo, y base del gazpacho
limón|Fruta amarilla y muy ácida
cebolla|Hace llorar al cortarla
patata|Con huevo hace la tortilla española
turrón|Dulce navideño de almendra
gato|Animal que maúlla
perro|Animal que ladra
vaca|Da leche y dice «mu»
burro|Animal de orejas largas que rebuzna
gallo|Canta al amanecer
oveja|De ella sale la lana
toro|Animal de la plaza de Las Ventas
pato|Ave que nada y dice «cua»
rana|Animal verde que salta y croa
león|El rey de la selva
abeja|Insecto que hace miel
mosca|Insecto pesado que vuela por la cocina en verano
caballo|Animal que se monta con silla y riendas
conejo|Animal de orejas largas que come zanahorias
paloma|Ave que abunda en las plazas
cigüeña|Ave que anida en los campanarios
mesa|Mueble donde se come
silla|Mueble para sentarse
cama|Mueble para dormir
sofá|Asiento largo del salón
puerta|Se abre para entrar en casa
ventana|Se abre para ventilar
llave|Abre la cerradura
reloj|Da la hora
espejo|En él te ves la cara
horno|En la cocina, sirve para asar
nevera|Mantiene fría la comida
escoba|Sirve para barrer
manta|Abriga en la cama
almohada|Se pone bajo la cabeza al dormir
cuchara|Cubierto para la sopa
plato|En él se sirve la comida
vaso|En él se bebe agua
taza|En ella se toma el café con leche
sartén|En ella se fríen los huevos
jabón|Hace espuma y limpia las manos
peine|Sirve para arreglarse el pelo
toalla|Sirve para secarse
gafas|Ayudan a ver mejor
abrigo|Prenda larga para el frío
falda|Prenda que va de la cintura hacia abajo
camisa|Prenda con cuello y botones
zapato|Calzado que suele llevar cordones
bufanda|Abriga el cuello
gorra|Cubre la cabeza y tiene visera
anillo|Joya que va en el dedo
aguja|Con hilo, sirve para coser
dedal|Protege el dedo al coser
botón|Se mete en el ojal
mano|Tiene cinco dedos
nariz|Sirve para oler
boca|Sirve para hablar y comer
oreja|En ella se pone el pendiente
rodilla|Articulación de la pierna
codo|Articulación del brazo
diente|Lo cuida el dentista
abuela|Madre de tu madre
nieto|Hijo de tu hijo
padre|Marido de la madre
hermano|Hijo de tus mismos padres
suegra|Madre de tu marido o de tu mujer
novia|Va de blanco en la boda
médico|Te atiende en el centro de salud
maestro|Enseña en la escuela
cura|Dice misa
playa|Tiene arena y está junto al mar
río|El Ebro, por ejemplo
monte|Elevación del terreno, con pinos o encinas
isla|Tierra rodeada de agua
nube|De ella cae la lluvia
nieve|Cae blanca en invierno
lluvia|Cae del cielo y obliga a abrir el paraguas
viento|El cierzo es uno
luna|Se ve de noche y a veces está llena
árbol|Tiene tronco, ramas y hojas
rosa|Flor con espinas
pino|Árbol que da piñas
olivo|Árbol que da aceitunas
trigo|Cereal con el que se hace el pan
uva|Se comen doce en Nochevieja
pera|Fruta con forma de bombilla
fresa|Fruta roja que se toma con nata
sandía|Fruta grande, verde por fuera y roja por dentro
naranja|Fruta con la que se hace zumo en el desayuno
enero|Primer mes del año
abril|Mes de «aguas mil»
lunes|Primer día de la semana
verano|Estación del calor
noche|Cuando sale la luna
siesta|Se duerme después de comer
fiesta|Celebración con música y baile
boda|Ceremonia en la que se casan dos personas
regalo|Se da en los cumpleaños
tarta|Lleva velas en los cumpleaños
baile|Se hace al ritmo de la música
jota|Baile típico de Aragón
guitarra|Tiene seis cuerdas y suena en el flamenco
piano|Instrumento de teclas blancas y negras
radio|Se escucha, pero no tiene imagen
libro|Tiene páginas y se lee
carta|Se mete en un sobre
sello|Se pega en el sobre
lápiz|Sirve para escribir y se borra con goma
periódico|Trae las noticias del día
teatro|Lugar donde actúan los actores en un escenario
cine|Lugar donde se ven películas en pantalla grande
circo|Tiene carpa, payasos y trapecistas
naipe|Carta de la baraja
dominó|Juego de fichas con puntos
bingo|Juego de cartones en el que se cantan números
oca|Juego de mesa: «y tiro porque me toca»
tren|Va por raíles
barco|Navega por el mar
avión|Vuela y lleva pasajeros
coche|Tiene cuatro ruedas y volante
rueda|Es redonda y la bicicleta tiene dos
calle|Por ella se pasea en la ciudad
plaza|Lugar abierto del pueblo, a menudo con fuente
iglesia|Tiene campanario
puente|Sirve para cruzar el río
torre|La Eiffel es una
farola|Alumbra la calle por la noche
banco|Asiento del parque, y también donde se guarda el dinero
museo|El Prado es uno
quijote|El hidalgo de La Mancha
Goya|Pintor de «La maja desnuda»
Roma|Capital de Italia
París|Capital de Francia
Madrid|Capital de España
Soria|Capital de provincia de Castilla y León, junto al Duero
Cádiz|Ciudad andaluza famosa por su carnaval
Teruel|La ciudad de los Amantes
Huesca|Capital de provincia aragonesa, cerca del Pirineo
diez|Dos veces cinco
siete|Los días de una semana
doce|Una docena
cien|Diez veces diez
cero|Número redondo que no vale nada
rojo|Color del tomate maduro
verde|Color de la hierba
azul|Color del cielo despejado
negro|Color del carbón
frío|Lo que hace en invierno
beso|Se da con los labios
risa|La provoca un buen chiste
sueño|Lo tienes cuando bostezas
amigo|Persona con la que tienes mucha confianza`.split('\n').map(l=>l.split('|'))
};
if(typeof module!=='undefined')module.exports=DATOS;
