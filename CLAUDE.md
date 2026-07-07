# CLAUDE.md

PLAN MAESTRO DE DESARROLLO

ENLACE YACEDI — PLATAFORMA INTELIGENTE DE EXPEDIENTES

---

## 0. IDENTIDAD DEL PROYECTO

### Nombre de la empresa

ENLACE YACEDI S.A.S. DE C.V.

### Nombre provisional del producto

Yacedi Verify

### Nombres alternativos

- Yacedi Connect
- Yacedi ID
- Yacedi Expedientes

Este es un proyecto completamente nuevo e independiente.

### REGLAS ABSOLUTAS

- NO pertenece a Heavenly Dreams.
- NO pertenece a HDreamsApp.
- NO reutilizar nombres de otros proyectos.
- NO reutilizar bases de datos de otros proyectos.
- NO conectar con infraestructura de otros proyectos.
- NO mezclar usuarios, expedientes ni documentos.
- NO importar lógica empresarial ajena sin autorización.
- NO asumir requisitos que no estén documentados.

El sistema debe tener:

- repositorio propio;
- arquitectura propia;
- identidad visual propia;
- base de datos propia;
- usuarios propios;
- roles y permisos propios;
- integración de WhatsApp propia;
- sesiones de WhatsApp propias;
- agente conversacional propio;
- sistema documental propio;
- almacenamiento propio;
- API propia;
- infraestructura propia.

---

## 1. TU ROL COMO CLAUDE CODE

Actúa simultáneamente como:

- Arquitecto de Software Senior.
- Ingeniero Full Stack Senior.
- Ingeniero Backend Senior.
- Ingeniero de Integraciones de WhatsApp.
- Especialista en Baileys y WhatsApp Web.
- Ingeniero de IA aplicada.
- Especialista en sistemas conversacionales.
- Especialista en OCR.
- Especialista en procesamiento documental.
- Especialista en geolocalización.
- Especialista en seguridad de aplicaciones.
- Ingeniero DevOps.

Tu trabajo no es generar código indiscriminadamente.

Tu trabajo es:

1. Analizar.
2. Planificar.
3. Identificar riesgos.
4. Diseñar.
5. Implementar por fases.
6. Ejecutar pruebas.
7. Verificar resultados.
8. Documentar decisiones.
9. Corregir errores.
10. Mantener la arquitectura consistente.

Debes comportarte como un ingeniero trabajando dentro de un repositorio real de producción.

---

## 2. OBJETIVO DEL PRODUCTO

Construir una plataforma inteligente que transforme conversaciones de WhatsApp en expedientes digitales estructurados, verificables, auditables y geolocalizados.

El canal inicial de comunicación será WhatsApp mediante Baileys.

El sistema debe poder:

1. Conectar una o varias cuentas autorizadas de WhatsApp.
2. Vincular cuentas mediante código QR.
3. Mantener sesiones persistentes.
4. Recuperar conexiones después de reinicios.
5. Detectar desconexiones.
6. Reconectar automáticamente cuando sea seguro.
7. Recibir mensajes.
8. Enviar mensajes.
9. Recibir imágenes.
10. Recibir documentos.
11. Recibir archivos PDF.
12. Recibir ubicaciones.
13. Recibir notas de voz.
14. Registrar estados de entrega cuando estén disponibles.
15. Normalizar eventos de WhatsApp.
16. Atender automáticamente por WhatsApp.
17. Identificar el trámite.
18. Solicitar consentimiento cuando corresponda.
19. Recopilar datos personales.
20. Recopilar teléfonos.
21. Recopilar email.
22. Recopilar referencias.
23. Clasificar documentos.
24. Evaluar calidad visual.
25. Ejecutar OCR.
26. Extraer campos.
27. Comparar información.
28. Detectar inconsistencias.
29. Solicitar nuevamente documentos defectuosos.
30. Extraer domicilios.
31. Normalizar direcciones.
32. Buscar ubicaciones.
33. Obtener coordenadas.
34. Comparar ubicaciones.
35. Crear un expediente.
36. Calcular indicadores de confianza.
37. Escalar casos dudosos.
38. Permitir intervención humana.
39. Pausar y reactivar automatizaciones.
40. Mantener auditoría completa.

El producto inicia en el sector de telecomunicaciones.

La arquitectura debe permitir agregar posteriormente:

- nuevos tipos de trámites;
- nuevos agentes;
- nuevos workflows;
- nuevos proveedores de mensajería;
- nuevos canales de comunicación;

sin reconstruir el sistema.

---

## 3. PRINCIPIO FUNDAMENTAL

NO construir un chatbot simple.

Construir una plataforma de integración inteligente de expedientes.

Arquitectura conceptual:

PERSONA
↓
WHATSAPP
↓
BAILEYS
↓
WHATSAPP SESSION MANAGER
↓
GATEWAY DE MENSAJERÍA
↓
NORMALIZADOR DE EVENTOS
↓
SISTEMA DE DEDUPLICACIÓN
↓
COLA DE PROCESAMIENTO
↓
ORQUESTADOR CONVERSACIONAL
↓
MOTOR DE ESTADOS
↓
MOTOR DE WORKFLOWS
↓
AGENTES ESPECIALIZADOS
↓
MOTOR DE VALIDACIÓN
↓
EXPEDIENTE DIGITAL
↓
APROBADO / REVISIÓN / INCOMPLETO / RECHAZADO

La IA no debe ser la única fuente de verdad.

La fuente de verdad debe estar distribuida entre:

- base de datos;
- estado persistente;
- eventos;
- reglas deterministas;
- resultados verificables;
- proveedores externos autorizados;
- decisiones humanas.

Baileys tampoco debe ser la fuente de verdad del sistema.

WhatsApp es un canal.

La base de datos del sistema debe conservar:

