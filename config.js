var config = {
   // style: 'mapbox://styles/cosmo-xyz/cmh99wipc000h01r34gen96xu',
    //style: 'mapbox://styles/cosmo-xyz/cmh8ywr6k006601r2hxgz1a7p',
    style: 'mapbox://styles/cosmo-xyz/cmhahz33u002t01r09w4cgu1v',
    // leave commented to use Mapbox Standard Style
    //accessToken: 'pk.eyJ1IjoiY29zbW8teHl6IiwiYSI6ImNtaDh5NXM3eDA2ZTkyanJ6cTBzdGQ2dXYifQ.eoHSJeyG2FW-gSO22QFS4Q',
    //accessToken: 'pk.eyJ1IjoiY29zbW8teHl6IiwiYSI6ImNtaDh5NXM3eDA2ZTkyanJ6cTBzdGQ2dXYifQ.eoHSJeyG2FW-gSO22QFS4Q',
    accessToken: 'pk.eyJ1IjoiY29zbW8teHl6IiwiYSI6ImNtaDh5NXM3eDA2ZTkyanJ6cTBzdGQ2dXYifQ.eoHSJeyG2FW-gSO22QFS4Q',
    showMarkers: false,
    markerColor: '#3FB1CE',
    //projection: 'equirectangular',
    //Read more about available projections here
    //https://docs.mapbox.com/mapbox-gl-js/example/projections/
    inset: true,
    insetOptions: {
        markerColor: 'orange'
    },
    insetPosition: 'bottom-right',
    theme: 'dark',
    use3dTerrain: false, //set true for enabling 3D maps.
    auto: false,
    title: 'Ellos contaminan, nosotros pagamos',
    subtitle: 'Lista de catastrofes ecologicas, coste de la limpieza y dinero recuperado.',
    byline: 'Javier H.L.',
    footer: 'Source: source citations, etc. <br> Created using <a href="https://github.com/mapbox/storytelling" target="_blank">Mapbox Storytelling</a> template.',
    chapters: [
        {
            id: 'slug-style-id',
            alignment: 'left',
            hidden: false,
            title: '(1975-1987) Fábrica Inquinosa (Sabiñánigo)',
            image: './assets/visitaAFabrica2016.jpg',
            description: 'Desde 1975 a 1987 la Fábrica Inquinosa que producía un fertilizante llamado Lindano, vertió gran cantidad de compuestos tóxicos produciendo grandes problemas en la zona incluyendo la clausura del embalse de agua potable por su contaminación.<br/><br/>Coste estimado para la limpieza: <span style="color:#00cc66;">500 millones de euros.</span>. <br/>Importe requerido a la empresa: <span style="color:#ff00ff;">6,4 millones de euros.</span> <br/><br/>Sentencia del tribunal supremo del 2003 que obliga a la empresa y a Herboso como representante a pagar 6,4millones de auros, que en la actualidad ascendería a 20 millones sumando intereses. Aún no se ha realizado el pago.',
            location: {
                center: [-0.35224482006443225, 42.51455978694336],
                zoom: 16.62,
                pitch: 57,
                bearing: 8
            },
            mapAnimation: 'easeTo',
            rotateAnimation: true,
            callback: '',
            onChapterEnter: [
                 {
                     layer: 'layer-name',
                     opacity: 1,
                     duration: 5000
                 }
            ],
            onChapterExit: [
                 {
                     layer: 'layer-name',
                     opacity: 0
                 }
            ]
        },
        {
            id: 'second-identifier',
            alignment: 'right',
            hidden: false,
            title: '(1988-1993) Embalse de Flix',
            image: './assets/960px-Pantà_de_Flix_2014.jpg',
            description: 'Durante más de un siglo la empresa Erkimia vertía de manera continuada residuos en el Embalse del Flix, contaminándolo con concentraciones muy elevadas de mercurio. Se calculo una superficie contaminada de 9 hectáreas a la que se sumo entre 100.000 y 300.000 metros cúbicos más de materias aluviales posiblemente contaminados. La descontaminación finalizo en 2023.<br/><br/>Coste estimado para la limpieza: <span style="color:#00cc66;">150 millones de euros.</span> <br/> Importe requerido a la empresa: <span style="color:#ff00ff;"> Erkimia debe pagar una parte proporcional del coste total de la descontaminación, pero la cantidad exacta que debe abonar la empresa no está disponible públicamente.</span>',
            location: {
                center: [0.5394077807564972, 41.232812412701044],
                zoom: 16.62,
                pitch: 57,
                bearing: 8,
                // flyTo additional controls-
                // These options control the flight curve, making it move
                // slowly and zoom out almost completely before starting
                // to pan.
                speed: 2, // make the flying slow
                curve: 1, // change the speed at which it zooms out
            },
            mapAnimation: 'easeTo',
            rotateAnimation: true,
            callback: '',
            onChapterEnter: [
                 {
                     layer: 'water',
                     opacity: 1,
                     duration: 5000
                 }
            ],
            onChapterExit: [
                 {
                     layer: 'water',
                     rotateAnimation: true,
                     opacity: 0
                 }
            ]
        },
        {
            id: 'third-identifier',
            alignment: 'left',
            hidden: false,
            title: '(1957-1992) Bahía de Portmán',
            image: './assets/greenpeace-portman-2048x1353.jpeg',
            description: 'Desde 1957 a 1992, en la Bahía de Portman (Murcia) se acumularon residuos tóxicos procedentes de la minería. Con el cierre de la mina, se arrojaron más de 70 millones de toneladas de estériles, que inundaron completamente la bahía y dejaron en la calle a más de cuatrocientas familias. El pueblo quedo estancado social y económicamente.',
            location: {
                center: [-0.8488342140215861, 37.583252937424895],
                zoom: 16.62,
                pitch: 57,
                bearing: 8
            },
            mapAnimation: 'easeTo',
            rotateAnimation: true,
            callback: '',
            onChapterEnter: [
                 {
                     layer: 'water',
                     opacity: 1,
                     duration: 5000
                 }
            ],
            onChapterExit: [
                 {
                     layer: 'water',
                     rotateAnimation: true,
                     opacity: 0
                 }
            ]
        },
        {
            id: 'fourth-chapter',
            alignment: 'right',
            hidden: false,
            title: '(1966) Incidente de Palomares',
            image: './assets/Mapa_radiométrico_1966_aunténtico.jpg',
            description: 'El 17 de enero de 1966, tras la perdida de cuatro bombas termonucleares de 1 megatón cada una, por parte de un bombardero estado unidense que se estrello. En el pueblo de Palomares, quedaron contaminados por radiactividad más de 400 hectáreas de terreno. Tras una limpieza realizada por parte de los estado unidenses y la expropiación o alquiler de terrenos que por su contaminación fueron ballados, en la actualidad continua existiendo zonas altamente radiactivas.<br/><br/>Coste estimado para la limpieza: <span style="color:#00cc66;">coste superior a los 100 millones de euros.</span>.',
            location: {
                center: [-1.8014267988235493, 37.238559407784415],
                zoom: 16.62,
                pitch: 57,
                bearing: 8
            },
            mapAnimation: 'easeTo',
            rotateAnimation: true,
            callback: '',
            onChapterEnter: [
                 {
                     layer: 'water',
                     opacity: 1,
                     duration: 5000
                 }
            ],
            onChapterExit: [
                 {
                     layer: 'water',
                     rotateAnimation: true,
                     opacity: 0
                 }
            ]
        },
        {
            id: 'fifth-chapter',
            alignment: 'left',
            hidden: false,
            title: '(1989) Accidente Nuclear de Vandellós I',
            image: './assets/Central_nuclear_Vandellòs_I_-_panoramio.jpg',
            description: 'El 19 de octubre de 1989, un fallo mecánico en una turbina provocó un incendio que afectó al sistema de refrigeración del reactor y al ordenador de control. Gracias a la intervención de los técnicos y los bomberos, que consiguieron extinguir el incendio, parar el reactor y reactivar la refrigeración manualmente, se evitó la fusión del núcleo.',
            location: {
                center: [0.8766321799685826, 40.95505708671967],
                zoom: 16.62,
                pitch: 57,
                bearing: 8
            },
            mapAnimation: 'easeTo',
            rotateAnimation: true,
            callback: '',
            onChapterEnter: [
                 {
                     layer: 'water',
                     opacity: 1,
                     duration: 5000
                 }
            ],
            onChapterExit: [
                 {
                     layer: 'water',
                     rotateAnimation: true,
                     opacity: 0
                 }
            ]
        },
        {
            id: 'sixth-chapter',
            alignment: 'right',
            hidden: false,
            title: '(1992) El petrolero Mar Egeo',
            image: './assets/Maregeo_coruna3.jpg',
            description: 'El 3 de diciembre de 1992 el perolero Aegean Sea (Mar egeo) encallo a los pies de la torre de Hércules posteriormente se produjo una violenta explosión y empezó a arder.<br/>A pesar de que se consiguió extraer unas 6000 toneladas de crudo, la mayor parte fue vertida al mar o ardió; otra parte de la carga, unas 11 000 toneladas, se evaporaron gracias a la volatibilidad de ese tipo de petróleo. En total se calcula que se vertieron unas 15 000 toneladas de crudo afectados a unos 300 km de costa.<br/><br/>En 1996 un Juzgado de La Coruña declaró al capitán Stavridis y al Práctico del puerto culpables de sendos delitos de imprudencia temeraria imponiéndoles una multa de 300 000 pesetas a cada uno.',
            location: {
                center: [-8.42192102531978, 43.385879052703714],
                zoom: 10.62,
                pitch: 57,
                bearing: 8
            },
            mapAnimation: 'easeTo',
            rotateAnimation: true,
            callback: '',
            onChapterEnter: [
                 {
                     layer: 'water',
                     opacity: 1,
                     duration: 5000
                 }
            ],
            onChapterExit: [
                 {
                     layer: 'water',
                     rotateAnimation: true,
                     opacity: 0
                 }
            ]
        },
        {
            id: 'seventh-chapter',
            alignment: 'left',
            hidden: false,
            title: '(1996) Vertedero de Bens',
            image: './assets/vertedero de bens3.jpg',
            description: '200.000 toneladas de basura que se fueron acumulando durante años en una enorme montaña acabaron rodando ladera abajo, arrasando todo a su paso hasta acabar en el mar. Por el camino, destrozaron casas enteras y cobertizos, e incluso acabaron con la vida de una persona.<br/>El desastre, ocurrido en La Coruña, dejó un hedor en el ambiente que duró semanas. <br/><br/>La basura de los coruñeses pasó a tratarse en la Planta de Nostián y en el lugar donde antes había el vertedero se habilitó una zona verde de 300.000 metros cuadrados, con un coste final de más de 2.070 millones de pesetas.',
            location: {
                center: [-8.460760109991034,43.35613612058698],
                zoom: 16.62,
                pitch: 57,
                bearing: 8
            },
            mapAnimation: 'easeTo',
            rotateAnimation: true,
            callback: '',
            onChapterEnter: [
                 {
                     layer: 'water',
                     opacity: 1,
                     duration: 5000
                 }
            ],
            onChapterExit: [
                 {
                     layer: 'water',
                     rotateAnimation: true,
                     opacity: 0
                 }
            ]
        },
        {
            id: 'eighth-chapter',
            alignment: 'right',
            hidden: false,
            title: '(1998) Mina de Aznalcóllar',
            image: './assets/ROTURA-MURO-BALSA-Aznalcollar-1998.jpg',
            description: 'La rotura de una balsa minera provocó un vertido de 5,5 millones de metros cúbicos de materiales tóxicos, y cerca de 1,9 millones de metros cúbicos de aguas ácidas, cargadas de metales pesados, viendose afectadas alrededor de 4.600 hectáreas.<br/>El derramamiento afectó al río Guadiamar, y estuvo a punto de generar un auténtico desastre en el Parque Nacional de Doñana.<br/><br/>Coste estimado para la limpieza: <span style="color:#00cc66;"> 230 millones de euros.</span>. <br/>Importe requerido a la empresa: <span style="color:#ff00ff;">Boliden no ha pagado los 90 millones de euros que se le reclama.</span>',
            location: {
                center: [-6.228447644720848, 37.513306066759995],
                zoom: 14.62,
                pitch: 57,
                bearing: 8
            },
            mapAnimation: 'easeTo',
            rotateAnimation: true,
            callback: '',
            onChapterEnter: [
                 {
                     layer: 'water',
                     opacity: 1,
                     duration: 5000
                 }
            ],
            onChapterExit: [
                 {
                     layer: 'water',
                     rotateAnimation: true,
                     opacity: 0
                 }
            ]
        },
        {
            id: 'ninth-chapter',
            alignment: 'right',
            hidden: false,
            title: '(2002) Petrolero Prestige',
            image: './assets/PrestigeVolunteersInGaliciaCoast.jpg',
            description: 'El 13 de noviembre de 2002 el petrolero Prestige pide socorro frente a las costas gallegas por una fuga de agua. Tras obligarlo a alejarse de la costa, seis días después el barco se partió en dos liberando cerca de 70.000 toneladas de crudo que tiñeron de negro las costas del cantábrico.<br/>Casi 3.000 kilómetros de costa se vieron afectados, incluyendo a 1.000 playas y 450.000 metros cuadrados de superficie rocosa, que quedaron embadurnados de chapapote. <br/><br/>Coste estimado para la limpieza: <span style="color:#00cc66;"> 4.000 millones de euros.</span>. <br/>Importe requerido a la empresa: <span style="color:#ff00ff;">El seguro debería pagar 855 millones de euros, si bien ha reclamado la sentencia. El armador reclama 5,3 millones por hundir el barco.</span>',
            location: {
                center: [-8.62457, 42.40748],
                zoom: 8.64,
                pitch: 50,
                bearing: 0
            },
            mapAnimation: 'easeTo',
            rotateAnimation: true,
            callback: '',
            onChapterEnter: [
                 {
                     layer: 'water',
                     opacity: 1,
                     duration: 5000
                 }
            ],
            onChapterExit: [
                 {
                     layer: 'water',
                     rotateAnimation: true,
                     opacity: 0
                 }
            ]
        },
        {
            id: 'tenth-chapter',
            alignment: 'right',
            hidden: false,
            title: '(2016-2021) El Mar Meno',
            image: './assets/mm-contaminacioncosta825-320-tcm30-536099.jpeg',
            description: 'En 2016 el Mar Menor se convirtió en una especie de "sopa verde" debido a una proliferación excesiva de algas causado por el vertidos de nitratos procedentes de la agricultura industrial junto con los residuos de una urbanización salvaje, posteriormente en 2019 y 2021 el ecosistema colapsó, y millones de animales aparecieron muertos.<br/><br/>Coste estimado para la limpieza: <span style="color:#00cc66;">675 millones de euros del gobierno central.</span>.',
            location: {
                center: [-0.8144048025582902,37.73278320365372],
                zoom: 10.47,
                pitch: 57,
                bearing: 8
            },
            mapAnimation: 'easeTo',
            rotateAnimation: true,
            callback: '',
            onChapterEnter: [
                 {
                     layer: 'water',
                     opacity: 1,
                     duration: 5000
                 }
            ],
            onChapterExit: [
                 {
                     layer: 'water',
                     rotateAnimation: true,
                     opacity: 0
                 }
            ]
        },
        {
            id: 'eleventh-chapter',
            alignment: 'left',
            hidden: false,
            title: 'Vertedero de Zaldívar',
            image: './assets/Zaldibarko_zabortegiko_lur-jausia.jpg',
            description: 'El 6 de febrero de 2020 el vertedero de residuos inertes de la localidad vizcaína de Zaldívar se derrumbaba, sepultando a dos trabajadores.La tragedia se producía por la sobreexplotación del vertedero. Se sabe que había sobrepasado el volumen de residuos que podía gestionar con seguridad, a pesar de que se había construido pensando en que durase dos décadas más.<br/><br/>Coste estimado para la limpieza: <span style="color:#00cc66;">El Gobierno Vasco gastó 28,3 millones de euros.</span>.<br/>Importe requerido a la empresa: <span style="color:#ff00ff;">La empresa responsable Verter Recycling, se declara en concurso de acreedores.</span>',
            location: {
                center: [-2.500432960503897, 43.17359638065966],
                zoom: 16.62,
                pitch: 57,
                bearing: 8
            },
            mapAnimation: 'easeTo',
            rotateAnimation: true,
            callback: '',
            onChapterEnter: [
                 {
                     layer: 'water',
                     opacity: 1,
                     duration: 5000
                 }
            ],
            onChapterExit: [
                 {
                     layer: 'water',
                     rotateAnimation: true,
                     opacity: 0
                 }
            ]
        },
        {
            id: 'twelfth-chapter',
            alignment: 'right',
            hidden: false,
            title: '(2023) Vertido Carguero Toconao',
            image: './assets/Operario_limpando_granulado_na_praia_de_Ladeira,_Corrubedo.jpg',
            description: 'El 8 de diciembre de 2023, el buque de carga Toconao, perdió seis contenedores frente a las costas del norte de Portugal, incluyendo 26.3 toneladas de pellets de plástico. Su presencia planteó una amenaza significativa para el medio ambiente, dado su carácter no biodegradable y los riesgos asociados para la vida marina.<br/><br/>Coste estimado para la limpieza: <span style="color:#00cc66;">La Xunta de Galicia gastó 2.37 millones de euros</span>.',
            location: {
                center: [-8.50275, 41.74867],
                zoom: 7.69,
                pitch: 28,
                bearing: 0
            },
            mapAnimation: 'easeTo',
            rotateAnimation: true,
            callback: '',
            onChapterEnter: [
                 {
                     layer: 'water',
                     opacity: 1,
                     duration: 5000
                 }
            ],
            onChapterExit: [
                 {
                     layer: 'water',
                     rotateAnimation: true,
                     opacity: 0
                 }
            ]
        },
        {
            id: 'thirteenth-chapter',
            alignment: 'left',
            hidden: false,
            title: '(2024) La crisis de Doñana',
            image: './assets/parque_DOÑANA.jpg',
            description: 'La explotación irracional y salvaje de los acuíferos, la mayor parte de las veces de manera ilegal, por parte de terrenos de agricultura del entorno del parque de Doñana, han secado muchas lagunas del parque y han contaminado y sobreexplotado los acuíferos, que son claves para la subsistencia de cientos de miles de animales.<br/><br/>Coste estimado para la limpieza: <span style="color:#00cc66;">28,5 millones de euros, aprobados por el Gobierno para la renaturalización del entorno</span>.',
            location: {
                center: [-6.4344896204070325, 42.51455978694336],
                zoom: 16.62,
                pitch: 57,
                bearing: 8
            },
            mapAnimation: 'easeTo',
            rotateAnimation: true,
            callback: '',
            onChapterEnter: [
                 {
                     layer: 'water',
                     opacity: 1,
                     duration: 5000
                 }
            ],
            onChapterExit: [
                 {
                     layer: 'water',
                     rotateAnimation: true,
                     opacity: 0
                 }
            ]
        }
    ],
    layers: [
        {
            id: 'water',
            type: 'fill',
            paint: {
                'background-color': '#00ffff'
            }
        }
    ]
};
