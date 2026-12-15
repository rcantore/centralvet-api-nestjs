# CentralVet API - NestJS

API REST para la gestión de clínicas veterinarias, construida con **NestJS 12** y **TypeScript**.

Es la versión TypeScript de la app demo CentralVet, que ya tiene implementaciones en
[Spring Boot](../centralvet-api-sboot), [Go](../centralvet-api-go) y [Rust](../centralvet-api-rback).
Todas exponen el mismo contrato (endpoints, JSON en `snake_case`, formato de errores, puerto 8000),
así que un mismo frontend funciona con cualquiera.

> **Este repo está incompleto a propósito.** Es material de estudio: una parte está resuelta
> y documentada como referencia, y el resto queda planteado como ejercicios con tests
> pendientes. Hacé un fork y seguí [EJERCICIOS.md](./EJERCICIOS.md).

## Estado

| Módulo | Estado | Para qué sirve |
|---|---|---|
| Clínicas | ✅ Completo y comentado | **Referencia.** Leelo primero. |
| Clientes | ✅ Completo | Mismo patrón con relaciones y filtros. |
| Mascotas | 🟡 Parcial | Listar, obtener y crear funcionan. Actualizar, borrar e historia: ejercicios 1, 2 y 4. |
| Historias clínicas | 🔴 Esqueleto | Modelo, DTOs y repositorios listos. Servicio y rutas: ejercicios 3 y 5. |

Lo que todavía no está implementado responde **`501 Not Implemented`**, con un mensaje que
dice qué ejercicio resolver.

## Inicio rápido