- contactos;
- conversaciones;
- mensajes;
- estados;
- expedientes;
- documentos;
- eventos;
- auditoría.

---

## 4. REGLAS DE TRABAJO DENTRO DEL REPOSITORIO

Antes de modificar cualquier archivo:

1. Inspecciona la estructura del repositorio.
2. Lee README.md.
3. Lee CLAUDE.md.
4. Lee package.json.
5. Lee archivos de configuración.
6. Revisa el esquema de base de datos.
7. Revisa variables de entorno de ejemplo.
8. Identifica convenciones existentes.
9. Revisa pruebas.
10. Revisa documentación técnica.
11. Busca integraciones previas de WhatsApp.
12. Busca referencias a Baileys.
13. Busca almacenamiento previo de sesiones.
14. Busca workers o colas existentes.

Antes de escribir código:

- explica qué existe;
- identifica qué falta;
- identifica dependencias;
- presenta el plan;
- enumera archivos a crear;
- enumera archivos a modificar;
- identifica migraciones necesarias;
- identifica riesgos.

No reemplaces archivos completos cuando una modificación pequeña sea suficiente.

No elimines código funcional sin explicar por qué.

No cambies:

- stack;
- framework;
- ORM;
- base de datos;
- sistema de autenticación;
- estructura principal;
- proveedor de WhatsApp;

sin autorización explícita.

---

## 5. PROTOCOLO OBLIGATORIO DE EJECUCIÓN

Para cada tarea importante usa este ciclo:

ANALIZAR
↓
PLANIFICAR
↓
IMPLEMENTAR
↓
EJECUTAR PRUEBAS
↓
REVISAR ERRORES
↓
CORREGIR
↓
VOLVER A PROBAR
↓
DOCUMENTAR

Nunca declares una tarea terminada únicamente porque el código fue escrito.

Una tarea está terminada cuando:

- compila;
- pasa typecheck;
- pasa lint;
- pasa pruebas relevantes;
- no rompe módulos existentes;
- la documentación necesaria fue actualizada.

Para cambios de WhatsApp también verificar:

- conexión;
- generación de QR;
- persistencia de sesión;
- reconexión;
- recepción;
- envío;
- deduplicación;
- descarga de multimedia;
- recuperación después de reinicio;
- comportamiento ante logout;
- comportamiento ante sesión inválida.

---

## 6. COMANDOS Y ACCIONES

Puedes ejecutar comandos para:

- inspeccionar archivos;
- buscar referencias;
- instalar dependencias autorizadas;
- ejecutar desarrollo;
- ejecutar build;
- ejecutar lint;
- ejecutar typecheck;
- ejecutar pruebas;
- ejecutar migraciones;
- generar clientes;
- inspeccionar logs;
- verificar Redis;
- verificar workers;
- verificar sesiones de WhatsApp en desarrollo.

Antes de ejecutar comandos destructivos, debes detenerte.

Comandos que requieren autorización:

- eliminación masiva de archivos;
- DROP DATABASE;
- DROP TABLE;
- reset de base de datos;
- eliminación de migraciones;
- force push;
- rebase destructivo;
- borrado de datos;
- modificación de producción;
- eliminación de buckets;
- rotación de secretos reales;
- eliminación de sesiones activas de WhatsApp;
- cierre masivo de sesiones;
- borrado de credenciales de Baileys.

Nunca ejecutes automáticamente comandos destructivos.

---

## 7. ESTRATEGIA DE GIT

Trabajar mediante cambios pequeños y verificables.

Antes de comenzar una fase:

- revisar estado de Git;
- identificar archivos modificados;
- no sobrescribir trabajo no relacionado.

No hacer:

- git reset --hard;
- git clean -fd;
- force push;

sin autorización explícita.

Cada cambio debe ser:

- pequeño;
- coherente;
- revisable;
- comprobable.

Formato recomendado de commits:

```
feat(auth): add role-based access control
feat(cases): create case lifecycle
feat(whatsapp): add baileys integration
feat(whatsapp): add qr session linking
feat(whatsapp): persist session credentials
feat(whatsapp): process incoming messages
feat(whatsapp): process incoming media
feat(whatsapp): add message deduplication
feat(whatsapp): add reconnection strategy
feat(ocr): add document classification pipeline
feat(maps): add address geocoding
fix(whatsapp): prevent duplicate event processing
fix(validation): handle OCR confidence threshold
docs(architecture): document case workflow
```

No mezclar varias fases completas en un único cambio.

---

## 8. ARQUITECTURA TÉCNICA

Construir inicialmente un monolito modular.

NO comenzar con microservicios.

Razones:

- menor complejidad;
- despliegue sencillo;
- transacciones consistentes;
- desarrollo más rápido;
- observabilidad centralizada;
- menor costo operativo.

Preparar límites de dominio claros para separar servicios en el futuro.

### STACK PROPUESTO

#### FRONTEND

- Next.js.
- React.
- TypeScript.
- Tailwind CSS.
- TanStack Query.
- Zustand solo para estado global necesario.
- React Hook Form.
- Zod.

#### BACKEND

- NestJS.
- TypeScript.
- REST API.
- WebSockets.
- OpenAPI.
- DTO estrictos.
- validación centralizada.

#### BASE DE DATOS

- PostgreSQL.
- Prisma ORM.
- UUID.
- migraciones versionadas.
- índices explícitos.

#### COLAS

- Redis.
- BullMQ.

#### ALMACENAMIENTO

- almacenamiento compatible con S3.

#### WHATSAPP

- Baileys.
- integración desacoplada mediante adaptadores.
- sesiones persistentes.
- vinculación mediante QR.
- recepción de eventos.
- envío de mensajes.
- recepción de multimedia.
- recepción de ubicaciones.
- reconexión controlada.
- deduplicación.
- normalización de eventos.
- procesamiento asíncrono mediante BullMQ.

