package za.co.hydra24.entry;

import jakarta.inject.Inject;
import jakarta.ws.rs.GET;
import jakarta.ws.rs.Path;
import jakarta.ws.rs.Produces;
import jakarta.ws.rs.core.MediaType;
import za.co.hydra24.options.Option;

import java.util.List;

/** Public: what an entrant can enter as (Water Assault, Land Assault). */
@Path("/api/entry-types")
@Produces(MediaType.APPLICATION_JSON)
public class EntryTypeResource {

    @Inject
    EntryTypeRepository entryTypes;

    @GET
    public List<Option> list() {
        return entryTypes.listOptions();
    }
}
