-- Development Users Seed Data
-- This file contains test data for development environments only
SET search_path TO origin;
-- Insert Organizations
INSERT INTO "organization" (
        "external_auth_id",
        "name",
        "slug"
    )
VALUES (
        'organization-test-6710eae1-445d-4020-8a68-f99178c06f37',
        'Intlabs',
        'intlabs'
    ),
    (
        'organization-test-954d8468-5541-4e8c-bf85-543d856caf06',
        'MikeCo',
        'mike-co'
    ),
    (
        'organization-test-6b5ba288-2804-4cac-889b-dee3014065e3',
        'EthanCo',
        'ethan-co'
    ),
    (
        'organization-test-c86839e6-3ada-4064-bd3f-04d6db268830',
        'BenCo',
        'ben-co'
    );
-- Insert Users
INSERT INTO "user" ("name", "email")
VALUES (
        'Ben Reichwein',
        'ben@intlabs.io'
    ),
    (
        'Mike Anderson',
        'mike@intlabs.io'
    ),
    (
        'Ethan Vaughan',
        'ethan.vaughan@intlabs.io'
    );
-- Insert User-Organization Relationships
INSERT INTO "user__organization" (
        "external_auth_id",
        "user_id",
        "organization_id"
    )
VALUES -- Mike -> Intlabs
    (
        'member-test-2cb8bd75-3154-4992-8fc8-7e916cc24f36',
        (
            SELECT id
            FROM "user"
            WHERE email = 'mike@intlabs.io'
        ),
        (
            SELECT id
            FROM "organization"
            WHERE external_auth_id = 'organization-test-6710eae1-445d-4020-8a68-f99178c06f37'
        )
    ),
    -- Ethan -> Intlabs
    (
        'member-test-65d9cf8c-a400-488a-ae0a-96cd75647305',
        (
            SELECT id
            FROM "user"
            WHERE email = 'ethan.vaughan@intlabs.io'
        ),
        (
            SELECT id
            FROM "organization"
            WHERE external_auth_id = 'organization-test-6710eae1-445d-4020-8a68-f99178c06f37'
        )
    ),
    -- Ben -> Intlabs
    (
        'member-test-274b68b2-c7c8-4fe8-bc38-f5cdcb879603',
        (
            SELECT id
            FROM "user"
            WHERE email = 'ben@intlabs.io'
        ),
        (
            SELECT id
            FROM "organization"
            WHERE external_auth_id = 'organization-test-6710eae1-445d-4020-8a68-f99178c06f37'
        )
    ),
    -- Mike -> MikeCo
    (
        'member-test-d2521b82-9fec-4d5e-9bba-f8e65232b270',
        (
            SELECT id
            FROM "user"
            WHERE email = 'mike@intlabs.io'
        ),
        (
            SELECT id
            FROM "organization"
            WHERE external_auth_id = 'organization-test-954d8468-5541-4e8c-bf85-543d856caf06'
        )
    ),
    -- Ethan -> EthanCo
    (
        'member-test-ea483e60-b5f3-4dc2-9c19-3235b013ca3c',
        (
            SELECT id
            FROM "user"
            WHERE email = 'ethan.vaughan@intlabs.io'
        ),
        (
            SELECT id
            FROM "organization"
            WHERE external_auth_id = 'organization-test-6b5ba288-2804-4cac-889b-dee3014065e3'
        )
    ),
    -- Ben -> BenCo
    (
        'member-test-eef45153-7b79-4b38-aec2-cd6e9d7e7409',
        (
            SELECT id
            FROM "user"
            WHERE email = 'ben@intlabs.io'
        ),
        (
            SELECT id
            FROM "organization"
            WHERE external_auth_id = 'organization-test-c86839e6-3ada-4064-bd3f-04d6db268830'
        )
    );