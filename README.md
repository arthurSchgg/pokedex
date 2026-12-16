# Pokédex

Web application to create, view, update, and delete Pokémon. The back-end is a **Spring Boot** REST API and the front-end is built with **plain HTML, CSS, and JavaScript** in a separate folder (`front-end/`) that consumes the API.

## Features

- List all registered Pokémon
- Register a new Pokémon
- Find a Pokémon by ID
- Update a Pokémon's details
- Delete a Pokémon
- Interactive API documentation with Swagger

## Technologies

| Layer | Technology |
|---|---|
| Language | Java 21 |
| Framework | Spring Boot 4.1.1 (Spring Web, Spring Data JPA, Validation) |
| Database | H2 (file-based) |
| Documentation | springdoc-openapi (Swagger UI) |
| Front-end | HTML, CSS, and JavaScript |
| Build | Maven (Maven Wrapper included) |
| Container | Docker |

## Project Structure

```
pokedex/
├── Dockerfile
├── pom.xml
├── front-end/              # Front-end (index.html, script.js, style.css)
└── src/main/
    ├── java/com/br/pokedex/
    │   ├── controller/     # REST endpoints
    │   ├── service/        # Business logic
    │   ├── repository/     # Database access (Spring Data JPA)
    │   ├── mapper/         # Entity-to-DTO conversion
    │   ├── dto/            # API input and output objects
    │   └── model/          # Pokemon entity
    └── resources/
        ├── application.properties
        └── data.sql        # Sample Pokémon
```

## Running Locally

**Prerequisites:** Java 21 installed. Maven does not need to be installed separately, as the project includes the Maven Wrapper.

### 1. Back-end (API)

```bash
# Clone the repository
git clone https://github.com/arthurSchgg/pokedex.git
cd pokedex

# Run the application
./mvnw spring-boot:run        # Linux / macOS
mvnw.cmd spring-boot:run      # Windows
```

| What | URL |
|---|---|
| Swagger UI | http://localhost:8181/swagger-ui.html |
| API | http://localhost:8181/v1/pokedex/listar |

### 2. Front-end

With the API running, open `front-end/index.html` in your browser. If you prefer, use the **Live Server** extension in VS Code.

> The front-end calls the API at `http://localhost:8181`, so the back-end must be running on port `8181`.

### Running with Docker (optional)

```bash
docker build -t pokedex .
docker run -p 8181:8181 pokedex
```

### Environment Variables

| Variable | Default | Description |
|---|---|---|
| `PORT` | `8181` | Server port |
| `H2_CONSOLE` | `false` | Set to `true` to enable the H2 console at `/h2-console` |
| `SQL_INIT` | `never` | Set to `always` to load sample Pokémon from `data.sql` on startup |

## API Endpoints

Base: `/v1/pokedex`

| Method | Route | Description | Response |
|---|---|---|---|
| `GET` | `/listar` | Lists all Pokémon | `200` |
| `POST` | `/cadastrar` | Registers a Pokémon | `201` |
| `GET` | `/{id}` | Finds a Pokémon by ID | `200` |
| `PUT` | `/{id}` | Updates a Pokémon | `200` |
| `DELETE` | `/{id}` | Deletes a Pokémon | `204` |

### Request Body Example (POST and PUT)

```json
{
  "nome": "Pikachu",
  "tipo1": "Elétrico",
  "tipo2": null,
  "hp": 35,
  "ataque": 55,
  "defesa": 40,
  "velocidade": 90,
  "imagemUrl": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/25.png"
}
```

| Field | Type | Note |
|---|---|---|
| `nome` | string | Pokémon name |
| `tipo1` | string | Primary type |
| `tipo2` | string | Secondary type (optional) |
| `hp`, `ataque`, `defesa`, `velocidade` | number | Pokémon stats |
| `imagemUrl` | string | Image URL (see section below) |

---

## 🖼️ How to Get a Pokémon Image URL

When registering a Pokémon, the **Image URL** field accepts any direct link to an image. A great source is the sprites from **[PokeAPI/sprites](https://github.com/PokeAPI/sprites)**, a public repository with images of all Pokémon.

### Step by step

1. Find the **National Pokédex number** of the Pokémon (Bulbasaur is 1, Charizard is 6, Pikachu is 25, and so on).
2. Build the URL using that number in place of `{number}`:

```
https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/{number}.png
```

3. Paste the link into the **Image URL** field in the form.

To verify the link works, open it in your browser: the Pokémon image should appear on screen by itself.

### Examples

| Pokémon | No. | URL |
|---|---|---|
| Bulbasaur | 1 | `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/1.png` |
| Charizard | 6 | `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/6.png` |
| Blastoise | 9 | `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/9.png` |
| Pikachu | 25 | `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/25.png` |
| Gengar | 94 | `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/94.png` |

### Other image styles

By browsing the [repository](https://github.com/PokeAPI/sprites) under `sprites/pokemon/`, you can find other styles besides official artwork. For example, the pixel-art sprite is at:

```
https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/{number}.png
```

You can also open any image on GitHub, right-click it, and choose **Copy image address**.

## Database

The project uses **file-based H2** (`./data/pokedex`), automatically created on first run. Locally, data persists across restarts.

On deployment platforms with ephemeral filesystems (such as Render's free tier), data may be lost on each new deploy or restart. To store data permanently, you would need to replace H2 with an external database (e.g., PostgreSQL) and update the `spring.datasource.*` properties.

## Credits

- Images: [PokeAPI/sprites](https://github.com/PokeAPI/sprites)
- Developed by [@arthurSchgg](https://github.com/arthurSchgg)
