# PokeApiTest (Pokédex Angular)

Este projeto é uma Pokédex desenvolvida com Angular, criada para demonstrar conceitos do framework como componentização, serviços, roteamento e consumo de APIs públicas.

A aplicação permite aos usuários visualizar informações de Pokémon, navegar entre eles, realizar buscas, ver detalhes em uma página separada e gerenciar uma lista de favoritos que persiste no `localStorage`.

-----

## Tecnologias Principais

  * **Angular:** v15.2.6
  * **TypeScript**
  * **RxJS:** Para manipulação de dados assíncronos.
  * **SCSS:** Para estilização.

-----

## Como Executar o Projeto

Este projeto é **100% front-end** e não necessita de um back-end para ser executado.

### Pré-requisitos

Antes de começar, você precisará ter as seguintes ferramentas instaladas em sua máquina:

  * [Node.js](https://nodejs.org/en/)
  * [Angular CLI](https://angular.io/cli) (`npm install -g @angular/cli`)

### Passo a Passo

1.  **Clone o repositório:**

    ```bash
    git clone <URL_DO_SEU_REPOSITORIO>
    ```

2.  **Navegue até a pasta do projeto:**

    ```bash
    cd PokeApiTest
    ```

3.  **Instale as dependências:**

    ```bash
    npm install
    ```

4.  **Execute o servidor de desenvolvimento:**

    ```bash
    ng serve
    ```

5.  **Acesse no navegador:**
    Abra seu navegador e acesse `http://localhost:4200/`. A aplicação será recarregada automaticamente se você alterar algum dos arquivos de origem.

-----

## API Pública Utilizada

O projeto consome dados da **PokeAPI**.

  * **URL:** [https://pokeapi.co/](https://pokeapi.co/)
  * **Descrição:** É uma API RESTful gratuita que fornece dados detalhados sobre o universo Pokémon.

-----

## Principais Decisões de Implementação

  * **Arquitetura Baseada em Serviços:** A lógica de negócio foi abstraída em serviços injetáveis para promover a separação de responsabilidades.

      * **`PokemonService`**: Centraliza a comunicação com a PokeAPI via `HttpClient`.
      * **`FavoritesService`**: Gerencia a lista de favoritos, interagindo com o `localStorage` do navegador.
      * **`PokedexStateService`**: Atua como uma "memória" de sessão para manter o estado do último Pokémon visualizado entre as páginas.

  * **Componentização e Roteamento:** A aplicação é dividida em três componentes principais que funcionam como páginas, com navegação gerenciada pelo `AppRoutingModule`.

      * **`PokedexComponent`**: Tela principal de interação.
      * **`PokemonDetailComponent`**: Página de detalhes acessada via rota parametrizada (`/pokemon/:id`).
      * **`FavoritesComponent`**: Tela que lista os Pokémon favoritados.

  * **Dados Assíncronos com RxJS:** As respostas da API são tratadas como **Observables**. Na página de favoritos, o operador **`forkJoin`** é utilizado para otimizar o carregamento, executando múltiplas requisições em paralelo.

-----

## Limitações

  * **Ausência de Testes:** O projeto не possui uma suíte de testes unitários (`Karma`) ou end-to-end.
  * **Performance dos Favoritos:** Uma lista muito extensa de favoritos pode levar a um tempo de carregamento elevado na página de favoritos, devido ao número de requisições individuais.
  * **Paginação:** Como quis trazer um visual que simula uma pokedex, a paginação é feita navegando entre pokemons um por vez.

-----

## Comandos do Angular CLI

  * **Gerar Componentes/Serviços:**

    ```bash
    ng generate component nome-do-componente
    ng generate service nome-do-servico
    ```

  * **Build de Produção:**

    ```bash
    ng build
    ```

    Os arquivos da build serão armazenados no diretório `dist/`.

  * **Executar Testes Unitários:**

    ```bash
    ng test
    ```

    Executa os testes unitários via [Karma](https://karma-runner.github.io).

-----

## Autor

  * **Gabriel Sales Dorea**
      * GitHub: [DarkShadow8758](https://github.com/DarkShadow8758)
      * LinkedIn: [GabrielSales](https://www.linkedin.com/in/gabriel-sales-dorea-b57725212)

-----

## Para Mais Ajuda

Para obter mais ajuda sobre o Angular CLI, use `ng help` ou consulte a página oficial [Angular CLI Overview and Command Reference](https://angular.io/cli).
