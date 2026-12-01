package za.co.hydra24.entry;

import jakarta.enterprise.context.ApplicationScoped;
import jakarta.inject.Inject;
import za.co.hydra24.db.Database;
import za.co.hydra24.options.Option;

import java.util.List;

@ApplicationScoped
public class EntryTypeRepository {

    private static final String LIST = "SELECT id, name FROM entry_types ORDER BY sort_order, name";

    private static final String EXISTS = "SELECT 1 FROM entry_types WHERE id = ?";

    @Inject
    Database database;

    /** The entry types as drop-down choices, valued by id. */
    public List<Option> listOptions() {
        return database.query(LIST, row -> new Option(String.valueOf(row.getLong("id")), row.getString("name")));
    }

    public boolean exists(long id) {
        return database.queryOne(EXISTS, row -> true, id).isPresent();
    }
}
