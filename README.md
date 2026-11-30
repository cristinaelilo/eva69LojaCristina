# eva69LojaCristina - Sistema de reservas de alojamiento

Aplicación para registrar y consultar reservas de alojamiento.

- Frontend: Vue
- Backend: Node.js con Express
- Base de datos: SQLite
- Arquitectura: controladores, servicios y repositorio

## Cómo ejecutar

Backend:

```bash
cd backend
npm install
npm run db:init
npm start
```

Frontend (en otra terminal):

```bash
cd frontend
npm install
npm run dev
```

Abrir http://localhost:5173 en el navegador.

## Reglas de negocio (capa de servicios)

- Base = noches × tarifa por noche.
- Más de 7 noches: descuento del 10 % de la base.
- Alojamiento que empieza con vocal: se restan USD 20
- Total mínimo USD 0, redondeado a dos decimaless
- Código de confirmación = 3 primeros caracteres del código + longitud del huésped (sin espacios al inicio y al final) + último dígito de las noches
- El código debe tener un guion en la cuarta posición y no puede repetirse.
- Si una validación falla, no se guarda nada.

## Resultados de pruebas

- RES-123, Ana Perez, Aurora, 8 noches, tarifa 100: total 700.00 y confirmación RES98.
- HOT-001, Luis Torres, Casa Sol, 2 noches, tarifa 50: total 100.00 y confirmación HOT112.
- Código repetido (RES-123): error "Ya existe una reserva con ese código".
- Código sin guion (ABC123): error "El código debe tener un guion en la cuarta posición".
- Reserva con total mayor a USD 500: se muestra con borde naranja y advertencia.
- Al registrar, la reserva aparece en la lista sin recargar la página.