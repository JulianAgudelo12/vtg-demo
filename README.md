# VTG: demo del sistema de inscripción

Demo navegable de **VTG WebForm**, la aplicación con la que estudiantes de la Universidad EAFIT se inscriben a los grupos estudiantiles durante el evento VTG (Vive Tu Grupo). La desarrolló el equipo de **Grupo NOVA**, del que formé parte.

**[Abrir la demo](https://julianagudelo12.github.io/vtg-demo/email/)** · [Estadísticas](https://julianagudelo12.github.io/vtg-demo/analytics/) · [Código original](https://github.com/gruponovaeafit/VTG-WebForm) · [Equipo](https://github.com/gruponovaeafit/VTG-WebForm/graphs/contributors?all=1)

![Pasos de la inscripción](capturas/inscripcion.png)

## Cómo probarla

1. Escribe un correo inventado que termine en `@eafit.edu.co`.
2. Completa los datos personales y académicos.
3. Elige uno de los 13 grupos y envía su formulario.
4. Abre **Estadísticas**: tu inscripción ya está sumada.

También puedes probar un correo de otro dominio o inscribirte dos veces al mismo grupo: ambos casos se rechazan.

![Panel de estadísticas](capturas/estadisticas.png)

## Mi aporte

Trabajé sobre todo en el backend de inscripción, en las ediciones de enero de 2025 y enero de 2026:

- **Registro**: validación del correo institucional y detección de quien ya estaba inscrito, para que retome donde quedó.
- **Base de datos**: conexión a PostgreSQL y guardado de datos personales y académicos.
- **Formularios de grupo**: endpoints de AIESEC, GPG, NEXOS, OE, Partners, SERES, SPIE, Tutores y TVU.
- **Cupos de charlas (SERES)**: reserva dentro de una transacción con bloqueo de fila, para no asignar más cupos de los que hay cuando varias personas se inscriben a la vez.
- **Estadísticas**: ajustes a las consultas y gráficos por carrera, semestre, día y grupo.

El diseño, los formularios visuales, el cifrado y el resto del sistema son trabajo de mis compañeros y compañeras. El detalle está en el [historial del repositorio original](https://github.com/gruponovaeafit/VTG-WebForm/commits/main/?author=JulianAgudelo12).

## Tecnologías del proyecto

Next.js 15, React 19, TypeScript, Tailwind CSS, PostgreSQL (Supabase), JWT en cookies HttpOnly, cifrado RSA + AES, reCAPTCHA y Recharts.

## Qué cambia en esta demo

La interfaz es la del proyecto, compilada como sitio estático. Se reemplazó lo que depende de un servidor:

- `servidor-demo.js` responde a las llamadas `/api/*` dentro del navegador, con datos ficticios. Lo que escribes se queda en tu pestaña.
- reCAPTCHA y el cifrado están simulados o desactivados, porque no hay servidor al otro lado.
- No se incluyen los listados de personas inscritas ni las páginas internas de NOVA.

Este repositorio contiene el resultado compilado. El código fuente está en el [repositorio de Grupo NOVA](https://github.com/gruponovaeafit/VTG-WebForm). Los logos pertenecen a cada grupo estudiantil.