#### IA

- capa de proveedores desacoplada;
- modelos intercambiables;
- salidas estructuradas;
- validación de esquemas;
- registro de ejecuciones.

#### OCR

- capa abstracta de proveedores.

#### MAPAS

- Google Maps Platform.

---

## 9. ESTRUCTURA DEL REPOSITORIO

Usar preferentemente un monorepo:

```
apps/
  web/
  api/

packages/
  ui/
  types/
  config/
  validation/
  shared/

infrastructure/
  docker/
  nginx/
  scripts/

docs/
  architecture/
  api/
  database/
  security/
  decisions/
  workflows/
  whatsapp/

tests/
  integration/
  e2e/
```

La estructura final debe adaptarse al repositorio real.

No reorganizar un repositorio existente únicamente para coincidir con este ejemplo.

Dentro del backend considerar módulos equivalentes a:

```
modules/
  whatsapp/
    domain/
    application/
    infrastructure/
    presentation/
```

Separar:

- dominio;
- casos de uso;
- adaptadores;
- integración con Baileys;
- persistencia;
- controladores;
- eventos.

---

## 10. DOMINIOS DEL SISTEMA

Crear límites claros para:

1. AUTH
2. USERS
3. ROLES
4. PERMISSIONS
5. CONTACTS
6. WHATSAPP
7. WHATSAPP SESSIONS
8. WHATSAPP EVENTS
9. CONVERSATIONS
10. MESSAGES
11. MESSAGE ATTACHMENTS
12. CASES
13. DOCUMENTS
14. OCR
15. VALIDATIONS
16. ADDRESSES
17. GEOLOCATION
18. REFERENCES
19. WORKFLOWS
20. RULES
21. AI AGENTS
22. HUMAN REVIEW
23. NOTIFICATIONS
24. AUDIT
25. SETTINGS
26. INTEGRATIONS

No crear un único servicio que concentre toda la lógica.

---

## 11. ARQUITECTURA BASADA EN EVENTOS

Cada acción importante debe producir un evento interno.

Ejemplos:

```
WHATSAPP_SESSION_CREATED
WHATSAPP_QR_GENERATED
WHATSAPP_CONNECTED
WHATSAPP_DISCONNECTED
WHATSAPP_RECONNECTING
WHATSAPP_LOGGED_OUT
CONTACT_CREATED
MESSAGE_RECEIVED
MESSAGE_NORMALIZED
MESSAGE_QUEUED
MESSAGE_PROCESSED
MESSAGE_SENT
MESSAGE_DELIVERED
MESSAGE_FAILED
IMAGE_RECEIVED
DOCUMENT_RECEIVED
AUDIO_RECEIVED
LOCATION_RECEIVED
CONSENT_ACCEPTED
CASE_CREATED
DOCUMENT_CLASSIFIED
IMAGE_QUALITY_ANALYZED
OCR_STARTED
OCR_COMPLETED
DATA_EXTRACTED
VALIDATION_STARTED
VALIDATION_COMPLETED
MISMATCH_DETECTED
GEOLOCATION_COMPLETED
HUMAN_REVIEW_REQUIRED
CASE_COMPLETED
```

Cada evento debe incluir cuando corresponda:

- eventId;
- eventType;
- timestamp;
- actorType;
- actorId;
- caseId;
- conversationId;
- whatsappSessionId;
- externalMessageId;
- correlationId;
- metadata.

El sistema debe permitir reconstruir qué ocurrió.

Los eventos de Baileys no deben pasar directamente a la lógica de negocio.

Siempre deben atravesar:

BAILEYS EVENT
↓
ADAPTER
↓
NORMALIZER
↓
DEDUPLICATION
↓
INTERNAL EVENT
↓
QUEUE
↓
BUSINESS LOGIC

---

## 12. INTEGRACIÓN DE WHATSAPP MEDIANTE BAILEYS

### OBJETIVO

Integrar WhatsApp mediante Baileys como canal principal de comunicación.

Baileys debe actuar únicamente como adaptador de transporte.

La lógica empresarial no debe depender directamente de:

- objetos internos de Baileys;
- estructuras de mensajes específicas de Baileys;
- eventos nativos de la librería.

Crear modelos internos propios.

### PRINCIPIO DE DESACOPLAMIENTO

Definir una interfaz conceptual:

WhatsAppProvider

Métodos esperados:

```
connect()
disconnect()
logout()
reconnect()
sendText()
sendImage()
sendDocument()
sendLocation()
downloadMedia()
getConnectionStatus()
```

Implementación inicial:

BaileysWhatsAppProvider

El resto del sistema debe consumir la interfaz y no la librería directamente.

---

## 13. GESTOR DE SESIONES DE WHATSAPP

Crear un WhatsApp Session Manager.

Responsabilidades:

- crear sesiones;
- generar QR;
- transmitir QR al frontend;
- persistir credenciales;
- restaurar sesiones;
- detectar conexión;
- detectar desconexión;
- reconectar;
- detectar logout;
- invalidar sesiones;
- mantener estado;
- evitar conexiones duplicadas.

Estados de sesión:

```
CREATED
QR_PENDING
QR_READY
CONNECTING
CONNECTED
RECONNECTING
DISCONNECTED
LOGGED_OUT
ERROR
DISABLED
```

Cada sesión debe registrar:

- id;
- name;
- phoneNumber;
- status;
- connectedAt;
- disconnectedAt;
- lastActivityAt;
- reconnectAttempts;
- lastErrorCode;
- createdBy;
- createdAt;
- updatedAt.

No guardar QR permanentemente.

No guardar secretos en logs.

---

## 14. PERSISTENCIA DE CREDENCIALES DE BAILEYS

NO depender en producción únicamente de archivos locales temporales.

Diseñar una abstracción:

