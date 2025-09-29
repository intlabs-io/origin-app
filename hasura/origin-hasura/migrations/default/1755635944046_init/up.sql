SET check_function_bodies = false;
CREATE SCHEMA origin;
CREATE EXTENSION IF NOT EXISTS pgcrypto WITH SCHEMA public;
COMMENT ON EXTENSION pgcrypto IS 'cryptographic functions';
CREATE FUNCTION origin.set_current_timestamp_updated_at() RETURNS trigger
    LANGUAGE plpgsql
    AS $$
DECLARE
  _new record;
BEGIN
  _new := NEW;
  _new."updated_at" = NOW();
  RETURN _new;
END;
$$;
CREATE FUNCTION public.set_current_timestamp_updated_at() RETURNS trigger
    LANGUAGE plpgsql
    AS $$
DECLARE
  _new record;
BEGIN
  _new := NEW;
  _new."updated_at" = NOW();
  RETURN _new;
END;
$$;
CREATE TABLE origin.credential (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    created_at timestamp with time zone DEFAULT now() NOT NULL,
    updated_at timestamp with time zone DEFAULT now() NOT NULL,
    owner_id uuid NOT NULL,
    type text NOT NULL,
    name text NOT NULL,
    description text,
    resources jsonb,
    secrets jsonb
);
CREATE TABLE origin."group" (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    created_at timestamp with time zone DEFAULT now() NOT NULL,
    updated_at timestamp with time zone DEFAULT now() NOT NULL,
    name text NOT NULL,
    description text
);
CREATE TABLE origin.group__share (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    created_at timestamp with time zone DEFAULT now() NOT NULL,
    updated_at timestamp with time zone DEFAULT now() NOT NULL,
    group_id uuid NOT NULL,
    share_id uuid NOT NULL
);
CREATE TABLE origin.role (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    created_at timestamp with time zone DEFAULT now() NOT NULL,
    updated_at timestamp with time zone DEFAULT now() NOT NULL,
    name text NOT NULL
);
CREATE TABLE origin.share (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    transform_config jsonb,
    source_id uuid NOT NULL,
    preview_url text,
    name text,
    share_index integer NOT NULL,
    location jsonb
);
CREATE SEQUENCE origin.share_share_index_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;
ALTER SEQUENCE origin.share_share_index_seq OWNED BY origin.share.share_index;
CREATE TABLE origin.snapshot (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    created_at timestamp with time zone DEFAULT now() NOT NULL,
    updated_at timestamp with time zone DEFAULT now() NOT NULL,
    share_id uuid NOT NULL,
    storage_connection_info jsonb,
    transform_config jsonb NOT NULL
);
CREATE TABLE origin.source (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    created_at timestamp with time zone DEFAULT now() NOT NULL,
    updated_at timestamp with time zone DEFAULT now() NOT NULL,
    name text NOT NULL,
    owner_id uuid NOT NULL,
    description text,
    storage_type text NOT NULL,
    size bigint NOT NULL,
    location jsonb,
    credential_id uuid,
    type text NOT NULL,
    storage_connection_info jsonb NOT NULL
);
CREATE TABLE origin."user" (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    created_at timestamp with time zone DEFAULT now() NOT NULL,
    updated_at timestamp with time zone DEFAULT now() NOT NULL,
    email text NOT NULL,
    name text,
    external_auth_id text
);
CREATE TABLE origin.user__group (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    user_id uuid NOT NULL,
    group_id uuid NOT NULL,
    created_at timestamp with time zone DEFAULT now(),
    updated_at timestamp with time zone DEFAULT now()
);
CREATE TABLE origin.user__role (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    user_id uuid NOT NULL,
    role_id uuid NOT NULL,
    created_at timestamp with time zone DEFAULT now(),
    updated_at timestamp with time zone DEFAULT now()
);
CREATE TABLE origin.user__share (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    user_id uuid NOT NULL,
    share_id uuid NOT NULL,
    created_at timestamp with time zone DEFAULT now(),
    updated_at timestamp with time zone DEFAULT now(),
    permission_level text DEFAULT 'readonly'::text NOT NULL
);
ALTER TABLE ONLY origin.share ALTER COLUMN share_index SET DEFAULT nextval('origin.share_share_index_seq'::regclass);
ALTER TABLE ONLY origin.credential
    ADD CONSTRAINT credential_pkey PRIMARY KEY (id);
