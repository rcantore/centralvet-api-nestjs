# Ejercicios

Guía para completar CentralVet API en NestJS. Los ejercicios van de menor a mayor dificultad,
y cada uno se apoya en el anterior.

## Antes de empezar

1. Hacé un fork del repo y creá una rama por ejercicio (`git switch -c ejercicio-1`).
2. Leé el módulo de referencia completo, en este orden:
   `clinicas.module.ts` → `clinicas.controller.ts` → `clinicas.service.ts` →
   `clinica.repository.ts` → `clinicas.service.spec.ts` → `test/clinicas.e2e-spec.ts`.
3. Dejá corriendo los tests en modo watch mientras trabajás:

   ```bash
   npm run test:watch
   ```

4. Buscá los puntos de entrada de cada ejercicio con:

   ```bash
   grep -rn "Ejercicio" src test
   ```

**Cómo saber si terminaste un ejercicio:**
- Los `it.todo` del ejercicio pasaron a ser `it` reales y pasan.
- `npm test`, `npm run test:e2e` y `npm run lint` están en verde.
- El endpoint ya no responde `501` (probalo en Swagger: `http://localhost:8000/swagger`).

---

## Nivel 1: calentamiento

### Ejercicio 1: actualizar una mascota (`PUT /api/mascotas/:id`)

**Archivos:** `src/mascotas/mascotas.service.ts` (método `update`) y `mascotas.service.spec.ts`.

La ruta ya existe en el controller; falta la lógica. Reglas:
- Si la mascota no existe → `RecursoNoEncontradoError('Mascota', id)` (404).
- Si el cliente del body no existe → `RecursoNoEncontradoError('Cliente', id_cliente)` (404).
- Se conserva el `id` original.

**Pista:** `ClientesService.update` resuelve exactamente el mismo problema. Fijate qué
helpers privados ya tiene `MascotasService` y cuáles podés reutilizar.

**Qué aprendés:** el flujo completo controller → service → repository, y el uso de los
mappers.

### Ejercicio 2: eliminar una mascota (`DELETE /api/mascotas/:id`)

**Archivos:** `src/mascotas/mascotas.service.ts` (método `delete`).

- Si no existe → 404. Si existe, se elimina y la respuesta es `204 No Content`.
- Escribí también los tests e2e en `test/mascotas.e2e-spec.ts`.

**Para pensar:** ¿de dónde sale el 204? Mirá `@HttpCode` en el controller. ¿Qué devolvería
Nest si no estuviera ese decorador?

---

## Nivel 2: un módulo completo

### Ejercicio 3: servicio de historias clínicas

**Archivos:** `src/historias-clinicas/historias-clinicas.service.ts` y su `.spec.ts`.

Implementá `findAll`, `findById`, `findByMascotaId` y `create`. Las reglas de negocio están
documentadas sobre cada método. La más interesante:

> Una mascota tiene **una sola** historia clínica. Crear una segunda →
> `ReglaDeNegocioError` → `400`.

Ya tenés listos los repositorios (inyectados en el constructor), los DTOs y los mappers.
Empezá por el `.spec.ts`: armá el `Test.createTestingModule` con los cuatro repositorios en
memoria (mirá `clientes.service.spec.ts`) y escribí los tests antes que el código.

**Qué aprendés:** servicios con varias dependencias, reglas de negocio y TDD.

### Ejercicio 4: historia clínica de una mascota (`GET /api/mascotas/:id/historia-clinica`)

**Archivos:** `src/mascotas/mascotas.service.ts`, `mascotas.module.ts` y
`historias-clinicas.module.ts`.

La lógica ya la escribiste en el Ejercicio 3 (`findByMascotaId`). El desafío acá **no es la
lógica sino la arquitectura de módulos**: ¿cómo hace `MascotasModule` para usar un servicio
de `HistoriasClinicasModule`?

**Pistas:**
- Mirá cómo `ClinicasModule` usa `ClientesService` (`imports` + `exports`).
- ¿Conviene que la ruta llame a `MascotasService` o directamente a `HistoriasClinicasService`?
  Pensalo y justificá tu decisión en el PR.
