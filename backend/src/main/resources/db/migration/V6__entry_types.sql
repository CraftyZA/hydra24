-- Whether an entrant takes on the water or the land assault. A table, not an
-- enum, so types can be added without a release.
CREATE TABLE entry_types (
    id         BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    name       TEXT NOT NULL UNIQUE,
    sort_order INT  NOT NULL
);

INSERT INTO entry_types (name, sort_order) VALUES ('Water Assault', 1), ('Land Assault', 2);

-- Entries made before entry types existed were test entries: they become Water Assault.
ALTER TABLE entries ADD COLUMN entry_type_id BIGINT REFERENCES entry_types (id);
UPDATE entries SET entry_type_id = (SELECT id FROM entry_types WHERE name = 'Water Assault');
ALTER TABLE entries ALTER COLUMN entry_type_id SET NOT NULL;

CREATE INDEX entries_entry_type_ix ON entries (entry_type_id);