ALTER TABLE ONLY origin.group__share
    ADD CONSTRAINT group__share_group_id_share_id_key UNIQUE (group_id, share_id);
ALTER TABLE ONLY origin.group__share
    ADD CONSTRAINT group__share_pkey PRIMARY KEY (id);
ALTER TABLE ONLY origin."group"
    ADD CONSTRAINT group_name_key UNIQUE (name);
ALTER TABLE ONLY origin."group"
    ADD CONSTRAINT group_pkey PRIMARY KEY (id);
ALTER TABLE ONLY origin.role
    ADD CONSTRAINT role_name_key UNIQUE (name);
ALTER TABLE ONLY origin.role
    ADD CONSTRAINT role_pkey PRIMARY KEY (id);
ALTER TABLE ONLY origin.share
    ADD CONSTRAINT share_pkey PRIMARY KEY (id);
ALTER TABLE ONLY origin.snapshot
    ADD CONSTRAINT snapshot_pkey PRIMARY KEY (id);
ALTER TABLE ONLY origin.source
    ADD CONSTRAINT source_name_key UNIQUE (name);
ALTER TABLE ONLY origin.source
    ADD CONSTRAINT source_pkey PRIMARY KEY (id);
ALTER TABLE ONLY origin.user__group
    ADD CONSTRAINT user__group_pkey PRIMARY KEY (id);
ALTER TABLE ONLY origin.user__group
    ADD CONSTRAINT user__group_user_id_group_id_key UNIQUE (user_id, group_id);
ALTER TABLE ONLY origin.user__role
    ADD CONSTRAINT user__role_pkey PRIMARY KEY (id);
ALTER TABLE ONLY origin.user__role
    ADD CONSTRAINT user__role_user_id_role_id_key UNIQUE (user_id, role_id);
ALTER TABLE ONLY origin.user__share
    ADD CONSTRAINT user__share_pkey PRIMARY KEY (id);
ALTER TABLE ONLY origin.user__share
    ADD CONSTRAINT user__share_share_id_user_id_key UNIQUE (share_id, user_id);
ALTER TABLE ONLY origin."user"
    ADD CONSTRAINT user_email_key UNIQUE (email);
ALTER TABLE ONLY origin."user"
    ADD CONSTRAINT user_pkey PRIMARY KEY (id);
CREATE TRIGGER set_origin_credential_updated_at BEFORE UPDATE ON origin.credential FOR EACH ROW EXECUTE FUNCTION origin.set_current_timestamp_updated_at();
COMMENT ON TRIGGER set_origin_credential_updated_at ON origin.credential IS 'trigger to set value of column "updated_at" to current timestamp on row update';
CREATE TRIGGER set_origin_group__share_updated_at BEFORE UPDATE ON origin.group__share FOR EACH ROW EXECUTE FUNCTION origin.set_current_timestamp_updated_at();
COMMENT ON TRIGGER set_origin_group__share_updated_at ON origin.group__share IS 'trigger to set value of column "updated_at" to current timestamp on row update';
CREATE TRIGGER set_origin_group_updated_at BEFORE UPDATE ON origin."group" FOR EACH ROW EXECUTE FUNCTION origin.set_current_timestamp_updated_at();
COMMENT ON TRIGGER set_origin_group_updated_at ON origin."group" IS 'trigger to set value of column "updated_at" to current timestamp on row update';
CREATE TRIGGER set_origin_role_updated_at BEFORE UPDATE ON origin.role FOR EACH ROW EXECUTE FUNCTION origin.set_current_timestamp_updated_at();
COMMENT ON TRIGGER set_origin_role_updated_at ON origin.role IS 'trigger to set value of column "updated_at" to current timestamp on row update';
CREATE TRIGGER set_origin_snapshot_updated_at BEFORE UPDATE ON origin.snapshot FOR EACH ROW EXECUTE FUNCTION origin.set_current_timestamp_updated_at();
COMMENT ON TRIGGER set_origin_snapshot_updated_at ON origin.snapshot IS 'trigger to set value of column "updated_at" to current timestamp on row update';
CREATE TRIGGER set_origin_source_updated_at BEFORE UPDATE ON origin.source FOR EACH ROW EXECUTE FUNCTION origin.set_current_timestamp_updated_at();
COMMENT ON TRIGGER set_origin_source_updated_at ON origin.source IS 'trigger to set value of column "updated_at" to current timestamp on row update';
CREATE TRIGGER set_origin_user__group_updated_at BEFORE UPDATE ON origin.user__group FOR EACH ROW EXECUTE FUNCTION origin.set_current_timestamp_updated_at();
COMMENT ON TRIGGER set_origin_user__group_updated_at ON origin.user__group IS 'trigger to set value of column "updated_at" to current timestamp on row update';
CREATE TRIGGER set_origin_user__role_updated_at BEFORE UPDATE ON origin.user__role FOR EACH ROW EXECUTE FUNCTION origin.set_current_timestamp_updated_at();
COMMENT ON TRIGGER set_origin_user__role_updated_at ON origin.user__role IS 'trigger to set value of column "updated_at" to current timestamp on row update';
CREATE TRIGGER set_origin_user__share_updated_at BEFORE UPDATE ON origin.user__share FOR EACH ROW EXECUTE FUNCTION origin.set_current_timestamp_updated_at();
COMMENT ON TRIGGER set_origin_user__share_updated_at ON origin.user__share IS 'trigger to set value of column "updated_at" to current timestamp on row update';
CREATE TRIGGER set_origin_user_updated_at BEFORE UPDATE ON origin."user" FOR EACH ROW EXECUTE FUNCTION origin.set_current_timestamp_updated_at();
COMMENT ON TRIGGER set_origin_user_updated_at ON origin."user" IS 'trigger to set value of column "updated_at" to current timestamp on row update';
ALTER TABLE ONLY origin.credential
    ADD CONSTRAINT credential_owner_id_fkey FOREIGN KEY (owner_id) REFERENCES origin."user"(id) ON UPDATE CASCADE ON DELETE CASCADE;
