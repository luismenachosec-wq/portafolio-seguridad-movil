/* Actividades y documentos del portafolio. */
window.PORTFOLIO = {
  categories: [
    { id:"parciales", label:"Parciales", glyph:"93", colors:["#234b63","#132a4a"] },
    { id:"talleres", label:"Talleres", glyph:"✳", colors:["#1b5360","#153343"] },
    { id:"laboratorios", label:"Laboratorios", glyph:"▣", colors:["#2b355d","#1a3554"] },
    { id:"asignaciones", label:"Asignaciones", glyph:"⌘", colors:["#483a69","#243553"] },
    { id:"investigaciones", label:"Investigaciones", glyph:"◎", colors:["#36556a","#1c394e"] },
    { id:"presentaciones", label:"Presentaciones", glyph:"◇", colors:["#4c426d","#263d59"] }
  ],
  activities: [
    {
      id:"parcial-1", category:"parciales", code:"PARCIAL I", week:"7 de octubre de 2026",
      title:"Parcial I", short:"7 de octubre de 2026 · Calificación: 93/100.",
      objective:"Primera evaluación parcial de la asignatura.",
      process:"Calificación obtenida: 93/100.",
      resources:[{role:"image",name:"Resultado del Parcial I (93/100)",url:"assets/parcial-1-resultado.png"}]
    },
    {
      id:"taller-1", category:"talleres", code:"TALLER 01", week:"Expresiones regulares",
      title:"Validación de datos con expresiones regulares", short:"Creación de patrones para validar direcciones de correo electrónico y formatos de cédula panameña.",
      objective:"Aplicar expresiones regulares para comprobar formatos de entrada y establecer reglas de validación.",
      process:"Se elaboraron dos expresiones: una para correos electrónicos con una restricción de dominio y otra para distintos formatos de identificación utilizados en Panamá.",
      resources:[{role:"code",name:"Expresiones regulares desarrolladas",url:"assets/taller-1-expresiones.txt"}]
    },
    {
      id:"taller-2", category:"talleres", code:"TALLER 02", week:"Semana 7",
      title:"Metodología OWASP: MAS, MASWE y MASTG", short:"Investigación y comparación de las iniciativas de OWASP para la seguridad de aplicaciones móviles.",
      objective:"Investigar, sintetizar y explicar la relación entre MAS, MASWE y MASTG en la evaluación de seguridad móvil.",
      process:"Se preparó un informe académico sobre el propósito de cada iniciativa y la forma en que se complementan para establecer requisitos y guiar las pruebas.",
      resources:[{role:"guide",name:"Consigna del profesor: Taller de metodología OWASP",url:"assets/taller-2-guia.pdf"},{role:"report",name:"Informe elaborado: Taller OWASP",url:"assets/taller-2-informe.pdf"}]
    },
    {
      id:"lab-1", category:"laboratorios", code:"LABORATORIO 01", week:"Semana 6",
      title:"Configuración de seguridad en Android", short:"Revisión de controles, permisos y privacidad en un dispositivo HONOR X7.",
      objective:"Identificar componentes y vectores de ataque en entornos móviles, y reconocer la importancia de una configuración segura.",
      process:"Se documentaron configuraciones de seguridad, privacidad y permisos del dispositivo Android, con explicaciones y capturas en el informe técnico.",
      resources:[{role:"guide",name:"Instrucciones del profesor: Laboratorio 1",url:"assets/lab-1-guia.pdf"},{role:"support",name:"Guía de Android de apoyo",url:"assets/lab-1-material-apoyo.pdf"},{role:"report",name:"Informe de configuración y seguridad Android",url:"assets/lab-1-informe.pdf"}]
    },
    {
      id:"lab-2", category:"laboratorios", code:"LABORATORIO 02", week:"Semana 3",
      title:"Auditoría y extracción de evidencias mediante ADB", short:"Conexión de depuración, comandos de shell y recolección de evidencia digital en Android.",
      objective:"Interactuar con un dispositivo Android a través de ADB y comprender las posibilidades y límites del acceso de depuración.",
      process:"Se elaboró un reporte de auditoría que documenta comandos, resultados y observaciones sobre un dispositivo considerado sospechoso para el ejercicio.",
      resources:[{role:"guide",name:"Instrucciones del profesor: Laboratorio 2 con ADB",url:"assets/lab-2-guia.pdf"},{role:"report",name:"Reporte de auditoría y extracción de evidencias",url:"assets/lab-2-informe.pdf"}]
    },
    {
      id:"lab-3", category:"laboratorios", code:"LABORATORIO 03", week:"Semana 10",
      title:"Administración y políticas MDM con ManageEngine", short:"Implementación y revisión de una solución de gestión centralizada para dispositivos móviles.",
      objective:"Comprender cómo las soluciones MDM/EMM/UEM permiten administrar políticas de seguridad en entornos corporativos.",
      process:"El equipo preparó un informe técnico del laboratorio sobre ManageEngine Mobile Device Manager Plus y sus funciones de administración y protección.",
      resources:[{role:"guide",name:"Consigna del profesor: Laboratorio 3 MDM",url:"assets/lab-3-guia.pdf"},{role:"report",name:"Informe del Laboratorio 3: ManageEngine MDM",url:"assets/lab-3-informe.pdf"},{role:"external",name:"Presentación sobre ManageEngine MDM Plus (Canva)",url:"https://www.canva.com/design/DAHazSV3Eik/9aKSlMgah3P-sB3GmtHYMw/view"}]
    },
    {
      id:"asig-1", category:"asignaciones", code:"ASIGNACIÓN · 01", week:"Semana 4",
      title:"Android Studio: entorno y miniaplicaciones", short:"Instalación, exploración del entorno y desarrollo de un generador de PIN y un revisor educativo de permisos.",
      objective:"Familiarizarse con Android Studio, la estructura de un proyecto Android y las buenas prácticas relacionadas con permisos y seguridad.",
      process:"Se documentaron la instalación, el entorno de desarrollo y dos miniaplicaciones: Generador de PIN y RevisorPermisosGPX.",
      resources:[{role:"guide",name:"Instrucciones del profesor: Android Studio",url:"assets/asig-1-guia.pdf"},{role:"report",name:"Informe integral de Android Studio",url:"assets/asig-1-informe.pdf"},{role:"video",name:"Demostración: Atrápame",url:"assets/asig-1-atrapame.mp4"},{role:"video",name:"Demostración: Cambia color",url:"assets/asig-1-cambiacolor.mp4"}]
    },
    {
      id:"asig-2", category:"asignaciones", code:"ASIGNACIÓN · 02", week:"Semana 4",
      title:"Ingeniería inversa: primeras aplicaciones Android", short:"Análisis técnico de las aplicaciones de práctica nuevo.apk y nuevo1.apk.",
      objective:"Desarrollar habilidades de análisis estático e ingeniería inversa para comprender la estructura y el comportamiento de aplicaciones Android.",
      process:"Se estudiaron dos ejercicios de ingeniería inversa y se documentaron los hallazgos en un informe técnico.",
      resources:[{role:"guide",name:"Instrucciones del profesor: Ingeniería inversa 1",url:"assets/asig-2-guia.pdf"},{role:"report",name:"Informe de análisis de nuevo.apk y nuevo1.apk",url:"assets/asig-2-informe.pdf"}]
    },
    {
      id:"asig-3", category:"asignaciones", code:"ASIGNACIÓN · 03", week:"Semana 5",
      title:"Ingeniería inversa 2: modificación y análisis", short:"Análisis de Nuevo2.apk y modificación de Nuevo3.apk con herramientas de ingeniería inversa.",
      objective:"Practicar el análisis estático, la modificación controlada y la validación de paquetes Android dentro de un entorno de laboratorio.",
      process:"El informe documenta trabajo con JADX, Smali, APKTool, firma de aplicaciones e instalación en emulador.",
      resources:[{role:"guide",name:"Instrucciones del profesor: Análisis estático Android",url:"assets/asig-3-guia.pdf"},{role:"report",name:"Informe de ingeniería inversa 2",url:"assets/asig-3-informe.pdf"}]
    },
    {
      id:"asig-4", category:"asignaciones", code:"ASIGNACIÓN · 04", week:"Semana 11",
      title:"Ingeniería inversa 3: CyberGym Lab1", short:"Análisis de la aplicación de práctica com.cybergym.lab1.apk mediante herramientas de descompilación.",
      objective:"Adquirir experiencia en la revisión de código y componentes de una aplicación Android a partir de su APK.",
      process:"El equipo documentó el proceso de estudio de la aplicación CyberGym Lab1 en un informe técnico de ingeniería inversa.",
      resources:[{role:"guide",name:"Instrucciones del profesor: Ingeniería inversa",url:"assets/asig-4-guia.pdf"},{role:"report",name:"Informe de ingeniería inversa 3",url:"assets/asig-4-informe.pdf"}]
    },
    {
      id:"asig-5", category:"asignaciones", code:"ASIGNACIÓN · 05", week:"Semana 7",
      title:"OWASP UnCrackable: Levels 1, 2 y 3", short:"Estudio de los ejercicios OWASP Crackmes para poner en práctica técnicas de análisis de seguridad de aplicaciones Android.",
      objective:"Aplicar herramientas de ingeniería inversa y análisis de seguridad en aplicaciones de laboratorio diseñadas para aprendizaje.",
      process:"Se preparó un informe técnico sobre OWASP UnCrackable Levels 1, 2 y 3, con resultados y explicaciones de los ejercicios.",
      resources:[{role:"guide",name:"Instrucciones del profesor: OWASP Crackmes",url:"assets/asig-5-guia.pdf"},{role:"report",name:"Informe técnico de OWASP UnCrackable",url:"assets/asig-5-informe.pdf"}]
    },
    {
      id:"asig-6", category:"asignaciones", code:"ASIGNACIÓN · 06", week:"Semana 7",
      title:"Análisis de vulnerabilidades con MobSF", short:"Evaluación estática de InsecureBankv2 y CyberGym Lab1 mediante Mobile Security Framework.",
      objective:"Identificar, documentar y evaluar vulnerabilidades en aplicaciones Android usando MobSF.",
      process:"Se desarrolló un informe de análisis estático que compara hallazgos de seguridad en las aplicaciones de práctica InsecureBankv2 y CyberGym Lab1.",
      resources:[{role:"guide",name:"Instrucciones del profesor: Análisis con MobSF",url:"assets/asig-6-guia.pdf"},{role:"report",name:"Informe de seguridad con MobSF",url:"assets/asig-6-informe.pdf"}]
    },
    {
      id:"investigacion-1", category:"investigaciones", code:"INVESTIGACIÓN", week:"Tema 4",
      title:"Seguridad biométrica y aislamiento en hardware", short:"Investigación comparativa de TEE en Android y Secure Enclave en iOS para protección de identidad biométrica.",
      objective:"Comprender cómo los componentes de hardware seguro aíslan información sensible y qué amenazas enfrentan.",
      process:"Se preparó un informe técnico sobre seguridad en infraestructura móvil, biometría y aislamiento de datos en Android e iOS.",
      resources:[{role:"report",name:"Informe técnico: Seguridad en infraestructura móvil",url:"assets/pres-1-investigacion.pdf"}]
    },
    {
      id:"presentacion-1", category:"presentaciones", code:"PRESENTACIÓN 01", week:"Primera clase",
      title:"Identidad bajo la piel: biometría y hardware seguro", short:"Simposio de seguridad móvil sobre huellas, reconocimiento facial, TEE y Secure Enclave.",
      objective:"Comunicar de forma clara los conceptos de seguridad biométrica y su relación con la infraestructura de dispositivos móviles.",
      process:"El equipo preparó las diapositivas «Identidad bajo la piel» para exponer los mecanismos de aislamiento y protección de la información biométrica.",
      resources:[{role:"guide",name:"Instrucciones del profesor: Simposio de Seguridad Móvil",url:"assets/pres-1-guia.pdf"},{role:"slides",name:"Diapositivas: Identidad bajo la piel",url:"assets/pres-1-diapositivas.pdf"},{role:"report",name:"Investigación técnica de apoyo",url:"assets/pres-1-investigacion.pdf"}]
    }
  ],
  courseGuide:{name:"Instrucciones finales del portafolio",url:"assets/portafolio-rubrica.pdf"}
};