- Si te aparece un error de dependencia circular, leé
  [Circular dependency](https://docs.nestjs.com/fundamentals/circular-dependency) **antes** de
  usar `forwardRef`. Casi siempre hay una forma mejor de ordenar las dependencias.

### Ejercicio 5: entradas de la historia clínica

**Archivos:** `historias-clinicas.service.ts` (métodos `*Entrada*`) y
`historias-clinicas.controller.ts`.

Esta vez también tenés que **escribir las rutas** en el controller (están listadas en un
comentario al final del archivo):

| Método | Ruta | Respuesta |
|---|---|---|
| `GET` | `/api/historias-clinicas/:id/entradas` | 200, ordenadas por fecha descendente |
| `POST` | `/api/historias-clinicas/:id/entradas` | 201, la fecha la pone el servidor |
| `PUT` | `/api/historias-clinicas/:id/entradas/:idEntrada` | 200, conserva id y fecha |
| `DELETE` | `/api/historias-clinicas/:id/entradas/:idEntrada` | 204 |

No te olvides de los decoradores de Swagger (`@ApiOkResponse`, etc.) y de crear
`test/historias-clinicas.e2e-spec.ts`.

**Bonus:** ¿qué pasa si alguien hace `PUT` de una entrada que existe pero pertenece a **otra**
historia? Hoy la implementación de Spring Boot no lo valida. Decidí qué debería pasar y
escribí el test.

---

## Nivel 3: desafíos

Estos no tienen tests preparados: escribirlos es parte del ejercicio.

### Ejercicio 6: eliminar una clínica (`DELETE /api/clinicas/:id`)

La versión en Go lo tiene. ¿Se puede borrar una clínica con clientes? Decidí una regla.
Si querés devolver `409 Conflict`, vas a tener que crear un nuevo error de dominio y
enseñarle al filtro global a traducirlo.

### Ejercicio 7: persistencia real (PostgreSQL)

Reemplazá los repositorios en memoria por unos que usen una base de datos. Podés elegir
[`@nestjs/typeorm`](https://docs.nestjs.com/data/typeorm) o
[`@nestjs/drizzle`](https://docs.nestjs.com/data/drizzle).

La regla de oro: **los servicios no se tocan**. Escribís nuevas clases que extienden los
repositorios abstractos y cambiás sólo `common/persistence/persistence.module.ts`. Si te ves
obligado a cambiar un servicio, preguntate por qué.

Extra: que en tests e2e se siga usando la versión en memoria.

### Ejercicio 8: integridad referencial

¿Qué pasa hoy si borrás una mascota que tiene historia clínica? ¿Y sus entradas? Decidí una
política (impedirlo, borrar en cascada, borrado lógico...) y aplicala de forma consistente.

### Ejercicio 9: configuración con `@nestjs/config`

Hoy `PORT`, `CORS_ORIGINS` y `SEED` se leen de `process.env` a mano. Pasalos a
[`@nestjs/config`](https://docs.nestjs.com/techniques/configuration), que lea un `.env`
(ver `.env.example`) y que valide las variables al arrancar.

### Ejercicio 10: consistencia entre mascota y cliente

Al crear una historia clínica se recibe `id_mascota` e `id_cliente`. ¿Qué pasa si la mascota
no es de ese cliente? Agregá la validación. Bonus: ¿hace falta recibir `id_cliente`?

### Ejercicio 11: Docker

Un `Dockerfile` multi-stage (build + runtime liviano) y un `docker-compose.yml` que levante
la API junto con PostgreSQL (del Ejercicio 7).

---

## Para comparar

Si te trabás, las otras implementaciones de CentralVet resuelven los mismos problemas en otros
lenguajes. Comparar cómo cada framework resuelve lo mismo es parte del aprendizaje:

- Spring Boot: `centralvet-api-sboot`, la más completa.
- Go: `centralvet-api-go`.
- Rust: `centralvet-api-rback`.