ALTER TABLE ONLY origin.group__share
    ADD CONSTRAINT group__share_group_id_fkey FOREIGN KEY (group_id) REFERENCES origin."group"(id) ON UPDATE CASCADE ON DELETE CASCADE;
ALTER TABLE ONLY origin.group__share
    ADD CONSTRAINT group__share_share_id_fkey FOREIGN KEY (share_id) REFERENCES origin.share(id) ON UPDATE CASCADE ON DELETE CASCADE;
ALTER TABLE ONLY origin.share
    ADD CONSTRAINT share_source_id_fkey FOREIGN KEY (source_id) REFERENCES origin.source(id) ON UPDATE CASCADE ON DELETE CASCADE;
ALTER TABLE ONLY origin.snapshot
    ADD CONSTRAINT snapshot_share_id_fkey FOREIGN KEY (share_id) REFERENCES origin.share(id) ON UPDATE CASCADE ON DELETE CASCADE;
ALTER TABLE ONLY origin.source
    ADD CONSTRAINT source_credential_id_fkey FOREIGN KEY (credential_id) REFERENCES origin.credential(id) ON UPDATE SET NULL ON DELETE SET NULL;
ALTER TABLE ONLY origin.source
    ADD CONSTRAINT source_owner_id_fkey FOREIGN KEY (owner_id) REFERENCES origin."user"(id) ON UPDATE CASCADE ON DELETE CASCADE;
ALTER TABLE ONLY origin.user__group
    ADD CONSTRAINT user__group_group_id_fkey FOREIGN KEY (group_id) REFERENCES origin."group"(id) ON UPDATE CASCADE ON DELETE CASCADE;
ALTER TABLE ONLY origin.user__group
    ADD CONSTRAINT user__group_user_id_fkey FOREIGN KEY (user_id) REFERENCES origin."user"(id) ON UPDATE CASCADE ON DELETE CASCADE;
ALTER TABLE ONLY origin.user__role
    ADD CONSTRAINT user__role_role_id_fkey FOREIGN KEY (role_id) REFERENCES origin.role(id) ON UPDATE CASCADE ON DELETE CASCADE;
ALTER TABLE ONLY origin.user__role
    ADD CONSTRAINT user__role_user_id_fkey FOREIGN KEY (user_id) REFERENCES origin."user"(id) ON UPDATE CASCADE ON DELETE CASCADE;
ALTER TABLE ONLY origin.user__share
    ADD CONSTRAINT user__share_share_id_fkey FOREIGN KEY (share_id) REFERENCES origin.share(id) ON UPDATE CASCADE ON DELETE CASCADE;
ALTER TABLE ONLY origin.user__share
    ADD CONSTRAINT user__share_user_id_fkey FOREIGN KEY (user_id) REFERENCES origin."user"(id) ON UPDATE CASCADE ON DELETE CASCADE;
