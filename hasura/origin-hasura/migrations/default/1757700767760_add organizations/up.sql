

CREATE TABLE "origin"."organization" (
    "id" uuid NOT NULL DEFAULT gen_random_uuid(),
    "external_auth_id" text NOT NULL,
    "name" text NOT NULL,
    "slug" text NOT NULL,
    "created_at" timestamptz NOT NULL DEFAULT now(),
    "updated_at" timestamptz NOT NULL DEFAULT now(),
    PRIMARY KEY ("id"),
    UNIQUE ("external_auth_id"),
    UNIQUE ("id")
);
CREATE EXTENSION IF NOT EXISTS pgcrypto;
CREATE TABLE "origin"."user__organization" (
    "id" uuid NOT NULL DEFAULT gen_random_uuid(),
    "external_auth_id" text NOT NULL,
    "organization_id" uuid NOT NULL,
    "user_id" uuid NOT NULL,
    "created_at" timestamptz NOT NULL DEFAULT now(),
    PRIMARY KEY ("id"),
    FOREIGN KEY ("organization_id") REFERENCES "origin"."organization"("id") ON UPDATE no action ON DELETE cascade,
    FOREIGN KEY ("user_id") REFERENCES "origin"."user"("id") ON UPDATE no action ON DELETE cascade,
    UNIQUE ("id"),
    UNIQUE ("external_auth_id")
);
CREATE EXTENSION IF NOT EXISTS pgcrypto;
alter table "origin"."user__organization" add constraint "user__organization_organization_id_user_id_key" unique ("organization_id", "user_id");

alter table "origin"."user" drop column "external_auth_id" cascade;
