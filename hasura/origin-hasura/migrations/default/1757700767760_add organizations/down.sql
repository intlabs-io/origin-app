alter table "origin"."user"
add column "external_auth_id" text;
alter table "origin"."user__organization" drop constraint "user__organization_organization_id_user_id_key";
DROP TABLE "origin"."user__organization";
DROP TABLE "origin"."organization";