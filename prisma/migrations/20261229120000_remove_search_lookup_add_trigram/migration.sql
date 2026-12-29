-- Keep the historical lookup-table migration intact; remove its objects here.
DROP TABLE IF EXISTS "search_lookup";
DROP TYPE IF EXISTS "SearchLookupKind";

CREATE EXTENSION IF NOT EXISTS pg_trgm;

CREATE INDEX IF NOT EXISTS "player_full_name_trgm_idx"
ON "player" USING GIN ("fullName" gin_trgm_ops);
