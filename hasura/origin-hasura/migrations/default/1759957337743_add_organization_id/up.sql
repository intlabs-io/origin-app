alter table "origin"."credential"
add column "organization_id" uuid not null;
alter table "origin"."credential"
add constraint "credential_organization_id_fkey" foreign key ("organization_id") references "origin"."organization" ("id") on update restrict on delete restrict;
alter table "origin"."group"
add column "organization_id" uuid not null;
alter table "origin"."group"
add constraint "group_organization_id_fkey" foreign key ("organization_id") references "origin"."organization" ("id") on update restrict on delete restrict;
alter table "origin"."policy"
add column "organization_id" uuid not null;
alter table "origin"."policy"
add constraint "policy_organization_id_fkey" foreign key ("organization_id") references "origin"."organization" ("id") on update restrict on delete restrict;
alter table "origin"."role"
add column "organization_id" uuid not null;
alter table "origin"."role"
add constraint "role_organization_id_fkey" foreign key ("organization_id") references "origin"."organization" ("id") on update restrict on delete restrict;
alter table "origin"."share"
add column "organization_id" uuid not null;
alter table "origin"."share"
add constraint "share_organization_id_fkey" foreign key ("organization_id") references "origin"."organization" ("id") on update restrict on delete restrict;
alter table "origin"."snapshot"
add column "organization_id" uuid not null;
alter table "origin"."snapshot"
add constraint "snapshot_organization_id_fkey" foreign key ("organization_id") references "origin"."organization" ("id") on update restrict on delete restrict;
alter table "origin"."snapshot"
add column "owner_id" uuid not null;
alter table "origin"."snapshot"
add constraint "snapshot_owner_id_fkey" foreign key ("owner_id") references "origin"."user" ("id") on update restrict on delete restrict;
alter table "origin"."source"
add column "organization_id" uuid not null;
alter table "origin"."source"
add constraint "source_organization_id_fkey" foreign key ("organization_id") references "origin"."organization" ("id") on update restrict on delete restrict;