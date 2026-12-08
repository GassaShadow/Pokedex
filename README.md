# PokeApiTest (Angular Pokédex)

This project is a Pokédex developed with Angular, created to demonstrate framework concepts such as componentization, services, routing, and consuming public APIs.

The application allows users to view Pokémon information, navigate between them, perform searches, view details on a separate page, and manage a favorites list that persists in `localStorage`.

---

## Core Technologies

* **Angular:** v15.2.6
* **TypeScript**
* **RxJS:** For handling asynchronous data.
* **SCSS:** For styling.

---

## How to Run the Project

This project is **100% front-end** and does not require a back-end to run.

### Prerequisites

Before you begin, you will need the following tools installed on your machine:

* [Node.js](https://nodejs.org/en/)
* [Angular CLI](https://angular.io/cli) (`npm install -g @angular/cli`)

### Step-by-Step

1. **Clone the repository:**
```bash
git clone <YOUR_REPOSITORY_URL>

```


2. **Navigate to the project folder:**
```bash
cd PokeApiTest

```


3. **Install the dependencies:**
```bash
npm install

```


4. **Run the development server:**
```bash
ng serve

```


5. **Open in your browser:**
Open your browser and navigate to `http://localhost:4200/`. The application will automatically reload if you change any of the source files.

---

## Public API Used

The project consumes data from **PokeAPI**.

* **URL:** [https://pokeapi.co/](https://pokeapi.co/)
* **Description:** A free RESTful API that provides detailed data about the Pokémon universe.

---

## Key Implementation Decisions

* **Service-Based Architecture:** Business logic was abstracted into injectable services to promote separation of concerns.
* **`PokemonService`**: Centralizes communication with the PokeAPI via `HttpClient`.
* **`FavoritesService`**: Manages the favorites list, interacting with the browser's `localStorage`.
* **`PokedexStateService`**: Acts as a session "memory" to maintain the state of the last viewed Pokémon across pages.


* **Componentization and Routing:** The application is divided into three main components that act as pages, with navigation managed by `AppRoutingModule`.
* **`PokedexComponent`**: Main interaction screen.
* **`PokemonDetailComponent`**: Details page accessed via a parameterized route (`/pokemon/:id`).
* **`FavoritesComponent`**: Screen that lists favorited Pokémon.


* **Asynchronous Data with RxJS:** API responses are handled as **Observables**. On the favorites page, the **`forkJoin`** operator is used to optimize loading by executing multiple requests in parallel.

---

## Limitations

* **Lack of Tests:** The project does not have a unit testing (`Karma`) or end-to-end test suite.
* **Favorites Performance:** A very large list of favorites may lead to longer loading times on the favorites page due to the number of individual requests.
* **Pagination:** To achieve a visual design that simulates a Pokédex, pagination is handled by navigating between Pokémon one at a time.

---

## Angular CLI Commands

* **Generate Components/Services:**
```bash
ng generate component component-name
ng generate service service-name

```


* **Production Build:**
```bash
ng build

```


The build artifacts will be stored in the `dist/` directory.
* **Run Unit Tests:**
```bash
ng test

```


Executes the unit tests via [Karma](https://karma-runner.github.io).

---

## Author

* **Gabriel Sales Dorea**
* GitHub: [GassaShadow](https://github.com/GassaShadow)
* LinkedIn: [GabrielSales](https://www.linkedin.com/in/gabriel-sales-dorea-b57725212)



---

## Further Help

To get more help on the Angular CLI, use `ng help` or check out the official [Angular CLI Overview and Command Reference](https://angular.io/cli) page.
