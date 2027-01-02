import { useEffect, useState } from "react";
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Compass,
  Search,
  SearchX,
  SlidersHorizontal,
  X,
} from "lucide-react";
import {
  Link,
  useLocation,
  useNavigate,
  useSearchParams,
} from "react-router";

import { StoryCard } from "../components/StoryCard";
import { useStories } from "../hooks/useStories";
import { useCategories } from "../hooks/useCategories";

import type {
  StoryFilters,
  StorySort,
} from "../types/story.types";

const statuses = ["Todos", "Em andamento", "Concluída"];

const STORIES_PER_PAGE = 12;

export function Explore() {
  const [searchParams] = useSearchParams();

  const location = useLocation();
  const navigate = useNavigate();

  // Recuperar filtros da URL
  const search = searchParams.get("q") ?? "";
  const genreParam = searchParams.get("genre") ?? "Todos";
  const statusParam = searchParams.get("status") ?? "Todos";
  const sortParam = searchParams.get("sort") ?? "recent";
  const pageParam = Number(searchParams.get("page") ?? "1");

  // Validar página
  const page =
    Number.isInteger(pageParam) &&
    pageParam > 0 &&
    pageParam <= 2147483647
      ? pageParam
      : 1;

  // Debounce da pesquisa
  const [debouncedSearch, setDebouncedSearch] =
    useState(search);

  useEffect(() => {
    const timeout = window.setTimeout(() => {
      setDebouncedSearch(search);
    }, 400);

    return () => window.clearTimeout(timeout);
  }, [search]);

  // Consultar categorias
  const categoriesQuery = useCategories();

  const categories = categoriesQuery.data?.data ?? [];

  const genres = [
    "Todos",
    ...categories
      .map((category) => category.name)
      .sort((a, b) => a.localeCompare(b, "pt-BR")),
  ];

  // Validar filtros recebidos pela URL
  const genre = genres.includes(genreParam)
    ? genreParam
    : "Todos";

  const status = statuses.includes(statusParam)
    ? statusParam
    : "Todos";

  const sort: StorySort =
    sortParam === "title" ||
    sortParam === "title-desc" ||
    sortParam === "oldest"
      ? sortParam
      : sortParam === "title-asc"
        ? "title"
        : "recent";

  // Recuperar o slug da categoria selecionada
  const selectedCategory = categories.find(
    (category) => category.name === genre
  );

  // Montar parâmetros enviados ao backend
  const filters: StoryFilters = {
    sort,
    page,
    limit: STORIES_PER_PAGE,

    ...(debouncedSearch.trim()
      ? {
          search: debouncedSearch.trim().slice(0, 100),
        }
      : {}),

    ...(selectedCategory
      ? {
          category: selectedCategory.slug,
        }
      : {}),

    ...(status === "Em andamento"
      ? { status: "ongoing" as const }
      : status === "Concluída"
        ? { status: "completed" as const }
        : {}),
  };

  // Consultar histórias
  const storiesQuery = useStories(filters);

  const stories = storiesQuery.data?.data ?? [];
  const total = storiesQuery.data?.total ?? 0;
  const totalPages = storiesQuery.data?.totalPages ?? 0;

  const isSearching = search !== debouncedSearch;

  const isPending =
    storiesQuery.isPending ||
    categoriesQuery.isPending ||
    isSearching;

  const isError =
    storiesQuery.isError || categoriesQuery.isError;

  const hasActiveFilters =
    search !== "" ||
    genreParam !== "Todos" ||
    status !== "Todos" ||
    sort !== "recent";

  // Atualizar filtros sem perder os demais
  function updateFilter(
    key: string,
    value: string,
    defaultValue = ""
  ) {
    const params = new URLSearchParams(searchParams);

    if (value === defaultValue) {
      params.delete(key);
    } else {
      params.set(key, value);
    }

    // Reiniciar paginação ao alterar os filtros
    params.delete("page");

    const query = params.toString();

    navigate(
      {
        pathname: "/explorar",
        search: query ? `?${query}` : "",
        hash: location.hash,
      },
      {
        replace: key === "q",
      }
    );
  }

  // Alterar página do catálogo
  function changePage(newPage: number) {
    if (
      newPage < 1 ||
      newPage > totalPages ||
      newPage === page
    ) {
      return;
    }

    const params = new URLSearchParams(searchParams);

    if (newPage === 1) {
      params.delete("page");
    } else {
      params.set("page", String(newPage));
    }

    const query = params.toString();

    navigate({
      pathname: "/explorar",
      search: query ? `?${query}` : "",
      hash: location.hash,
    });

    document.getElementById("catalogo")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }

  // Definir páginas visíveis na paginação
  function getVisiblePages() {
    const maxVisiblePages = 5;

    const start = Math.max(
      1,
      Math.min(
        page - 2,
        totalPages - maxVisiblePages + 1
      )
    );

    const end = Math.min(
      totalPages,
      start + maxVisiblePages - 1
    );

    return Array.from(
      { length: Math.max(0, end - start + 1) },
      (_, index) => start + index
    );
  }

  // Navegação até as categorias
  useEffect(() => {
    if (location.hash === "#categorias") {
      const frame = requestAnimationFrame(() => {
        document.getElementById("categorias")?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      });

      return () => cancelAnimationFrame(frame);
    }

    window.scrollTo({
      top: 0,
      behavior: "instant",
    });
  }, [location.pathname, location.hash]);

  // Limpar todos os filtros
  function clearFilters() {
    navigate(
      {
        pathname: "/explorar",
        search: "",
        hash: location.hash,
      },
      { replace: true }
    );
  }

  // Tentar carregar os dados novamente
  function retryQueries() {
    void storiesQuery.refetch();
    void categoriesQuery.refetch();
  }

  return (
    <section className="mx-auto min-h-[80vh] max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Navegação */}
      <Link
        to="/"
        className="mb-8 inline-flex items-center gap-2 text-sm text-gray-400 transition hover:text-yellow-400"
      >
        <ArrowLeft size={18} />
        Voltar ao início
      </Link>

      {/* Cabeçalho */}
      <div className="flex items-center gap-4">
        <Compass
          size={32}
          className="text-yellow-400"
        />

        <h1 className="text-3xl font-black sm:text-4xl">
          Explorar histórias
        </h1>
      </div>

      <p className="mt-3 text-gray-400">
        Descubra novos mundos, personagens e histórias
        de autores independentes.
      </p>

      {/* Área de pesquisa e filtros */}
      <div className="mt-8 rounded-2xl border border-white/10 bg-[#191919] p-4 sm:p-6">
        {/* Pesquisa */}
        <div className="relative">
          <Search
            size={20}
            className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"
          />

          <input
            type="search"
            value={search}
            maxLength={100}
            onChange={(event) =>
              updateFilter("q", event.target.value)
            }
            placeholder="Buscar por título ou autor..."
            aria-label="Buscar histórias por título ou autor"
            className="w-full rounded-xl border border-white/10 bg-[#101010] py-3.5 pl-12 pr-12 text-sm text-white outline-none transition placeholder:text-gray-500 focus:border-yellow-400 [&::-webkit-search-cancel-button]:hidden"
          />

          {search && (
            <button
              type="button"
              onClick={() => updateFilter("q", "")}
              aria-label="Limpar pesquisa"
              className="absolute right-4 top-1/2 -translate-y-1/2 cursor-pointer text-gray-400 transition hover:text-white"
            >
              <X size={18} />
            </button>
          )}
        </div>

        {/* Cabeçalho dos filtros */}
        <div
          id="categorias"
          className="mt-6 flex scroll-mt-6 items-center justify-between gap-3"
        >
          <div className="flex items-center gap-2">
            <SlidersHorizontal
              size={18}
              className="text-yellow-400"
            />

            <h2 className="text-sm font-bold">
              Filtros
            </h2>
          </div>

          {hasActiveFilters && (
            <button
              type="button"
              onClick={clearFilters}
              className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-medium text-gray-400 transition hover:text-yellow-400"
            >
              <X size={15} />
              Limpar filtros
            </button>
          )}
        </div>

        {/* Gêneros */}
        <div className="mt-5">
          <p className="mb-3 text-xs font-medium text-gray-400">
            Gêneros
          </p>

          {categoriesQuery.isPending ? (
            <p role="status" className="text-sm text-gray-500">
              Carregando categorias...
            </p>
          ) : categoriesQuery.isError ? (
            <p className="text-sm text-gray-400">
              Não foi possível carregar as categorias.
            </p>
          ) : (
            <div className="flex flex-wrap gap-2">
              {genres.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() =>
                    updateFilter("genre", item, "Todos")
                  }
                  aria-pressed={genre === item}
                  className={`cursor-pointer rounded-lg border px-4 py-2 text-xs font-semibold transition sm:text-sm ${
                    genre === item
                      ? "border-yellow-400 bg-yellow-400 text-black"
                      : "border-white/10 bg-[#242424] text-gray-300 hover:border-yellow-400/40 hover:text-white"
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Status e ordenação */}
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="story-status"
              className="mb-2 block text-xs font-medium text-gray-400"
            >
              Status
            </label>

            <select
              id="story-status"
              value={status}
              onChange={(event) =>
                updateFilter(
                  "status",
                  event.target.value,
                  "Todos"
                )
              }
              className="w-full cursor-pointer rounded-xl border border-white/10 bg-[#101010] px-4 py-3 text-sm text-white outline-none transition focus:border-yellow-400"
            >
              {statuses.map((item) => (
                <option key={item} value={item}>
                  {item === "Todos"
                    ? "Todos os status"
                    : item}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="story-sort"
              className="mb-2 block text-xs font-medium text-gray-400"
            >
              Ordenar por
            </label>

            <select
              id="story-sort"
              value={sort}
              onChange={(event) =>
                updateFilter(
                  "sort",
                  event.target.value,
                  "recent"
                )
              }
              className="w-full cursor-pointer rounded-xl border border-white/10 bg-[#101010] px-4 py-3 text-sm text-white outline-none transition focus:border-yellow-400"
            >
              <option value="recent">
                Mais recentes
              </option>

              <option value="oldest">
                Mais antigas
              </option>

              <option value="title">
                Título (A-Z)
              </option>

              <option value="title-desc">
                Título (Z-A)
              </option>
            </select>
          </div>
        </div>
      </div>

      {/* Resultados */}
      <div
        id="catalogo"
        className="mt-10 scroll-mt-6"
      >
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-xl font-bold">
            Catálogo de histórias
          </h2>

          {!isPending && !isError && (
            <p
              aria-live="polite"
              className="text-sm text-gray-400"
            >
              <span className="font-semibold text-yellow-400">
                {total}
              </span>{" "}
              {total === 1
                ? "história encontrada"
                : "histórias encontradas"}
            </p>
          )}
        </div>

        {isError ? (
          /* Erro na requisição */
          <div className="py-12 text-center">
            <p role="alert" className="text-gray-400">
              Não foi possível carregar o catálogo.
            </p>

            <button
              type="button"
              onClick={retryQueries}
              disabled={
                storiesQuery.isFetching ||
                categoriesQuery.isFetching
              }
              className="mt-4 cursor-pointer rounded-xl bg-yellow-400 px-5 py-3 font-bold text-black transition hover:bg-yellow-300 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {storiesQuery.isFetching ||
              categoriesQuery.isFetching
                ? "Carregando..."
                : "Tentar novamente"}
            </button>
          </div>
        ) : isPending ? (
          /* Carregamento */
          <p
            role="status"
            className="py-12 text-center text-gray-400"
          >
            {isSearching
              ? "Buscando histórias..."
              : "Carregando catálogo..."}
          </p>
        ) : stories.length === 0 ? (
          /* Nenhum resultado encontrado */
          <div className="flex flex-col items-center rounded-2xl border border-dashed border-white/15 bg-[#191919] px-6 py-16 text-center">
            <SearchX
              size={48}
              className="text-gray-600"
            />

            <h3 className="mt-5 text-xl font-bold">
              {total > 0
                ? "Página não encontrada"
                : "Nenhuma história encontrada"}
            </h3>

            <p className="mt-3 max-w-md text-sm leading-6 text-gray-400">
              {total > 0
                ? "A página solicitada não está disponível."
                : "Não encontramos histórias com os filtros selecionados. Tente pesquisar outro título, autor ou gênero."}
            </p>

            <button
              type="button"
              onClick={
                total > 0
                  ? () => changePage(1)
                  : clearFilters
              }
              className="mt-6 inline-flex cursor-pointer items-center gap-2 rounded-xl bg-yellow-400 px-5 py-3 font-bold text-black transition hover:bg-yellow-300"
            >
              {total > 0 ? (
                <>
                  <ArrowLeft size={18} />
                  Voltar à primeira página
                </>
              ) : (
                <>
                  <X size={18} />
                  Limpar filtros
                </>
              )}
            </button>
          </div>
        ) : (
          <>
            {/* Cards das histórias */}
            <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 sm:gap-x-6 lg:grid-cols-4 xl:grid-cols-5">
              {stories.map((story) => (
                <StoryCard
                  key={story.id}
                  title={story.title}
                  author={story.author}
                  genre={
                    story.categories
                      .map((category) => category.name)
                      .join(" · ") || "Sem categoria"
                  }
                  image={story.coverUrl}
                  slug={story.slug}
                />
              ))}
            </div>

            {/* Paginação */}
            {totalPages > 1 && (
              <nav
                aria-label="Paginação do catálogo"
                className="mt-12 flex flex-col items-center gap-4"
              >
                <div className="flex flex-wrap items-center justify-center gap-2">
                  {/* Página anterior */}
                  <button
                    type="button"
                    onClick={() => changePage(page - 1)}
                    disabled={page === 1}
                    aria-label="Página anterior"
                    className="inline-flex h-10 cursor-pointer items-center justify-center gap-1 rounded-lg border border-white/10 bg-[#191919] px-3 text-sm font-medium text-white transition hover:border-yellow-400 hover:text-yellow-400 disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    <ChevronLeft size={18} />

                    <span className="hidden sm:inline">
                      Anterior
                    </span>
                  </button>

                  {/* Números das páginas */}
                  {getVisiblePages().map((pageNumber) => (
                    <button
                      key={pageNumber}
                      type="button"
                      onClick={() => changePage(pageNumber)}
                      aria-label={`Página ${pageNumber}`}
                      aria-current={
                        page === pageNumber
                          ? "page"
                          : undefined
                      }
                      className={`flex h-10 min-w-10 cursor-pointer items-center justify-center rounded-lg border px-2 text-sm font-bold transition ${
                        page === pageNumber
                          ? "border-yellow-400 bg-yellow-400 text-black"
                          : "border-white/10 bg-[#191919] text-gray-300 hover:border-yellow-400 hover:text-yellow-400"
                      }`}
                    >
                      {pageNumber}
                    </button>
                  ))}

                  {/* Próxima página */}
                  <button
                    type="button"
                    onClick={() => changePage(page + 1)}
                    disabled={page >= totalPages}
                    aria-label="Próxima página"
                    className="inline-flex h-10 cursor-pointer items-center justify-center gap-1 rounded-lg border border-white/10 bg-[#191919] px-3 text-sm font-medium text-white transition hover:border-yellow-400 hover:text-yellow-400 disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    <span className="hidden sm:inline">
                      Próxima
                    </span>

                    <ChevronRight size={18} />
                  </button>
                </div>

                <p className="text-xs text-gray-500">
                  Página{" "}
                  <span className="font-semibold text-yellow-400">
                    {page}
                  </span>{" "}
                  de {totalPages}
                </p>
              </nav>
            )}
          </>
        )}
      </div>
    </section>
  );
}