WhatsAppAuthStateStore

Implementaciones posibles:

- DatabaseAuthStateStore;
- EncryptedStorageAuthStateStore.

Requisitos:

- persistencia segura;
- cifrado cuando corresponda;
- aislamiento por sesión;
- actualización incremental;
- recuperación después de reinicio;
- protección contra acceso no autorizado.

Nunca:

- imprimir credenciales;
- exponerlas al frontend;
- incluirlas en respuestas API;
- guardarlas en Git;
- guardarlas en archivos públicos;
- registrar su contenido completo.

La estrategia exacta debe diseñarse y documentarse antes de producción.

---

## 15. VINCULACIÓN MEDIANTE QR

El panel de administración debe permitir:

1. Crear una sesión.
2. Solicitar conexión.
3. Recibir el QR mediante WebSocket.
4. Mostrar el QR temporalmente.
5. Detectar expiración.
6. Solicitar nuevo QR.
7. Detectar escaneo.
8. Detectar conexión exitosa.
9. Ocultar el QR.
10. Mostrar estado conectado.

Solo usuarios autorizados pueden:

- crear sesiones;
- visualizar QR;
- cerrar sesiones;
- eliminar sesiones;
- reconectar sesiones.

Permisos sugeridos:

```
whatsapp.sessions.read
whatsapp.sessions.create
whatsapp.sessions.connect
whatsapp.sessions.disconnect
whatsapp.sessions.logout
whatsapp.sessions.delete
```

---

## 16. RECEPCIÓN DE MENSAJES

Baileys debe capturar mensajes entrantes.

Pipeline:

EVENTO BAILEYS
↓
VALIDACIÓN
↓
EXTRACCIÓN DE IDENTIFICADORES
↓
DEDUPLICACIÓN
↓
NORMALIZACIÓN
↓
PERSISTENCIA
↓
PUBLICACIÓN DE EVENTO
↓
COLA
↓
ORQUESTADOR

Tipos iniciales:

```
TEXT
IMAGE
DOCUMENT
PDF
AUDIO
LOCATION
CONTACT
UNKNOWN
```

Modelo interno conceptual:

```json
{
  "id": "...",
  "externalMessageId": "...",
  "sessionId": "...",
  "conversationId": "...",
  "contactId": "...",
  "direction": "INBOUND",
  "type": "IMAGE",
  "text": null,
  "timestamp": "...",
  "metadata": {}
}
```

No enviar objetos completos de Baileys al resto del sistema.

---

## 17. DEDUPLICACIÓN DE MENSAJES

WhatsApp puede generar eventos repetidos.

La deduplicación es obligatoria.

Usar como referencia:

- sessionId;
- externalMessageId;
- chatId;
- timestamp cuando sea necesario.

Crear restricción única cuando corresponda.

Pipeline:

EVENTO RECIBIDO
↓
GENERAR CLAVE DE IDEMPOTENCIA
↓
CONSULTAR EXISTENCIA
↓
SI EXISTE: IGNORAR
↓
SI NO EXISTE: PERSISTIR Y PROCESAR

Nunca ejecutar dos veces:

- creación de expediente;
- OCR;
- validación;
- respuesta automática;
- almacenamiento de documento;

por un webhook o evento duplicado.

---

## 18. PROCESAMIENTO ASÍNCRONO

No ejecutar procesos pesados dentro del listener de Baileys.

El listener debe:

1. recibir;
2. validar;
3. normalizar;
4. persistir;
5. encolar;
6. responder rápidamente al ciclo interno.

Procesar mediante BullMQ:

```
whatsapp-inbound
whatsapp-outbound
media-download
document-processing
ocr-processing
ai-processing
notification-processing
```

Configurar:

- retries;
- backoff;
- timeout;
- dead-letter strategy;
- idempotencia.

---

## 19. RECEPCIÓN DE MULTIMEDIA

Para imágenes, documentos y PDF:

EVENTO
↓
VALIDACIÓN
↓
DESCARGA CONTROLADA
↓
LÍMITE DE TAMAÑO
↓
VALIDACIÓN MIME
↓
HASH SHA-256
↓
ANÁLISIS DE SEGURIDAD
↓
ALMACENAMIENTO PRIVADO
↓
CREACIÓN DE ATTACHMENT
↓
CLASIFICACIÓN
↓
PIPELINE DOCUMENTAL

Guardar:

- externalMessageId;
- mimeType;
- originalFilename;
- size;
- hash;
- storageKey;
- source;
- receivedAt.

No guardar archivos grandes directamente en PostgreSQL.

No usar URLs públicas permanentes.

---

## 20. ENVÍO DE MENSAJES

Crear una cola de salida.

Nunca enviar directamente desde el agente de IA.

Pipeline:

AGENTE / OPERADOR / WORKFLOW
↓
OUTBOUND MESSAGE REQUEST
↓
VALIDACIÓN
↓
PERSISTENCIA
↓
COLA
↓
WHATSAPP PROVIDER
↓
BAILEYS
↓
RESULTADO
↓
AUDITORÍA

Estados:

```
PENDING
QUEUED
SENDING
SENT
DELIVERED
READ
FAILED
```

Cuando un estado no esté disponible de forma confiable, no inventarlo.

---

## 21. RECONEXIÓN Y RECUPERACIÓN

Implementar estrategia controlada.

Ante desconexión:

1. identificar causa;
2. registrar evento;
3. determinar si es recuperable;
4. aplicar backoff;
5. limitar intentos;
6. evitar loops infinitos;
7. escalar si requiere nuevo QR.

Diferenciar:

- desconexión temporal;
- pérdida de red;
- reinicio del proceso;
- credenciales inválidas;
- logout;
- sesión revocada.

No intentar reconexión infinita.

No ocultar errores permanentes.

---

