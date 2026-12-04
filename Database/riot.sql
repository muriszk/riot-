CREATE DATABASE IF NOT EXISTS neonoir
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE neonoir;

-- 1. Usuários
CREATE TABLE users (
    id            CHAR(36)     NOT NULL DEFAULT (UUID()),
    codename      VARCHAR(50)  NOT NULL,
    codename_key  VARCHAR(50)  GENERATED ALWAYS AS (LOWER(codename)) STORED,
    email         VARCHAR(255) NOT NULL,
    email_key     VARCHAR(255) GENERATED ALWAYS AS (LOWER(email)) STORED,
    password_hash VARCHAR(255) NOT NULL,
    created_at    TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (id),
    UNIQUE KEY ux_users_codename (codename_key),
    UNIQUE KEY ux_users_email (email_key)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 2. Reviews
CREATE TABLE reviews (
    id         CHAR(36)     NOT NULL DEFAULT (UUID()),
    author_id  CHAR(36)     NOT NULL,
    title      VARCHAR(255) NOT NULL,
    title_key  VARCHAR(255) GENERATED ALWAYS AS (LOWER(TRIM(title))) STORED,
    category   VARCHAR(20)  NOT NULL,
    year       SMALLINT     NOT NULL,
    studio     VARCHAR(150) NOT NULL,
    score      DECIMAL(3,1) NOT NULL,
    status     VARCHAR(30)  NOT NULL,
    cover_url  VARCHAR(512) NOT NULL DEFAULT '',
    accent     VARCHAR(20)  NOT NULL,
    featured   BOOLEAN      NOT NULL DEFAULT FALSE,
    body       TEXT         NOT NULL,
    created_at TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    PRIMARY KEY (id),
    CONSTRAINT fk_reviews_author   FOREIGN KEY (author_id) REFERENCES users(id) ON DELETE RESTRICT,
    CONSTRAINT chk_reviews_category CHECK (category IN ('Anime', 'Filme', 'Jogo')),
    CONSTRAINT chk_reviews_year     CHECK (year BETWEEN 1900 AND 2100),
    CONSTRAINT chk_reviews_score    CHECK (score >= 0.0 AND score <= 10.0),
    CONSTRAINT chk_reviews_status   CHECK (status IN ('Concluído', 'Em andamento', 'Na lista')),
    CONSTRAINT chk_reviews_accent   CHECK (accent IN ('acid', 'crimson', 'magenta', 'amber'))
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 3. Catálogo de Badges (domínio fixo, sem seed de usuários/reviews)
CREATE TABLE badges (
    code VARCHAR(32) NOT NULL,
    PRIMARY KEY (code)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT INTO badges (code) VALUES
    ('Netrunner'),
    ('Distopia'),
    ('Mecha'),
    ('Noir'),
    ('Ação'),
    ('Ficção');

-- 4. Relação N:N entre Reviews e Badges (com ordenação preservada)
CREATE TABLE review_badges (
    review_id  CHAR(36)         NOT NULL,
    badge_code VARCHAR(32)      NOT NULL,
    position   TINYINT UNSIGNED NOT NULL,
    PRIMARY KEY (review_id, badge_code),
    UNIQUE KEY ux_review_badges_position (review_id, position),
    CONSTRAINT fk_review_badges_review FOREIGN KEY (review_id)  REFERENCES reviews(id) ON DELETE CASCADE,
    CONSTRAINT fk_review_badges_badge  FOREIGN KEY (badge_code) REFERENCES badges(code) ON DELETE RESTRICT,
    CONSTRAINT chk_review_badges_pos   CHECK (position BETWEEN 0 AND 5)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 5. Upvotes (1 voto por usuário por review)
CREATE TABLE review_upvotes (
    review_id  CHAR(36)  NOT NULL,
    user_id    CHAR(36)  NOT NULL,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (review_id, user_id),
    CONSTRAINT fk_review_upvotes_review FOREIGN KEY (review_id) REFERENCES reviews(id) ON DELETE CASCADE,
    CONSTRAINT fk_review_upvotes_user   FOREIGN KEY (user_id)   REFERENCES users(id)   ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 6. Comentários
CREATE TABLE comments (
    id         CHAR(36)  NOT NULL DEFAULT (UUID()),
    review_id  CHAR(36)  NOT NULL,
    author_id  CHAR(36)  NOT NULL,
    body       TEXT      NOT NULL,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (id),
    CONSTRAINT fk_comments_review FOREIGN KEY (review_id) REFERENCES reviews(id) ON DELETE CASCADE,
    CONSTRAINT fk_comments_author FOREIGN KEY (author_id) REFERENCES users(id)   ON DELETE CASCADE,
    CONSTRAINT chk_comments_body  CHECK (CHAR_LENGTH(body) BETWEEN 1 AND 1200)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 7. Sessões (opcional: criar apenas se a autenticação migrar do localStorage para o backend)
CREATE TABLE sessions (
    id         CHAR(36)     NOT NULL DEFAULT (UUID()),
    user_id    CHAR(36)     NOT NULL,
    token_hash VARCHAR(255) NOT NULL,
    expires_at TIMESTAMP    NOT NULL,
    revoked_at TIMESTAMP    NULL DEFAULT NULL,
    created_at TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (id),
    UNIQUE KEY ux_sessions_token_hash (token_hash),
    CONSTRAINT fk_sessions_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 8. Índices de consulta e ordenação
CREATE INDEX ix_reviews_created_at ON reviews (created_at DESC);
CREATE INDEX ix_reviews_score      ON reviews (score DESC);
CREATE INDEX ix_reviews_category   ON reviews (category);
CREATE INDEX ix_reviews_author     ON reviews (author_id);
CREATE INDEX ix_reviews_title_key  ON reviews (title_key);
CREATE INDEX ix_comments_review    ON comments (review_id, created_at);