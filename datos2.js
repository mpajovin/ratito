// Ampliación de contenido: se usa a partir del 31 de diciembre de 2026. Mismo formato que datos.js.
const DATOS2={
palabras:`abeto actor adiós ajedrez alero algas aliño altura andén antena apuro arado ardor aroma arroyo asado ascua aseos astro ático atlas aurora avión ayuda azada bahía bañera barrio batín baúl bebida belén besos bicho bidón bingo boina bollo bolso bomba bosque botas botín boxeo brasa brazo breva brocha broche bruma bucle buena burla butaca cadena calor canoa canto cañón capas capital cariño carpa casta causa cebra cejas cerro chal chicle chile chino chiste chorro cigarro cinco cisne clima cofia cofre colina collar comba conejo copas corcho cordón corte crepe cromo cruce cuadro cubos cuello cuento cuota curva dados dardo dátil deber dicho dieta diosa dique disco doble dolor drama ducha dulce duelo dueño edad ensayo error etapa euros faena falda fango farol fauna feliz ferry fibra ficha fijar final finca fleco flora fluor folio fondo forro fosas freno fresco fruto fuera fuerza funda furia gaita galgo ganas garra gasto gente gesto girar gotas grada grifo grito grumo grupo guante guiño gusto haber habas hebra helado héroe himno hojas honor horas hueco hueso humor igual jamón jerez jinete jota jugar juicio junco junta labor lacio ladra ladrón largo latas lazos lejos lento leona letal licor lidia lindo línea lirio llano llama lleno llanta local lonja lucha lugar madera maíz malla mando manga manos mapas marca marea mayor medio mejor merlo mesas miel minas minuto misa mitad moda molde momia moneda monte mosto motor mover multa nabos nácar nadar nevada nogal notas novia nuevo oasis ocaso oeste ojeras olmos ondas opera orden oreja ostra otoño pacto palco pañal papada parar parto pasos patas pausa pecho pelea penas peñón pesca peste petaca piedra pieza pinta pintor piojo piña pista pizca plaga plano plaza plomo pobre podio polca polen polvo poros porra potro prisa prosa puente puerta puñal punto pupila queja quince rabia raíz ramas rampa rango raspa rasgo ratos raya razón recta redes regar regalo renta resto reuma revés rezar rifle ritmo rival rizos roble rodar ronda ropas rosca rubor ruido rumba rumor rural sabor sacos salida salón saldo sanar savia secar sello senda serie serpa setas sidra siglo signo silbo sitio socio sofás solar sonar sonido sorbo sucio suela surco susto tabla tacón tallo tapas tapia tapiz tazas tecla temor tenor terco tieso timón tirar toque tordo toser trago traje trama trato trébol tribu trino tripa trono truco trueno turrón unión único usado vagón valla valle vapor varón vasos velero venda verbo verde verso vigas villa viola virus visita vista vocal vuelo yegua yedra yeso zanja zarza zueco`.split(' '),
grupos:`Crías de animales|animal|cachorro ternero cordero pollito potro lechón cabrito lobezno
Lo que se oye en la granja|sonido|ladrido maullido relincho mugido rebuzno balido cacareo
Casas de animales|animal|establo gallinero pocilga colmena nido madriguera perrera
Reptiles|animal|serpiente lagarto cocodrilo tortuga camaleón iguana víbora
Razas de perro|animal|galgo mastín caniche bulldog dálmata podenco chihuahua
Árboles frutales|arbol|manzano peral naranjo limonero cerezo higuera almendro ciruelo
Frutas de verano|fruta|cereza ciruela melocotón albaricoque higo sandía nectarina paraguaya
Setas|huerta|níscalo champiñón rebozuelo trufa boletus colmenilla
Cereales|huerta|trigo cebada avena centeno maíz arroz mijo
Tipos de pasta|comida|macarrones espaguetis fideos lasaña canelones raviolis tallarines
Tapas de bar|comida|croquetas aceitunas ensaladilla boquerones bravas calamares torreznos
Carnes|animal|pollo ternera cordero cerdo conejo pavo buey
Cosas de la panadería|dulce|magdalena bollo rosquilla ensaimada empanada bizcocho colín
Salsas|especia|mayonesa mostaza alioli bechamel vinagreta romesco pesto
Cosas del desayuno|bebida|tostada mermelada mantequilla cereales galletas cacao miel
Infusiones|especia|manzanilla poleo tila menta té rooibos
Licores|bebida|coñac anís ron ginebra vodka pacharán orujo
Electrodomésticos|casa|nevera lavadora horno microondas lavavajillas aspiradora tostadora
Ropa de cama|casa|sábana manta almohada colcha edredón funda
Cosas de limpiar|aseo|escoba fregona recogedor cubo bayeta lejía plumero estropajo
Partes de una casa|casa|tejado puerta ventana balcón escalera pared techo suelo
Partes de un coche|viaje|volante motor freno maletero embrague parabrisas retrovisor
Barcos|viaje|velero yate canoa lancha galeón crucero submarino
Cosas que vuelan|viaje|avión helicóptero cohete avioneta parapente cometa globo
Para el frío|ropa|bufanda gorro guantes anorak chaquetón orejeras pasamontañas
Para dormir o por dentro|ropa|pijama camisón calcetines calzoncillos sujetador medias batín
Para la cabeza|ropa|boina gorra chistera bombín casco sombrero pamela
Telas|tela|algodón lana seda lino pana terciopelo franela
Huesos|cuerpo|fémur costilla cráneo tibia vértebra pelvis clavícula
Órganos del cuerpo|cuerpo|corazón hígado pulmón riñón estómago cerebro bazo
Dedos de la mano|cuerpo|pulgar índice corazón anular meñique
Médicos|gente|pediatra cardiólogo oculista dentista cirujano dermatólogo
Gente del espectáculo|gente|actor cantante bailarín mago payaso acróbata humorista
Títulos de nobleza|gente|duque marqués conde barón príncipe infante vizconde
Cosas del botiquín|salud|tirita venda alcohol termómetro jarabe aspirina gasa
Piezas de ajedrez|juego|alfil torre peón dama caballo rey reina
Juegos de la calle|juego|escondite rayuela comba pillapilla canicas peonza petanca
Juguetes|juego|pelota peluche yoyó patinete puzle balancín sonajero cometa
Instrumentos de golpear|musica|pandereta bombo timbal castañuelas xilófono platillos maracas tambor
Estilos de música|musica|rock jazz flamenco ópera copla blues zarzuela
Cosas de una boda|fiesta|novia padrino madrina ramo arras velo banquete
Fiestas del año|fiesta|Navidad Carnaval Nochevieja Reyes Pascua Sanfermines Fallas
Cosas de Navidad|fiesta|belén villancico espumillón aguinaldo zambomba cabalgata polvorón
Cosas de cumpleaños|fiesta|globos tarta regalos piñata confeti serpentina
Cosas del circo|fiesta|carpa payaso trapecista domador malabarista equilibrista
Cosas de oficina|escuela|grapadora carpeta bolígrafo archivador impresora calculadora folio
Cosas para leer|lectura|novela periódico revista cuento tebeo diccionario enciclopedia
Signos de escritura|lectura|punto coma guion paréntesis comillas asterisco tilde
Asignaturas|escuela|matemáticas historia geografía latín física química religión
Números|numero|cuatro siete nueve trece veinte treinta cien mil
Medidas|numero|metro litro kilo gramo kilómetro tonelada hectárea
Momentos del día|tiempo|mañana tarde noche madrugada mediodía amanecer atardecer
Medidas del tiempo|tiempo|segundo minuto hora semana mes año siglo
Comunidades autónomas|lugar|Aragón Galicia Asturias Andalucía Extremadura Cataluña Navarra
Ciudades de Andalucía|lugar|Huelva Jaén Córdoba Málaga Almería Granada Cádiz Sevilla
Pueblos y ciudades de Aragón|lugar|Albarracín Jaca Calatayud Alcañiz Daroca Barbastro Tarazona Ejea
Países de América|lugar|México Cuba Perú Chile Argentina Colombia Uruguay Bolivia
Continentes|lugar|Europa Asia África América Oceanía Antártida
Monumentos de España|lugar|Alhambra Giralda Mezquita Acueducto Escorial Cibeles
Montañas y picos|lugar|Moncayo Teide Aneto Everest Mulhacén Kilimanjaro
Monedas|dinero|euro peseta dólar libra franco yen rublo
Mares y océanos|agua|Mediterráneo Cantábrico Atlántico Pacífico Índico Caribe Báltico
Formas del paisaje|agua|valle colina llanura desierto meseta volcán acantilado
Cosas del labrador|taller|arado azada hoz rastrillo guadaña trillo yugo
Edificios religiosos|pueblo|catedral ermita monasterio convento basílica capilla abadía iglesia
Tiendas|pueblo|panadería carnicería pescadería frutería ferretería zapatería mercería
Personajes de cuento|cuento|Cenicienta Blancanieves Pulgarcito Caperucita Pinocho Aladino Rapunzel
Seres fantásticos|cuento|hada duende bruja gigante dragón sirena unicornio ogro
Dioses romanos|cielo|Baco Cupido Minerva Diana Vulcano Apolo Venus Marte Júpiter Neptuno
Signos del zodiaco|cielo|Aries Tauro Géminis Leo Virgo Libra Escorpio Acuario
Compositores|famosos|Mozart Beethoven Bach Falla Vivaldi Verdi Chopin Albéniz
Cantantes españoles|famosos|Raphael Sabina Serrat Perales Labordeta Massiel Bosé
Estrellas del cine clásico|famosos|Chaplin Bogart Brando Gable Wayne Hepburn
Emociones|emocion|alegría tristeza miedo rabia sorpresa envidia ternura
Palabras de cortesía|emocion|gracias perdón hola adiós disculpe enhorabuena bienvenido
Materiales de obra|material|ladrillo cemento teja yeso azulejo viga grava
Deportes de agua|deporte|surf waterpolo remo buceo piragüismo natación
Cosas del fútbol|deporte|portería árbitro córner gol penalti banquillo
Equipos de fútbol|deporte|Betis Osasuna Espanyol Athletic Celta Alavés
Nombres de mujer|nombre|Carmen Pilar Dolores Rosario Mercedes Josefa Teresa
Nombres de hombre|nombre|Antonio Manuel Francisco José Vicente Joaquín Ramón`.split('\n').map(l=>{const[t,k,w]=l.split('|');return{t,k,w:w.split(' ')}}),
// Palabras que se suman a los temas de datos.js
mas:{Frutas:'pomelo mango papaya aguacate mandarina',Verduras:'brócoli apio nabo rábano repollo','Animales de la selva':'pantera gorila cocodrilo leopardo',Aves:'jilguero cuervo buitre halcón perdiz ruiseñor',Peces:'rape lenguado rodaballo anchoa besugo',Marisco:'berberecho navaja bogavante cigala',Insectos:'libélula mariposa escarabajo saltamontes pulga',Flores:'violeta lirio hortensia orquídea jazmín','Árboles':'abeto haya álamo nogal eucalipto',Ropa:'chaleco vestido traje sudadera',Oficios:'electricista carpintero cartero camarero bombero','Instrumentos de música':'saxofón acordeón clarinete bandurria',Herramientas:'alicates berbiquí','Países de Europa':'Alemania Bélgica Noruega Dinamarca Irlanda','Ciudades de España':'Salamanca Oviedo Badajoz Pamplona Murcia Logroño','Platos de cuchara':'puchero menestra callos','Pintores':'Zurbarán Ribera Tàpies','Escritores españoles':'Azorín Baroja Cela Bécquer'},
cruci:`ajo|Se pone picado en el sofrito y ahuyenta a los vampiros
té|Infusión
ola|Se forma en el mar y rompe en la orilla
uña|Se corta y se lima en los dedos
sed|Ganas de beber
gol|Lo grita la afición cuando el balón entra
ave|Animal con plumas y dos alas
lana|Se teje para hacer jerséis
hilo|Se enhebra en la aguja
nido|Casa de los pájaros
lobo|Asustó a Caperucita
mono|Animal que trepa y come plátanos
cabra|Animal del monte que tira al ídem
cerdo|De él sale el jamón
pavo|Ave que se come en Navidad
búho|Ave nocturna de ojos grandes
loro|Ave que repite lo que oye
tigre|Felino con rayas
ratón|Animal pequeño que persigue el gato
hormiga|Insecto pequeño que va en fila
araña|Tiene ocho patas y teje su tela
pulpo|Tiene ocho tentáculos; a la gallega está muy rico
gamba|Marisco que se hace a la plancha o al ajillo
merluza|Pescado blanco muy común en España
ostra|Marisco donde puede haber una perla
caracol|Lleva la casa a cuestas
tortuga|Animal lento con caparazón
jirafa|Animal de cuello larguísimo
cebra|Parece un caballo con rayas
zorro|Animal astuto de cola peluda
melón|Fruta de verano que se toma con jamón
plátano|Fruta amarilla de Canarias
manzana|Fruta que mordió Blancanieves
piña|Fruta tropical con corona de hojas
cereza|Fruta roja pequeña con hueso y rabito
higo|Fruto de la higuera
nuez|Fruto seco que se parece a un cerebro
haba|Legumbre verde que se come en primavera
pepino|Verdura verde y alargada de la ensalada
lechuga|Hoja verde básica de la ensalada
seta|Se recoge en el bosque en otoño
paella|Plato valenciano con arroz
cocido|Plato madrileño con garbanzos
churro|Se moja en el chocolate
helado|Postre frío que se toma en cucurucho
galleta|Se moja en la leche del desayuno
azúcar|Endulza el café
leche|Bebida blanca que da la vaca
cerveza|Bebida con espuma que se sirve en caña
zumo|Se hace exprimiendo fruta
vela|Tiene mecha y se enciende con una cerilla
lámpara|Da luz en el salón
cuadro|Se cuelga en la pared
sillón|Asiento cómodo para una persona
armario|En él se guarda la ropa
balcón|Desde él se ve la calle y se riegan las macetas
tejado|Cubre la casa y tiene tejas
cocina|Habitación donde se prepara la comida
grifo|Se abre para que salga agua
cubo|Recipiente que va con la fregona
plancha|Quita las arrugas de la ropa
tijera|Sirve para cortar papel o tela
martillo|Herramienta para clavar clavos
clavo|Se mete en la pared a martillazos
botella|Recipiente del vino
olla|Recipiente grande para guisar
colador|Tiene agujeros y separa el agua de la pasta
delantal|Se lo pone quien cocina para no mancharse
corbata|Se anuda al cuello de la camisa
guante|Abriga la mano
bota|Calzado alto, para la lluvia o el monte
pijama|Ropa de dormir
bolso|En él se llevan las llaves y la cartera
maleta|Se hace antes de viajar
paraguas|Se abre cuando llueve
collar|Joya que va en el cuello
pulsera|Joya que va en la muñeca
frente|Está encima de las cejas
hombro|Une el brazo con el cuerpo
espalda|Parte de atrás del cuerpo
pierna|Va de la cadera al pie
lengua|Está en la boca y saborea
corazón|Late en el pecho
sangre|Líquido rojo del cuerpo
tío|Hermano de tu padre
primo|Hijo de tu tío
yerno|Marido de tu hija
bebé|Niño recién nacido
vecino|Vive en la casa de al lado
alcalde|Manda en el ayuntamiento
cartero|Reparte las cartas
bombero|Apaga incendios
panadero|Hace el pan
pintor|Velázquez lo era
torero|Lleva traje de luces
juez|Dicta sentencia
bruja|Vuela en una escoba
hada|Tiene una varita mágica
pirata|Lleva parche y busca tesoros
tesoro|Lo buscan los piratas
castillo|Tiene torres y murallas
cueva|Agujero grande en la montaña, como Altamira
desierto|Lugar con dunas donde casi no llueve
bosque|Lugar con muchos árboles
lago|El de Sanabria, por ejemplo
Ebro|Río que pasa por Zaragoza
Duero|Río que pasa por Soria y Zamora
Teide|Volcán de Tenerife
Lisboa|Capital de Portugal
Londres|Capital de Inglaterra
Sevilla|Ciudad de la Giralda
Toledo|Ciudad del Greco, junto al Tajo
Granada|Ciudad de la Alhambra
Bilbao|Ciudad del museo Guggenheim
Picasso|Pintor del «Guernica»
Jaca|Ciudad del Pirineo aragonés con catedral y ciudadela
mayo|Mes de las flores
agosto|Mes de vacaciones y calor
jueves|Día que va después del miércoles
otoño|Estación en la que caen las hojas
primavera|Estación de las flores
ayer|El día antes de hoy
hora|Tiene sesenta minutos
siglo|Cien años
mil|Diez veces cien
par|Dos cosas iguales, como los zapatos
gris|Mezcla de blanco y negro
vals|Baile que abre muchas bodas
violín|Instrumento de cuerda que se toca con arco
tambor|Se golpea con palillos
campana|Suena en lo alto de la iglesia
ajedrez|Juego con rey, reina y peones
dado|Tiene seis caras con puntos
balón|Se golpea en el fútbol
muñeca|Juguete, y también parte del brazo
cometa|Vuela sujeta de un hilo
globo|Se hincha y se escapa volando
moto|Tiene dos ruedas y motor
autobús|Lleva muchos viajeros y tiene paradas
túnel|Paso por debajo de la montaña
molino|Don Quijote los confundió con gigantes
pozo|De él se sacaba agua con un cubo
fuente|Tiene caños y está en la plaza
mercado|Lugar con puestos de fruta, carne y pescado
escuela|Donde los niños aprenden a leer
tiza|Se usa para escribir en la pizarra
goma|Borra lo escrito a lápiz
novela|Libro que cuenta una historia larga
poeta|Escribe versos
chiste|Se cuenta para hacer reír
secreto|No se le cuenta a nadie
cuna|Cama del bebé
miedo|Se siente en las películas de terror
fuego|Quema y da calor
humo|Sale por la chimenea
hielo|Agua congelada
barro|Mezcla de tierra y agua
arena|Está en la playa y se mete en los zapatos
piedra|Con ella tropieza el hombre dos veces
flor|La rosa y el clavel lo son`.split('\n').map(l=>l.split('|'))
};
if(typeof module!=='undefined')module.exports=DATOS2;
