<?php
/**
 * Archivo PHP que devuelve datos de películas en formato JSON
 * No genera HTML, solo JSON con la cabecera correcta
 */

// Establecer cabecera JSON
header('Content-Type: application/json');

// Simular pequeño delay para mostrar loader
usleep(800000); // 0.8 segundos

// Array de películas simuladas
$peliculas = [
    [
        'id' => 1,
        'titulo' => 'Inception',
        'director' => 'Christopher Nolan',
        'año' => 2010,
        'categoria' => 'scifi',
        'puntuacion' => 8.8,
        'descripcion' => 'Un ladrón que roba secretos corporativos a través del uso de tecnología de sueños compartidos.',
        'imagen' => 'https://image.tmdb.org/t/p/w500/oYuLEt3zVCKq57qu2F8dT7NIa6f.jpg',
        'duracion' => '148 min'
    ],
    [
        'id' => 2,
        'titulo' => 'The Dark Knight',
        'director' => 'Christopher Nolan',
        'año' => 2008,
        'categoria' => 'accion',
        'puntuacion' => 9.0,
        'descripcion' => 'Batman debe aceptar una de las pruebas psicológicas y físicas más grandes cuando el Joker causa estragos en Gotham.',
        'imagen' => 'https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg',
        'duracion' => '152 min'
    ],
    [
        'id' => 3,
        'titulo' => 'Forrest Gump',
        'director' => 'Robert Zemeckis',
        'año' => 1994,
        'categoria' => 'drama',
        'puntuacion' => 8.8,
        'descripcion' => 'Las presidencias de Kennedy y Johnson, la guerra de Vietnam y otros eventos históricos se desarrollan a través de la perspectiva de un hombre de Alabama.',
        'imagen' => 'https://image.tmdb.org/t/p/w500/arw2vcBveWOVZr6pxd9XTd1TdQa.jpg',
        'duracion' => '142 min'
    ],
    [
        'id' => 4,
        'titulo' => 'Pulp Fiction',
        'director' => 'Quentin Tarantino',
        'año' => 1994,
        'categoria' => 'drama',
        'puntuacion' => 8.9,
        'descripcion' => 'Las vidas de dos sicarios, un boxeador, un gángster y su esposa se entrelazan en cuatro historias de violencia y redención.',
        'imagen' => 'https://image.tmdb.org/t/p/w500/d5iIlFn5s0ImszYzBPb8JPIfbXD.jpg',
        'duracion' => '154 min'
    ],
    [
        'id' => 5,
        'titulo' => 'The Matrix',
        'director' => 'Lana y Lilly Wachowski',
        'año' => 1999,
        'categoria' => 'scifi',
        'puntuacion' => 8.7,
        'descripcion' => 'Un hacker descubre que la realidad tal como la conocemos es una simulación creada por máquinas.',
        'imagen' => 'https://image.tmdb.org/t/p/w500/f89U3ADr1oiB1s9GkdPOEpXUk5H.jpg',
        'duracion' => '136 min'
    ],
    [
        'id' => 6,
        'titulo' => 'Interstellar',
        'director' => 'Christopher Nolan',
        'año' => 2014,
        'categoria' => 'scifi',
        'puntuacion' => 8.6,
        'descripcion' => 'Un equipo de exploradores viaja a través de un agujero de gusano en el espacio en un intento de asegurar la supervivencia de la humanidad.',
        'imagen' => 'https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg',
        'duracion' => '169 min'
    ],
    [
        'id' => 7,
        'titulo' => 'The Grand Budapest Hotel',
        'director' => 'Wes Anderson',
        'año' => 2014,
        'categoria' => 'comedia',
        'puntuacion' => 8.1,
        'descripcion' => 'Un conserje de un hotel europeo famoso se hace amigo de un empleado joven que se convierte en su protegido.',
        'imagen' => 'https://image.tmdb.org/t/p/w500/eWdyYQreja6JGCzqHWXpWHDrrPo.jpg',
        'duracion' => '99 min'
    ],
    [
        'id' => 8,
        'titulo' => 'Mad Max: Fury Road',
        'director' => 'George Miller',
        'año' => 2015,
        'categoria' => 'accion',
        'puntuacion' => 8.1,
        'descripcion' => 'En un futuro post-apocalíptico, un mujer se rebela contra un líder tiránico en busca de su tierra natal.',
        'imagen' => 'https://image.tmdb.org/t/p/w500/hA2ple9q4qnwxp3hKVNhroipsir.jpg',
        'duracion' => '120 min'
    ],
    [
        'id' => 9,
        'titulo' => 'Parasite',
        'director' => 'Bong Joon-ho',
        'año' => 2019,
        'categoria' => 'drama',
        'puntuacion' => 8.6,
        'descripcion' => 'Codicia y discriminación de clases amenazan la relación recién formada entre la rica familia Park y el clan Kim.',
        'imagen' => 'https://image.tmdb.org/t/p/w500/7IiTTgloJzvGI1TAYymCfbfl3vT.jpg',
        'duracion' => '132 min'
    ],
    [
        'id' => 10,
        'titulo' => 'Superbad',
        'director' => 'Greg Mottola',
        'año' => 2007,
        'categoria' => 'comedia',
        'puntuacion' => 7.6,
        'descripcion' => 'Dos adolescentes inseparables intentan hacer que una última fiesta sea memorable antes de separarse para la universidad.',
        'imagen' => 'https://image.tmdb.org/t/p/w500/ek8e8txUyUwd2BNqj6lFEerJfbq.jpg',
        'duracion' => '113 min'
    ],
    [
        'id' => 11,
        'titulo' => 'John Wick',
        'director' => 'Chad Stahelski',
        'año' => 2014,
        'categoria' => 'accion',
        'puntuacion' => 7.4,
        'descripcion' => 'Un ex-asesino a sueldo sale de su retiro para rastrear a los gángsters que mataron a su perro.',
        'imagen' => 'https://image.tmdb.org/t/p/w500/fZPSd91yGE9fCcCe6OoQr6E3Bev.jpg',
        'duracion' => '101 min'
    ],
 [
    'id' => 12,
    'titulo' => 'The Hangover',
    'director' => 'Todd Phillips',
    'año' => 2009,
    'categoria' => 'comedia',
    'puntuacion' => 7.7,
    'descripcion' => 'Tres amigos se despiertan de una despedida de soltero en Las Vegas sin memoria de la noche anterior y el novio desaparecido.',
    'imagen' => 'https://upload.wikimedia.org/wikipedia/en/b/b9/Hangoverposter09.jpg',
    'duracion' => '100 min'
]
];

// Devolver JSON
echo json_encode($peliculas, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE);
?>