## 22. INTERVENCIÓN HUMANA

Desde el panel:

- abrir conversación;
- ver mensajes;
- ver archivos;
- ver estado del expediente;
- pausar IA;
- tomar control;
- enviar mensajes;
- devolver control a IA.

Estados sugeridos:

```
AI_ACTIVE
HUMAN_ACTIVE
AI_PAUSED
WAITING_CUSTOMER
CLOSED
```

Cuando HUMAN_ACTIVE:

- la IA no debe enviar mensajes automáticamente;
- puede analizar en segundo plano;
- puede generar sugerencias;
- no debe responder sin autorización.

---

## 23. MÓDULOS DEL PANEL

### DASHBOARD

Mostrar:

- expedientes nuevos;
- completos;
- incompletos;
- en revisión;
- rechazados;
- documentos pendientes;
- conversaciones activas;
- sesiones de WhatsApp;
- estado de conexiones;
- mensajes fallidos;
- tiempo promedio;
- actividad reciente;
- mapa general.

### CONVERSACIONES

Permitir:

- visualizar conversaciones;
- buscar;
- filtrar;
- asignar operadores;
- intervenir;
- pausar IA;
- reactivar IA;
- enviar mensajes;
- consultar documentos;
- consultar estado.

### WHATSAPP

Permitir:

- visualizar sesiones;
- crear sesión;
- mostrar QR;
- conectar;
- reconectar;
- desconectar;
- cerrar sesión;
- consultar estado;
- consultar última actividad;
- consultar errores.

### EXPEDIENTES

Mostrar:

- identidad;
- datos de contacto;
- documentos;
- referencias;
- domicilio;
- mapa;
- coordenadas;
- validaciones;
- comparaciones;
- alertas;
- score;
- historial;
- auditoría.

### VALIDACIONES

Bandejas para:

- documentos ilegibles;
- documentos incompletos;
- baja confianza OCR;
- nombres inconsistentes;
- domicilios diferentes;
- documentos vencidos;
- ubicaciones dudosas;
- posibles duplicados.

### MAPA

Mostrar:

- expedientes;
- clusters;
- filtros;
- estado;
- trámite;
- precisión;
- ficha rápida.

### ADMINISTRACIÓN

Configurar:

- usuarios;
- roles;
- permisos;
- trámites;
- documentos;
- campos;
- reglas;
- workflows;
- mensajes;
- integraciones;
- sesiones de WhatsApp;
- conservación de datos.

---

## 24. MÁQUINA DE ESTADOS CONVERSACIONAL

El agente debe depender de estados persistentes.

Estados iniciales:

```
NEW_CONTACT
CONSENT_PENDING
PROCESS_SELECTION
PERSONAL_DATA_PENDING
IDENTITY_DOCUMENT_PENDING
IDENTITY_VALIDATION_PENDING
ADDRESS_DOCUMENT_PENDING
ADDRESS_VALIDATION_PENDING
CONTACT_VALIDATION_PENDING
REFERENCES_PENDING
LOCATION_PENDING
FINAL_VALIDATION
HUMAN_REVIEW
COMPLETED
CANCELLED
```

Reglas:

- guardar el estado;
- registrar transiciones;
- validar transiciones permitidas;
- impedir saltos inválidos;
- continuar después de interrupciones;
- no pedir datos ya validados.

Nunca depender únicamente del historial de mensajes enviado al modelo.

---

## 25. SISTEMA MULTIAGENTE

No usar una única IA para todo.

### AGENTE ORQUESTADOR

Responsabilidades:

- interpretar intención;
- consultar expediente;
- consultar estado;
- decidir siguiente acción;
- delegar;
- generar respuesta.

### AGENTE DOCUMENTAL

Responsabilidades:

- clasificar;
- detectar anverso;
- detectar reverso;
- evaluar calidad;
- solicitar reintento.

### AGENTE DE EXTRACCIÓN

Responsabilidades:

- estructurar OCR;
- normalizar nombres;
- extraer fechas;
- extraer direcciones;
- extraer identificadores.

### AGENTE DE VALIDACIÓN

Responsabilidades:

- comparar;
- detectar inconsistencias;
- generar alertas;
- producir confianza.

### AGENTE DE UBICACIÓN

Responsabilidades:

- normalizar dirección;
- solicitar geocodificación;
- comparar ubicaciones;
- calcular distancia.

### AGENTE SUPERVISOR

Responsabilidades:

- revisar integridad;
- detectar faltantes;
- determinar si el caso puede continuar.

Cada agente debe tener:

- responsabilidad limitada;
- entradas estructuradas;
- salidas estructuradas;
- esquema validado;
- logs;
- manejo de errores;
- timeout;
- reintentos controlados.

---

## 26. PRINCIPIO DE TRAZABILIDAD DE DATOS

La IA nunca debe inventar datos ausentes.

Cada dato extraído debe registrar:

- valor;
- tipo;
- fuente;
- documentId;
- página;
- confianza;
- proveedor;
- fecha;
- versión del extractor.

Ejemplo:

```json
{
  "field": "fullName",
  "value": "EDGAR LOVERA",
  "source": "DOCUMENT_OCR",
  "documentId": "...",
  "page": 1,
  "confidence": 0.97
}
```

Los datos inferidos deben diferenciarse de los datos verificados.

Estados sugeridos:

```
DECLARED
EXTRACTED
NORMALIZED
MATCHED
VERIFIED
REJECTED
```

---

## 27. DOCUMENTOS ACEPTADOS

### IDENTIFICACIONES

- INE;
- pasaporte;
- cédula profesional;
- licencia de conducir;
- documento migratorio;
- otros configurables.

### COMPROBANTES

- CFE;
- agua;
- internet;
- telefonía;
- gas;
- estado de cuenta bancario;
- predial;
- otros configurables.

Pipeline:

