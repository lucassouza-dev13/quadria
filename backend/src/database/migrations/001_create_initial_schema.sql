-- 1. Obras

CREATE TABLE public.stories (
    id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    slug VARCHAR(150) NOT NULL UNIQUE,
    title VARCHAR(255) NOT NULL,
    author VARCHAR(255) NOT NULL,
    cover_url TEXT NOT NULL,
    synopsis TEXT NOT NULL,
    status VARCHAR(20) NOT NULL DEFAULT 'ongoing',
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    CONSTRAINT stories_status_check
        CHECK (status IN ('ongoing', 'completed'))
);

-- 2. Categorias

CREATE TABLE public.categories (
    id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    name VARCHAR(100) NOT NULL UNIQUE,
    slug VARCHAR(100) NOT NULL UNIQUE
);

-- 3. Relacionamento entre obras e categorias

CREATE TABLE public.story_categories (
    story_id INTEGER NOT NULL,
    category_id INTEGER NOT NULL,

    PRIMARY KEY (story_id, category_id),

    FOREIGN KEY (story_id)
        REFERENCES public.stories(id) ON DELETE CASCADE,

    FOREIGN KEY (category_id)
        REFERENCES public.categories(id) ON DELETE CASCADE
);

-- 4. Capítulos

CREATE TABLE public.chapters (
    id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    story_id INTEGER NOT NULL,
    number INTEGER NOT NULL CHECK (number > 0),
    title VARCHAR(255) NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    FOREIGN KEY (story_id)
        REFERENCES public.stories(id) ON DELETE CASCADE,

    UNIQUE (story_id, number)
);

-- 5. Páginas

CREATE TABLE public.pages (
    id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    chapter_id INTEGER NOT NULL,
    page_number INTEGER NOT NULL CHECK (page_number > 0),
    image_url TEXT NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    FOREIGN KEY (chapter_id)
        REFERENCES public.chapters(id) ON DELETE CASCADE,

    UNIQUE (chapter_id, page_number)
);

-- Índices complementares

CREATE INDEX idx_story_categories_category_id
    ON public.story_categories(category_id);

-- Segurança

ALTER TABLE public.stories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.story_categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.chapters ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.pages ENABLE ROW LEVEL SECURITY;