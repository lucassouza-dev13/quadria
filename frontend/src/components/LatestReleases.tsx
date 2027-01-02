import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router'
import { StoryCard } from './StoryCard'
import { useStories } from '../hooks/useStories'

export function LatestReleases() {
  const { data, isPending, isError, refetch } = useStories({
  sort: 'recent',
  page: 1,
  limit: 10,
})

  const stories = data?.data ?? []

  return (
    <section
      id="explorar"
      className="bg-[#101010] py-10 sm:py-12 lg:py-14"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="h-8 w-1 rounded-full bg-yellow-400" />

            <h2 className="text-2xl font-bold text-white">
              Lançamentos
            </h2>
          </div>

          <Link
            to="/explorar"
            className="inline-flex items-center gap-2 text-sm font-semibold text-yellow-400 transition hover:text-yellow-300"
          >
            Ver todos
            <ArrowRight size={17} />
          </Link>
        </div>

        {isPending ? (
          <div
            role="status"
            className="py-12 text-center text-gray-400"
          >
            Carregando histórias...
          </div>
        ) : isError ? (
          <div className="py-12 text-center">
            <p role="alert" className="text-gray-400">
              Não foi possível carregar as histórias.
            </p>

            <button
              type="button"
              onClick={() => refetch()}
              className="mt-4 rounded-lg bg-yellow-400 px-5 py-2 font-semibold text-black transition hover:bg-yellow-300"
            >
              Tentar novamente
            </button>
          </div>
        ) : stories.length === 0 ? (
          <p className="py-12 text-center text-gray-400">
            Nenhuma história disponível no momento.
          </p>
        ) : (
          <div className="grid grid-cols-2 gap-x-3 gap-y-8 sm:grid-cols-3 sm:gap-x-5 lg:grid-cols-4 xl:grid-cols-5 xl:gap-x-6">
            {stories.map((story) => (
              <StoryCard
                key={story.id}
                title={story.title}
                author={story.author}
                genre={
                  story.categories
                    .map((category) => category.name)
                    .join(' · ') || 'Sem categoria'
                }
                image={story.coverUrl}
                slug={story.slug}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  )
}