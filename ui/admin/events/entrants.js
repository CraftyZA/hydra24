(function () {
    const id = encodeURIComponent(AdminPage.queryId());
    const status = document.getElementById('status');
    const entriesPath = `/api/admin/events/${id}/entries`;
    let eventName;
    let list;

    async function showEntrants() {
        const entrants = await Api.get(entriesPath);
        document.getElementById('heading').textContent = `${eventName}: ${entrants.length} entered`;
        list.show(entrants);
    }

    async function removeEntry(entrant) {
        try {
            await Api.send('DELETE', `${entriesPath}/${encodeURIComponent(entrant.profileId)}`);
            await showEntrants();
            showStatus(status, `Removed ${entrant.firstName} ${entrant.lastName}.`);
        } catch (error) {
            showStatus(status, error.message, true);
        }
    }

    function renderEntrant(entrant) {
        const remove = el('button', {class: 'btn btn-small btn-danger', type: 'button', text: 'Remove'});
        Form.confirmingButton(remove, function () { removeEntry(entrant); });
        return el('div', {class: 'row-card row-card-with-action'},
            el('div', {class: 'row-text'},
                el('span', {class: 'row-title', text: `#${entrant.profileId} ${entrant.firstName} ${entrant.lastName}`}),
                el('span', {class: 'row-detail', text: `${entrant.className} - ${entrant.entryTypeName} - ${entrant.attendance} - ${Format.money(entrant.cost)}`}),
                el('span', {class: 'row-detail', text: entrant.cellphone})),
            remove);
    }

    AdminPage.run(status, async function () {
        list = createPagedList(document.getElementById('entrants'), renderEntrant, 'No entries yet.');
        eventName = (await Api.getPublic(`/api/events/${id}`)).name;
        await showEntrants();
    });
})();
