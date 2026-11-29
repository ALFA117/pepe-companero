<div align="center">

<img src="docs/logo/pepe-logo.svg" alt="Logo de Pepe: cabeza de ajolote sobre un círculo turquesa" width="150" />

# Pepe, el compañero que se equivoca

### El ajolote de secundaria que hace su tarea mal… para que tú aprendas a corregirla.

[![Demo en vivo](https://img.shields.io/badge/Demo_en_vivo-pepe--companero.vercel.app-14857d?style=for-the-badge&logo=vercel&logoColor=white)](https://pepe-companero.vercel.app)
[![Probar sin código](https://img.shields.io/badge/Probar_sin_código-1_clic-e0457b?style=for-the-badge)](https://pepe-companero.vercel.app)
[![UniconHub Hack](https://img.shields.io/badge/UniconHub_Hack-2026-6d4bd1?style=for-the-badge)](https://hackathon.uniconhub.org)

![Next.js](https://img.shields.io/badge/Next.js_16-000000?logo=nextdotjs&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)
![Supabase](https://img.shields.io/badge/Supabase-3FCF8E?logo=supabase&logoColor=white)
![WhatsApp](https://img.shields.io/badge/WhatsApp-25D366?logo=whatsapp&logoColor=white)
![Groq](https://img.shields.io/badge/Groq_·_gpt--oss-F55036)
![Vercel](https://img.shields.io/badge/Vercel-000000?logo=vercel&logoColor=white)
<br/>
[![CI](https://github.com/ALFA117/pepe-companero/actions/workflows/ci.yml/badge.svg)](https://github.com/ALFA117/pepe-companero/actions/workflows/ci.yml)
![Pruebas](https://img.shields.io/badge/pruebas-395_pasando-2ea44f)
![Juez](https://img.shields.io/badge/Juez_IA-29%2F29_casos-2ea44f)
![Lighthouse móvil](https://img.shields.io/badge/Lighthouse_móvil-97_rendimiento_·_100_accesibilidad-2ea44f)

<br/>

<img src="docs/img/hero.jpg" alt="Pepe en una laptop (página de inicio) y en un celular (chat con Pepe)" width="100%" />

**[▶ Probar ahora](https://pepe-companero.vercel.app)** · **[Panel del maestro](https://pepe-companero.vercel.app/docente)** · **[Cómo funciona](#-cómo-funciona)** · **[Ficha de entrega](docs/ENTREGA.md)**

</div>

---

## 🎯 El problema

En México, la mayoría de los jóvenes no alcanza el mínimo en matemáticas ni en lectura, y hoy **cualquier alumno puede pedirle la respuesta a una IA sin entenderla**. El maestro, con 40 o más alumnos, no sabe quién aprendió de verdad.

<div align="center">

| | México | Promedio OCDE |
|:--|:--:|:--:|
| Alcanza el nivel mínimo en **matemáticas** | **34 %** | 69 % |
| Alcanza el nivel mínimo en **lectura** | **53 %** | 74 % |

<sub>Fuente: OCDE, <a href="https://www.oecd.org/pisa/publications/Countrynote_MEX_Spanish.pdf">PISA 2022, nota de país de México</a>.</sub>

</div>

El reto del hackathon: **identificar el nivel real de cada estudiante e impulsarlo a esforzarse.**

## 💡 La idea: invertir los papeles

Los tutores con IA le dan la respuesta al alumno. **Pepe hace lo contrario:** es un compañero que se equivoca a propósito, y el alumno es el experto que tiene que corregirlo.

```
 Pepe:   "Mi profe me dejó 1/2 + 1/3. Sumé los de arriba y los de abajo: me salió 2/5 😎 ¿Me la va a calificar bien?"
 Alumno: "No, no se suman los de abajo… son pedazos de distinto tamaño."
 Pepe:   "¡Me salvaste! ¿Me explicas con tus palabras qué hice mal?"
```

Si el alumno se atora, Pepe le da **pistas cada vez más concretas, pero nunca la respuesta**: no la conoce. **El escalón donde lo resolvió es su nivel real**, y eso es lo que ve el maestro.

<div align="center">
<img src="docs/img/tres.jpg" alt="Tres celulares: la página de inicio, el chat con Pepe con botones de respuesta, atajos de pista y medidor de pistas, y la tarjeta de reto terminado" width="100%" />
<br/><sub>Inicio · el chat con respuestas en botones, atajos <b>Dame una pista</b> / <b>Repetir pregunta</b> y el medidor de pistas (●○○○) · la tarjeta al terminar.</sub>
</div>

## 🪜 La escalera de ayuda

| Escalón | Lo que hace Pepe | Lo que ve el maestro |
|:--:|:--|:--|
| **0 · Solo** | Plantea su error y pregunta si está bien | Domina el tema |
| **1 · Acotar** | Da opciones: "¿cuál de mis dos pasos está mal?" | Sabe, pero le cuesta ubicar el error |
| **2 · Sentido común** | Lo baja a algo concreto: "media pizza más otro pedazo…" | Necesita conectar con algo real |
| **3 · Juntos** | Resuelven un ejemplo parecido, no el mismo | Necesitó un ejemplo guiado |
| **4 · Repaso** | Baja a un tema anterior y luego regresa | Le falta un tema previo: repasarlo en clase |

<div align="center">
<img src="docs/img/interactivo.jpg" alt="Sección interactiva de la página: mini reto 'Pruébalo tú' y la escalera de ayuda con pestañas del 0 al 4" width="90%" />
<br/><sub>En la página de inicio puedes probar un mini reto y recorrer la escalera sin registrarte.</sub>
</div>

## 🧩 Lo que pasa cuando el alumno no contesta "bien"

Un niño de secundaria no siempre responde la pregunta. Pepe distingue lo que **es** una respuesta de lo que **no**, para que el nivel que ve el maestro sea real:

| Si el alumno escribe… | Pepe… | ¿Cuenta para su nivel? |
|:--|:--|:--:|
| "hola", "jaja", "ok", 👍 | Saluda y repite su pregunta | No |
| "espera, déjame pensar" | "¡Tómate tu tiempo!" | No |
| "menú" · "repite" · "mi progreso" | Explica, repite la pregunta o cuenta sus retos | No |
| "no sé" · **Dame una pista** | Baja un escalón con una pista más concreta | Sí |
| "ya dime la respuesta" | "¡Yo tampoco la sé, por eso te pregunto!" | Sí |
| "otro reto" a media tarea | "Primero terminemos este" y ofrece pista | No |
| Un insulto | Pone un límite amable y sigue | No |
| "nadie me quiere", "me quiero morir" | Responde con cuidado, da la **Línea de la Vida (800 911 2000)** y **avisa al maestro** | No |
| "gracias" al terminar | No arranca otro reto por sorpresa: ofrece **Otro reto** y **Mi progreso** | — |
| La IA no responde (límite, caída) | Pide repetir en vez de subirle el nivel por un error nuestro | No |

Todo esto funciona igual en **WhatsApp** (con botones) y en la **web** (con atajos), sin gastar una llamada a la IA.

<div align="center">
<img src="docs/img/casos.jpg" alt="Dos celulares: a la izquierda Pepe contesta un 'ok' y un 'menú' sin subir el nivel; a la derecha responde con cuidado a un mensaje de riesgo y da la Línea de la Vida" width="100%" />
<br/><sub>Izquierda: un "ok" y un "menú" no cuentan como respuesta. Derecha: ante un mensaje de riesgo, Pepe deja la tarea, da ayuda real y avisa al maestro.</sub>
</div>

## 📚 Dos materias, un mismo motor

- **Matemáticas:** Pepe resuelve con un error típico de secundaria (fracciones, ecuaciones, porcentajes, jerarquía de operaciones).
- **Lectura:** el alumno **le lee el texto a Pepe en una nota de voz** (medimos palabras por minuto, pausas y precisión estimada) y luego corrige una conclusión equivocada citando el texto. Las lecturas son mexicanas: el ajolote de Xochimilco, los cenotes, la mariposa monarca y los tamales.
- **10 retos** validados automáticamente, con **WhatsApp y web** sobre el mismo motor.

## 👩‍🏫 El panel del maestro

<div align="center">
<img src="docs/img/panel.jpg" alt="Panel del maestro: resumen de la semana, indicadores, la escalera del grupo y dónde se atora el grupo" width="100%" />
</div>

- **Resumen de la semana** y a quién atender primero.
- **La escalera del grupo:** cuántos alumnos resolvieron en cada escalón.
- **Dónde se atora el grupo:** las brechas más comunes, para saber qué repasar mañana.
- **Necesitan atención hoy:** lectura lenta o ayuda máxima, con nombre y motivo.
- **Asignar reto** por WhatsApp y **hojas de práctica** por nivel, listas para imprimir.

<table>
<tr>
<td width="50%"><img src="docs/img/ficha.jpg" alt="Ficha de un alumno con explicación final, lectura en voz alta y conversación" /><p align="center"><sub>Ficha del alumno: nivel, fluidez lectora y la conversación completa.</sub></p></td>
<td width="50%"><img src="docs/img/hojas.jpg" alt="Hojas de práctica con brechas del grupo y vista previa de tres niveles" /><p align="center"><sub>Hojas de práctica según las brechas del grupo.</sub></p></td>
</tr>
</table>

## 🧠 Cómo funciona

```mermaid
flowchart LR
    A["WhatsApp / Web"] --> B["Juez IA: clasifica la respuesta"]
    B --> C{"Maquina de estados: TypeScript, 395 pruebas"}
    C -->|decide el escalon| D["Pepe IA: solo redacta"]
    D --> E["Filtro anti-respuesta"]
    E --> A
    C --> F[("Supabase")]
    F --> G["Panel del maestro"]
```

**Reglas que no se rompen**

1. **La IA no decide el nivel.** Un modelo clasifica la respuesta, el código decide el escalón y otro modelo solo redacta.
2. **Pepe nunca ve la solución.** Además, un filtro revisa cada mensaje; si algo se escapa, se cambia por el texto del paso escrito a mano.
3. **Pepe solo habla del reto.** Es pedagógico y cumple la política de WhatsApp Business de 2026, que prohíbe los chatbots de propósito general.
4. **Privacidad de menores desde el diseño:** el audio no se guarda y el teléfono se guarda con hash y cifrado.
5. **Primero el alumno, luego la tarea.** Un mensaje de riesgo nunca se califica: Pepe da la Línea de la Vida y el maestro lo ve primero en su panel.

## 🇲🇽 Hecho para México

| | |
|:--|:--|
| 📱 **Sin instalar nada** | Funciona por WhatsApp, en cualquier celular y con pocos datos |
| ⚡ **Rápido en celulares sencillos** | Lighthouse móvil: **97** en rendimiento y **100** en accesibilidad |
| 📶 **Con mala señal** | El chat avisa "sin conexión" y reenvía solo cuando vuelve la señal |
| 🖨️ **Salones sin internet** | Hojas de práctica imprimibles |
| 🆘 **Cuida al alumno** | Ante un mensaje de riesgo da la **Línea de la Vida (800 911 2000)** y avisa al maestro |
| 💸 **Barato** | Unos **10 centavos de peso de IA por reto** (~US$0.55 por alumno al año); la web es gratis |
| 🧩 **Sin depender de un proveedor** | Modelos abiertos (*gpt-oss*); el modelo se cambia con una variable |

<sub>Costos estimados con precios públicos de noviembre de 2026 y el consumo real medido. Detalle y fuentes en la <a href="docs/ENTREGA.md">ficha de entrega</a>.</sub>

## 🛠️ Stack

| Capa | Tecnología |
|:--|:--|
| Web | Next.js 16 (App Router) · React 19 · TypeScript estricto · Tailwind 4 · Motion · Three.js |
| Datos | Supabase (Postgres con RLS) |
| IA | Groq: `gpt-oss-120b` (Juez), `gpt-oss-20b` (Pepe), Whisper (voz) · AI SDK · salidas validadas con zod |
| WhatsApp | API de WhatsApp Business vía Kapso (Twilio de respaldo) |
| Calidad | Vitest (395 pruebas, incluidas miles de conversaciones aleatorias contra la máquina de estados) · Lighthouse |
| Deploy | Vercel · Docker (imagen standalone) en Foundathyon |
| CI | GitHub Actions: lint, tipos, pruebas y build en cada push |

## 🚀 Correrlo en tu compu

```bash
pnpm install
cp .env.example .env.local   # llena tus llaves
pnpm dev                     # http://localhost:3000
```

Sin llaves de Supabase, todo corre en memoria con un grupo de demo de 45 alumnos. La guía completa (base de datos, deploy, WhatsApp, modelos y límites) está en **[docs/DESARROLLO.md](docs/DESARROLLO.md)**.

<details>
<summary><b>Comandos útiles</b></summary>

| Comando | Qué hace |
|---|---|
| `pnpm test` | 395 pruebas: máquina de estados, Juez, Pepe, filtro, fluidez, WhatsApp y panel |
| `pnpm typecheck` · `pnpm lint` · `pnpm build` | Tipos, ESLint y build |
| `pnpm simular` | Platica con Pepe en la terminal, con la IA real |
| `pnpm evaluar-juez` | 29 casos fijos contra el Juez real |
| `pnpm probar-supabase` · `pnpm probar-whatsapp` | Pruebas de integración contra Supabase y el flujo de WhatsApp |
| `pnpm seed-demo` · `pnpm reiniciar-pruebas` | Siembra el grupo de demo · deja limpios los alumnos de prueba |
| `pnpm logo` | Regenera el logo y los íconos desde el dibujo de Pepe |

</details>

## 🔒 Seguridad y privacidad

| Riesgo | Cómo se atiende |
|:--|:--|
| Datos de menores | El teléfono se guarda con hash SHA-256 con sal (para encontrarlo) y cifrado AES-256-GCM (para escribirle). El audio solo vive en memoria |
| Acceso a la base | Postgres con Row Level Security activado y sin políticas públicas: solo el servidor lee y escribe; la llave de servicio nunca llega al navegador |
| Panel del maestro | PIN con comparación en tiempo constante, cookie httpOnly que guarda un hash (no el PIN) y pausa ante intentos fallidos |
| Webhook de WhatsApp | Verifica la firma HMAC, responde al instante y procesa cada mensaje una sola vez (idempotencia por id) |
| Entradas | Todo lo que llega se valida con zod (largo de texto, tamaño de audio, formato de los modelos y de las variables de entorno) |
| Prompt injection | El texto del alumno es un dato para el Juez; Pepe no conoce la solución y un filtro revisa cada mensaje antes de enviarlo |
| Navegador | Encabezados de seguridad (HSTS, anti-iframe, nosniff, micrófono solo para la app) |

## ✅ Calidad

- **395 pruebas** con Vitest y un LLM falso, para que sean deterministas.
- **Pruebas de propiedades:** miles de conversaciones aleatorias que comprueban que la máquina de estados nunca se salta escalones ni se queda atorada.
- **Evaluación del Juez real:** 29 de 29 casos fijos (`pnpm evaluar-juez`).
- **Retos validados** con un esquema zod al cargar.
- **CI en cada push:** lint, TypeScript estricto, pruebas y build de producción.

## 🗂️ Estructura

```
src/
├── motor/     máquina de estados, Juez, Pepe, filtro anti-respuesta, intenciones y fluidez lectora
├── retos/     10 retos en JSON (5 de matemáticas, 5 de lectura) y su validación
├── canales/   WhatsApp: Kapso, Twilio y la lógica común
├── ia/        modelos configurables, cadena de respaldo y transcripción de voz
├── db/        repositorio con dos implementaciones: Supabase y memoria
├── panel/     cálculos del panel, asignar reto y hojas de práctica
└── app/       páginas (inicio, chat del alumno, panel, demo) y APIs (chat, whatsapp, salud)
supabase/      migraciones y seed
scripts/       simulador en terminal, evaluación del Juez y seed de demo
```

El detalle de cada carpeta y de la arquitectura está en [docs/DESARROLLO.md](docs/DESARROLLO.md).

## 🧭 Limitaciones y siguientes pasos

- **Validación en aula:** lo medido es técnico (pruebas y evaluación del Juez); el siguiente paso es un piloto con un grupo de secundaria.
- **Cuentas por maestro:** hoy el panel usa un PIN; lo siguiente es Supabase Auth con un grupo por maestro.
- **Precisión de lectura estimada:** la transcripción tiende a corregir los errores del alumno.
- **Ventana de WhatsApp:** «Asignar reto» solo escribe dentro de las 24 h desde el último mensaje del alumno.
- **Límite de la IA gratuita:** con el plan gratis de Groq caben unos 5 mensajes por minuto entre todos; el plan de pago lo quita.

## 👥 Equipo

| | Rol |
|:--|:--|
| **ALFA** | Full-stack e IA |
| **Diego** | Video y pitch |
| **Morita** | Diseño |

## 📂 Documentación

| Documento | Para qué |
|:--|:--|
| [docs/ENTREGA.md](docs/ENTREGA.md) | Ficha de entrega, guion del pitch, costos y fuentes |
| [docs/DEMO.md](docs/DEMO.md) | Guion de la demo en vivo, paso a paso |
| [docs/DESARROLLO.md](docs/DESARROLLO.md) | Arquitectura, cómo correrlo, base de datos, deploy y WhatsApp |
| [docs/PREGUNTAS-FRECUENTES.md](docs/PREGUNTAS-FRECUENTES.md) | Preguntas de producto, arquitectura y seguridad, con respuestas cortas |
| [docs/NOTAS-DE-DISENO.md](docs/NOTAS-DE-DISENO.md) | Qué se arregló, decisiones de diseño y checklist en celular |
| [docs/PLAN.md](docs/PLAN.md) | El plan original del hackathon |

---

<div align="center">

<img src="docs/logo/pepe-cabeza.svg" alt="" width="70" />

**Pepe no le hace la tarea al alumno: lo hace pensar.**

Hecho con 🩷 en México para el **UniconHub Hack 2026** · Licencia [MIT](LICENSE).

</div>