Requisitos: Node.js 24+ (hay un `mise.toml` si usás [mise](https://mise.jdx.dev)).

```bash
npm install
npm run start:dev      # modo watch, puerto 8000, con datos de ejemplo
```

- API: `http://localhost:8000/api`
- Swagger UI: `http://localhost:8000/swagger`
- OpenAPI JSON: `http://localhost:8000/api-docs`

Variables de entorno (ver `.env.example`): `PORT`, `CORS_ORIGINS`, `SEED=false` para arrancar vacío.

## Scripts

```bash
npm test               # tests unitarios (*.spec.ts, junto al código)
npm run test:e2e       # tests end-to-end (test/*.e2e-spec.ts)
npm run test:watch     # unitarios en modo watch: ideal mientras resolvés ejercicios
npm run lint           # oxlint
npm run format         # prettier
npm run build && npm run start:prod
```

Al correr los tests vas a ver algo como `16 passed | 21 todo`. Los `todo` son la especificación
de lo que falta: tu objetivo es convertirlos en tests reales que pasen.

## Arquitectura

Arquitectura en capas, igual que las otras implementaciones:

![Recorrido de una request: pipes, controller, service y repositorio; los errores terminan en el filtro global](docs/diagramas/capas.png)

```
Controller   ->  HTTP: rutas, parámetros, códigos de estado. Sin lógica de negocio.
Service      ->  Reglas de negocio. Lanza errores de dominio, no excepciones HTTP.
Repository   ->  Persistencia, detrás de una clase abstracta (hoy: en memoria).
Entity       ->  Modelo de dominio (camelCase), sin decoradores.
DTO + Mapper ->  Contrato de la API (snake_case) y su conversión desde/hacia el dominio.
```

```
src/
├── main.ts                    # Punto de entrada
├── setup-app.ts               # Config global (prefijo, pipes, filtros, CORS, Swagger)
├── app.module.ts              # Módulo raíz
├── common/
│   ├── errors/                # Errores de dominio (404, 400, 501)
│   ├── filters/               # Filtro global: error -> JSON común
│   ├── dto/                   # ErrorResponseDto
│   ├── persistence/           # Repositorio genérico en memoria + PersistenceModule
│   └── validation.pipe.ts     # ValidationPipe con mensajes "campo: error"
├── clinicas/                  # ✅ módulo de referencia
│   ├── clinica.entity.ts
│   ├── clinica.repository.ts           # contrato (clase abstracta)
│   ├── in-memory-clinica.repository.ts # implementación
│   ├── clinica.mapper.ts
│   ├── dto/
│   ├── clinicas.service.ts (+ .spec.ts)
│   ├── clinicas.controller.ts
│   └── clinicas.module.ts
├── clientes/                  # ✅
├── mascotas/                  # 🟡
├── historias-clinicas/        # 🔴
├── health/                    # GET /api/health
└── seed/                      # Datos de ejemplo al arrancar
test/                          # Tests e2e (supertest)
```

### Modelo de datos

![Modelo de datos: Clinica, Cliente, Mascota, HistoriaClinica y EntradaHistoriaClinica con sus relaciones](docs/diagramas/modelo-datos.png)

### Datos de ejemplo

Al arrancar (salvo con `SEED=false`) se cargan los mismos datos que en la versión Spring Boot,
con **ids fijos** para que sea fácil probar:

| Recurso | ids |
|---|---|
| Clínicas | `00000000-0000-4000-8000-000000000101`, `...102` |
| Clientes | `...201`, `...202`, `...203` |
| Mascotas | `...301` (Luna), `...302`, `...303`, `...304` |
| Historias | `...401` (de Luna), `...402` |
| Entradas | `...501`, `...502`, `...503` |

## Endpoints

| Método | Ruta | Estado |
|---|---|---|
| `GET` | `/api/health` | ✅ |
| `GET` | `/api/clinicas` | ✅ |
| `GET` | `/api/clinicas/:id` | ✅ |
| `POST` | `/api/clinicas` | ✅ |
| `PUT` | `/api/clinicas/:id` | ✅ |
| `GET` | `/api/clinicas/:id/clientes` | ✅ |
| `DELETE` | `/api/clinicas/:id` | 🧩 Ejercicio 6 (desafío) |
| `GET` | `/api/clientes` (`?id_clinica=`) | ✅ |
| `GET` | `/api/clientes/:id` | ✅ |
| `POST` | `/api/clientes` | ✅ |
| `PUT` | `/api/clientes/:id` | ✅ |
| `GET` | `/api/mascotas` (`?id_cliente=`) | ✅ |
| `GET` | `/api/mascotas/:id` | ✅ |
| `POST` | `/api/mascotas` | ✅ |
| `PUT` | `/api/mascotas/:id` | 🧩 Ejercicio 1 |
| `DELETE` | `/api/mascotas/:id` | 🧩 Ejercicio 2 |
| `GET` | `/api/mascotas/:id/historia-clinica` | 🧩 Ejercicio 4 |
| `GET` | `/api/historias-clinicas` | 🧩 Ejercicio 3 |
| `GET` | `/api/historias-clinicas/:id` | 🧩 Ejercicio 3 |
| `POST` | `/api/historias-clinicas` | 🧩 Ejercicio 3 |
| `GET` | `/api/historias-clinicas/:id/entradas` | 🧩 Ejercicio 5 |
| `POST` | `/api/historias-clinicas/:id/entradas` | 🧩 Ejercicio 5 |
| `PUT` | `/api/historias-clinicas/:id/entradas/:idEntrada` | 🧩 Ejercicio 5 |
| `DELETE` | `/api/historias-clinicas/:id/entradas/:idEntrada` | 🧩 Ejercicio 5 |

### Errores

Todas las respuestas de error tienen el mismo formato:

```json
{
  "status": 400,
  "message": "Error de validación",
  "errors": ["nombre: El nombre es obligatorio", "correo: El correo debe ser válido"],
  "timestamp": "2026-01-01T12:00:00.000Z"
}
```

### Ejemplos

```bash
curl http://localhost:8000/api/health

curl -X POST http://localhost:8000/api/clinicas \
  -H "Content-Type: application/json" \
  -d '{"nombre":"Clinica Central","direccion":"Av. Principal 123","telefono":"555-0123","correo":"info@clinicacentral.com"}'

curl "http://localhost:8000/api/mascotas?id_cliente=00000000-0000-4000-8000-000000000201"
```

## Sección didáctica: NestJS para quien viene de otro lado

Algunos conceptos clave, con el archivo donde verlos funcionando. Si venís de Spring, NestJS
te va a resultar familiar: está muy inspirado en él.

| Concepto | NestJS | En Spring sería | Dónde verlo |
|---|---|---|---|
| Módulos | `@Module({ imports, controllers, providers, exports })` | `@Configuration` / paquetes | `clinicas/clinicas.module.ts` |
| Inyección de dependencias | `@Injectable()` + parámetros del constructor | `@Service` + constructor | `clinicas/clinicas.service.ts` |
| Contratos inyectables | clase abstracta como token + `{ provide, useClass }` | interfaz + `@Primary` / perfiles | `common/persistence/persistence.module.ts` |
| Controllers | `@Controller`, `@Get`, `@Param`, `@Body` | `@RestController`, `@GetMapping` | `clinicas/clinicas.controller.ts` |
| Validación | `class-validator` + `ValidationPipe` | Bean Validation + `@Valid` | `clinicas/dto/create-clinica.dto.ts` |
| Pipes | `ParseUUIDPipe` transforma/valida parámetros | `Converter` | `clinicas/clinicas.controller.ts` |
| Manejo de errores | `ExceptionFilter` con `@Catch()` | `@RestControllerAdvice` | `common/filters/domain-exception.filter.ts` |
| Ciclo de vida | `OnApplicationBootstrap` | `CommandLineRunner` | `seed/seed.service.ts` |
| Documentación | `@nestjs/swagger` | springdoc-openapi | `setup-app.ts` |
| Tests unitarios | `Test.createTestingModule` + `vi.fn()` | `@ExtendWith(MockitoExtension)` | `clinicas/clinicas.service.spec.ts` |
| Tests e2e | `supertest` contra la app real | `@SpringBootTest` + MockMvc | `test/clinicas.e2e-spec.ts` |

### Decisiones de diseño que vale la pena discutir

1. **¿Por qué clases abstractas para los repositorios y no `interface`?** Las interfaces de
   TypeScript no existen en runtime, así que Nest no puede usarlas como token de inyección. Una
   clase abstracta sí existe y además sirve como tipo. Ver `clinicas/clinica.repository.ts`.

   ![ClinicasService depende de ClinicaRepository; PersistenceModule decide la implementación con useClass](docs/diagramas/repositorio-di.png)

2. **¿Por qué los servicios no lanzan `NotFoundException`?** Para que la lógica de negocio no
   dependa de HTTP. Los servicios lanzan errores de dominio (`RecursoNoEncontradoError`) y el
   filtro global decide el código de estado. Ver `common/errors/domain.errors.ts`.

3. **¿Por qué los repositorios en memoria son `async`?** Para que la firma ya sea la de un
   repositorio real. Cuando cambies a una base de datos (Ejercicio 7), los servicios no se tocan.

4. **¿Por qué entidad en camelCase y DTO en snake_case?** El dominio sigue las convenciones de
   TypeScript, y la API respeta el contrato común de CentralVet. El mapper traduce entre los dos.

5. **¿Por qué `setupApp()` en un archivo aparte?** Para que los tests e2e levanten la app con
   exactamente la misma configuración que producción. Si no, es fácil tener tests que pasan sin
   validación.

### ESM

El proyecto es **ESM** (como todo NestJS 12): los imports relativos terminan en `.js` aunque
el archivo sea `.ts`, no existe `__dirname` (se usa `import.meta.dirname`) y los tests corren
con **Vitest** (`vi.fn()` en lugar de `jest.fn()`).

## Tecnologías

- Node.js 24 / TypeScript 6
- NestJS 12 (`@nestjs/core`, `@nestjs/platform-express`, `@nestjs/swagger`)
- class-validator / class-transformer
- Vitest + supertest
- oxlint + prettier

## Pendiente (además de los ejercicios)

- [ ] Persistencia en base de datos (PostgreSQL)
- [ ] Contenedorización con Docker
- [ ] Autenticación

## Licencia

[MIT](./LICENSE). Hacé fork, estudialo, rompelo y mejoralo.