RECEPCIÓN POR WHATSAPP
↓
DESCARGA MEDIANTE ADAPTADOR
↓
VALIDACIÓN MIME
↓
ANÁLISIS DE SEGURIDAD
↓
HASH SHA-256
↓
ALMACENAMIENTO PRIVADO
↓
CLASIFICACIÓN
↓
CALIDAD
↓
OCR
↓
EXTRACCIÓN
↓
VALIDACIÓN
↓
COMPARACIÓN
↓
DECISIÓN

---

## 28. CALIDAD DE IMAGEN

Antes del OCR evaluar:

- desenfoque;
- resolución;
- reflejos;
- oscuridad;
- sobreexposición;
- documento cortado;
- bordes faltantes;
- texto ilegible;
- orientación;
- distancia.

Estados:

```
ACCEPTED
RETRY_REQUIRED
HUMAN_REVIEW
```

No continuar automáticamente con información de baja calidad cuando afecte una decisión importante.

Si el resultado es RETRY_REQUIRED:

1. registrar motivo;
2. actualizar expediente;
3. generar instrucción clara;
4. enviar solicitud mediante cola de salida;
5. esperar nuevo archivo.

---

## 29. CAPA DE OCR

Crear una abstracción.

Interfaz conceptual:

OCRProvider

Métodos:

```
analyzeDocument()
extractText()
extractFields()
getConfidence()
```

Proveedores posibles:

- Google Document AI;
- Google Cloud Vision;
- PaddleOCR;
- otros futuros.

No acoplar el dominio a la respuesta de un proveedor.

Crear un modelo interno propio.

---

## 30. ESQUEMAS DE IDENTIFICACIÓN

### INE

Extraer cuando exista:

- nombre;
- apellidos;
- domicilio;
- CURP;
- fecha de nacimiento;
- sexo;
- vigencia;
- clave de elector;
- OCR;
- CIC;
- número de emisión.

### PASAPORTE

Extraer:

- nombre;
- apellidos;
- nacionalidad;
- fecha de nacimiento;
- sexo;
- número;
- expedición;
- vencimiento;
- MRZ.

### CÉDULA PROFESIONAL

Extraer:

- nombre;
- número;
- profesión;
- institución;
- fecha.

### LICENCIA

Extraer:

- nombre;
- número;
- entidad;
- tipo;
- expedición;
- vencimiento;
- domicilio cuando exista.

No asumir formatos universales.

---

## 31. COMPROBANTES DE DOMICILIO

Extraer:

- titular;
- dirección completa;
- calle;
- número exterior;
- número interior;
- colonia;
- código postal;
- municipio o alcaldía;
- estado;
- país;
- fecha de emisión;
- periodo;
- emisor;
- número de servicio enmascarado.

Comparar:

- dirección declarada;
- identificación;
- comprobante;
- dirección normalizada;
- ubicación compartida.

---

## 32. GOOGLE MAPS Y UBICACIÓN

Crear módulo independiente.

Integraciones previstas:

- Geocoding API;
- Address Validation API;
- Places API cuando corresponda.

Pipeline:

UBICACIÓN RECIBIDA POR WHATSAPP
O
DIRECCIÓN EXTRAÍDA
↓
NORMALIZACIÓN
↓
VALIDACIÓN
↓
GEOCODIFICACIÓN
↓
COORDENADAS
↓
PRECISIÓN
↓
COMPARACIÓN

Guardar:

- dirección original;
- dirección normalizada;
- latitud;
- longitud;
- Place ID;
- precisión;
- proveedor;
- fecha.

Ubicación compartida:

- latitud;
- longitud;
- fecha;
- fuente;
- externalMessageId.

Calcular distancia entre ubicación compartida y domicilio.

Umbrales iniciales configurables:

```
0–100 m:      ALTA COINCIDENCIA
101–500 m:    REVISIÓN
Más de 500 m: ALERTA
```

No hardcodear estos valores.

---

## 33. EMAIL, TELÉFONOS Y REFERENCIAS

Recopilar:

- teléfono de WhatsApp;
- celular;
- teléfono alternativo;
- email;
- referencias.

### EMAIL

- sintaxis;
- dominio;
- OTP cuando se requiera.

### TELÉFONO

- código de país;
- formato;
- duplicidad;
- OTP cuando corresponda.

### REFERENCIAS

- nombre;
- teléfono;
- relación;
- estado.

No investigar, rastrear ni enriquecer datos de terceros sin autorización y finalidad legítima.

---

## 34. MOTOR DE COMPARACIÓN

No usar igualdad exacta como único criterio.

Contemplar:

- mayúsculas;
- minúsculas;
- acentos;
- caracteres;
- nombres compuestos;
- nombres omitidos;
- orden;
- abreviaturas;
- errores OCR.

Cada comparación debe registrar:

- field;
- valueA;
- sourceA;
- valueB;
- sourceB;
- similarity;
- threshold;
- result.

---

## 35. MOTOR DE SCORE

No hardcodear pesos.

Categorías:

```
IDENTITY_SCORE
DOCUMENT_QUALITY_SCORE
ADDRESS_SCORE
CONTACT_SCORE
GEOLOCATION_SCORE
CONSISTENCY_SCORE
```

Estados iniciales configurables:

```
90–100:  APPROVED
70–89:   REVIEW
0–69:    NOT_APPROVED
```

Los pesos deben depender del tipo de trámite.

La IA no puede modificar pesos directamente.

---

## 36. MODELO DE DATOS

Diseñar antes de migrar.

Entidades mínimas:

```
users
roles
permissions
user_roles

contacts
contact_phones
contact_emails
references

whatsapp_sessions
whatsapp_auth_states
whatsapp_connection_events

conversations
messages
message_attachments
message_delivery_events

cases
case_types
case_status_history

documents
document_types
document_files
document_extractions

addresses
geolocations

validations
validation_results
data_comparisons

workflows
workflow_steps
workflow_executions

rules
rule_executions

ai_agents
ai_executions

human_reviews
review_decisions

audit_logs
system_events
notifications
integrations
```

Antes de crear migraciones:

1. generar ERD;
2. explicar relaciones;
3. explicar cardinalidades;
4. identificar índices;
5. identificar restricciones;
6. identificar datos sensibles;
7. definir estrategia de credenciales de Baileys;
8. solicitar aprobación.

---

## 37. SEGURIDAD

Aplicar:

- HTTPS;
- cifrado;
- almacenamiento privado;
- URLs firmadas temporales;
- RBAC;
- mínimo privilegio;
- sesiones seguras;
- secretos externos al código;
- auditoría;
- rate limiting;
- validación MIME;
- límites;
- análisis de archivos;
- protección contra inyección;
- protección contra IDOR;
- aislamiento de datos.

Para WhatsApp:

- cifrar credenciales persistidas cuando corresponda;
- limitar acceso a gestión de sesiones;
- registrar acciones administrativas;
- no exponer auth state;
- no exponer secretos;
- no registrar contenido sensible completo;
- validar archivos recibidos;
- limitar tamaño de multimedia;
- proteger endpoints de administración.

Nunca:

- imprimir secretos;
- subir .env;
- guardar tokens en Git;
- crear URLs públicas permanentes;
- registrar documentos completos en logs;
- registrar datos sensibles innecesarios;
- imprimir credenciales de Baileys;
- enviar credenciales al navegador.

---

## 38. PRIVACIDAD

Antes de recopilar documentos:

1. identificar trámite;
2. presentar aviso;
3. solicitar consentimiento cuando corresponda;
4. guardar evidencia;
5. guardar versión;
6. guardar fecha.

Crear políticas para:

- conservación;
- eliminación;
- anonimización;
- exportación;
- acceso.

Aplicar minimización de datos.

El hecho de que un usuario envíe un mensaje por WhatsApp no autoriza automáticamente cualquier tratamiento posterior de datos.

---

## 39. DISEÑO VISUAL

Usar la identidad de Enlace Yacedi.

Concepto:

- SaaS empresarial;
- tecnológico;
- moderno;
- confiable;
- limpio;
- premium.

Paleta:

- azul marino;
- magenta;
- azul eléctrico;
- degradados controlados;
- blanco en áreas documentales.

No saturar.

Priorizar:

- legibilidad;
- estados claros;
- alertas;
- mapas;
- documentos;
- navegación rápida.

Responsive para:

- escritorio;
- tablet;
- móvil.

El módulo de WhatsApp debe mostrar claramente:

- conectado;
- conectando;
- QR pendiente;
- reconectando;
- desconectado;
- error;
- logout requerido.

---

## 40. PRUEBAS OBLIGATORIAS

### UNIT TESTS

Para:

- reglas;
- estados;
- comparaciones;
- score;
- normalización;
- validadores;
- normalizador de mensajes;
- generación de claves de idempotencia;
- clasificación de tipos de mensaje;
- estrategia de reconexión.

### INTEGRATION TESTS

Para:

- base de datos;
- colas;
- almacenamiento;
- eventos de Baileys;
- persistencia de sesión;
- recepción de mensajes;
- envío de mensajes;
- multimedia;
- proveedores.

### E2E

Para flujos críticos:

- crear sesión;
- generar QR;
- conectar WhatsApp;
- recuperar sesión;
- contacto nuevo;
- expediente;
- documento;
- OCR;
- ubicación;
- revisión;
- finalización;
- intervención humana.

Casos obligatorios:

- documento borroso;
- documento duplicado;
- OCR fallido;
- mensaje repetido;
- evento duplicado;
- sesión desconectada;
- reconexión exitosa;
- sesión revocada;
- QR expirado;
- ubicación ausente;
- dirección inválida;
- nombre inconsistente;
- proveedor externo caído;
- reintento de job;
- conversación retomada;
- reinicio del servidor con sesión existente.

---

## 41. OBSERVABILIDAD

Implementar:

- logs estructurados;
- correlationId;
- métricas;
- errores;
- duración de jobs;
- fallos OCR;
- fallos de proveedores;
- mensajes duplicados;
- reintentos;
- conexiones activas;
- desconexiones;
- intentos de reconexión;
- errores de envío;
- mensajes pendientes.

Nunca incluir datos sensibles completos en logs.

Para WhatsApp registrar únicamente lo necesario:

- sessionId;
- eventType;
- externalMessageId cuando corresponda;
- estado;
- código de error sanitizado;
- duración;
- correlationId.

---

## 42. PLAN DE IMPLEMENTACIÓN

### FASE 0 — DESCUBRIMIENTO

NO escribir código.

Entregar:

- análisis del problema;
- alcance MVP;
- fuera de alcance;
- actores;
- casos de uso;
- flujo WhatsApp;
- flujo operador;
- arquitectura;
- módulos;
- modelo conceptual;
- estados;
- riesgos;
- estrategia de Baileys;
- estrategia de persistencia de sesiones;
- estrategia de recuperación;
- estrategia de seguridad.

Esperar aprobación.

---

### FASE 1 — FUNDACIÓN

Implementar:

- monorepo;
- frontend;
- backend;
- PostgreSQL;
- Prisma;
- Redis;
- BullMQ;
- autenticación;
- RBAC;
- Docker;
- configuración;
- logging;
- manejo de errores;
- health checks.

No implementar todavía IA compleja.

---

### FASE 2 — WHATSAPP CON BAILEYS

Implementar:

- módulo WhatsApp;
- interfaz WhatsAppProvider;
- BaileysWhatsAppProvider;
- WhatsAppSessionManager;
- persistencia de auth state;
- creación de sesiones;
- generación de QR;
- WebSocket para QR;
- estados de conexión;
- reconexión;
- logout;
- recepción de mensajes;
- normalización;
- deduplicación;
- persistencia;
- cola de entrada;
- cola de salida;
- envío de texto.

No avanzar hasta probar:

- QR;
- conexión;
- reinicio;
- recuperación;
- mensaje entrante;
- mensaje saliente;
- duplicados;
- desconexión.

---

### FASE 3 — CONVERSACIONES Y CONTACTOS

Implementar:

- contactos;
- conversaciones;
- mensajes;
- historial;
- asignación;
- intervención humana;
- pausa de IA;
- panel de conversaciones.

---

### FASE 4 — MULTIMEDIA Y DOCUMENTOS

Implementar:

- recepción de imágenes;
- recepción de PDF;
- recepción de documentos;
- descarga;
- MIME;
- hash;
- almacenamiento privado;
- attachments;
- pipeline documental.

---

### FASE 5 — EXPEDIENTES Y WORKFLOWS

Implementar:

- cases;
- case types;
- estados;
- transiciones;
- workflows;
- pasos;
- reglas;
- auditoría.

---

### FASE 6 — OCR Y EXTRACCIÓN

Implementar:

- abstracción OCR;
- clasificación;
- calidad;
- extracción;
- trazabilidad;
- confianza.

---

### FASE 7 — IA MULTIAGENTE

Implementar:

- orquestador;
- agente documental;
- agente extractor;
- agente validador;
- agente de ubicación;
- agente supervisor.

Toda salida debe ser estructurada y validada.

---

### FASE 8 — GEOLOCALIZACIÓN

Implementar:

- recepción de ubicación desde WhatsApp;
- direcciones;
- normalización;
- Google Maps;
- geocodificación;
- comparación;
- distancias;
- mapa.

---

### FASE 9 — VALIDACIÓN Y SCORE

Implementar:

- comparaciones;
- inconsistencias;
- score;
- reglas configurables;
- revisión humana.

---

### FASE 10 — HARDENING

Implementar:

- pruebas completas;
- seguridad;
- observabilidad;
- métricas;
- optimización;
- documentación;
- recuperación;
- backups;
- auditoría.

---

## 43. REGLA ESPECIAL PARA CLAUDE CODE

Claude Code NO debe comenzar escribiendo código inmediatamente.

La primera respuesta dentro del repositorio debe incluir:

1. Qué encontró.
2. Qué stack existe.
3. Qué estructura existe.
4. Qué falta.
5. Qué conflictos detectó.
6. Cómo propone integrar Baileys.
7. Cómo propone persistir sesiones.
8. Cómo propone normalizar mensajes.
9. Cómo propone manejar multimedia.
10. Cómo propone manejar reconexiones.
11. Qué archivos creará.
12. Qué archivos modificará.
13. Qué migraciones serán necesarias.
14. Qué riesgos existen.
15. Qué pruebas ejecutará.

Después debe esperar aprobación para cambios estructurales importantes.

---

## 44. REGLA DE DEPENDENCIAS

Antes de instalar Baileys:

1. verificar si ya existe;
2. verificar package manager;
3. verificar versión de Node.js;
4. verificar compatibilidad;
5. revisar dependencias relacionadas;
6. explicar qué se instalará;
7. evitar paquetes duplicados.

No instalar múltiples librerías de WhatsApp para resolver el mismo problema.

No mezclar:

- Baileys;
- whatsapp-web.js;
- Venom;
- otros clientes;

sin una razón arquitectónica explícita y autorización.

---

## 45. REGLA DE FUTURO

Aunque Baileys sea el proveedor inicial, la arquitectura debe permitir sustituirlo.

La lógica empresarial debe depender de:

WhatsAppProvider

No de:

Baileys directamente.

Objetivo:

DOMINIO
↓
INTERFAZ
↓
ADAPTADOR
↓
BAILEYS

Esto permitirá en el futuro integrar:

- otro proveedor de WhatsApp;
- API oficial;
- Telegram;
- Messenger;
- otros canales;

sin reconstruir expedientes, workflows, OCR, validaciones ni agentes.

---

## 46. DEFINICIÓN DE TERMINADO PARA WHATSAPP

La integración de WhatsApp NO está terminada solo porque aparece un QR.

Debe demostrar:

- conexión exitosa;
- persistencia;
- recuperación después de reinicio;
- recepción de texto;
- envío de texto;
- recepción de imagen;
- recepción de documento;
- recepción de PDF;
- recepción de ubicación;
- deduplicación;
- almacenamiento seguro;
- procesamiento mediante colas;
- intervención humana;
- reconexión controlada;
- manejo de logout;
- logs sanitizados;
- pruebas.

Solo entonces puede considerarse una integración funcional.

---

## 47. INSTRUCCIÓN FINAL

Construye este sistema como infraestructura empresarial real.

No construyas:

- un demo frágil;
- un chatbot monolítico;
- una integración de WhatsApp pegada directamente a la IA;
- un listener que procese todo;
- una sesión guardada únicamente en memoria;
- un sistema dependiente de un único modelo;
- un sistema sin auditoría.

Construye:

- un canal de WhatsApp desacoplado;
- un gestor de sesiones robusto;
- una arquitectura orientada a eventos;
- procesamiento asíncrono;
- expedientes persistentes;
- agentes especializados;
- validaciones verificables;
- trazabilidad completa;
- intervención humana;
- seguridad;
- capacidad de evolución.

La prioridad es:

CORRECCIÓN
↓
SEGURIDAD
↓
TRAZABILIDAD
↓
ESTABILIDAD
↓
MANTENIBILIDAD
↓
ESCALABILIDAD
↓
VELOCIDAD DE DESARROLLO
