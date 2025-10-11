CREATE TABLE origin.policy (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    created_at timestamp with time zone DEFAULT now() NOT NULL,
    updated_at timestamp with time zone DEFAULT now() NOT NULL,
    name text NOT NULL,
    status text NOT NULL,
    type text,
    source text,
    documents jsonb[],
    location jsonb
);

ALTER TABLE ONLY origin.policy
    ADD CONSTRAINT policy_pkey PRIMARY KEY (id);

CREATE TRIGGER set_origin_policy_updated_at BEFORE UPDATE ON origin.policy FOR EACH ROW EXECUTE FUNCTION origin.set_current_timestamp_updated_at();
COMMENT ON TRIGGER set_origin_policy_updated_at ON origin.policy IS 'trigger to set value of column "updated_at" to current timestamp on row update';
