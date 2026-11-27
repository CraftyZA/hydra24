(async function () {
    const status = document.getElementById('status');
    const typeFilter = document.getElementById('type-filter');
    const whenFilter = document.getElementById('when-filter');
    const eventGrid = document.getElementById('events');
    const MS_PER_DAY = 24 * 60 * 60 * 1000;

    let events = [];
    let typeLabels = {};

    function renderCover(event) {
        if (event.imagePath) {
            return el('img', {class: 'event-card-image', src: event.imagePath, alt: '', loading: 'lazy'});
        }
        return el('span', {class: 'event-card-image event-card-placeholder', text: event.name.charAt(0).toUpperCase()});
    }

    function renderEvent(event) {
        return el('a', {class: 'event-card', href: `/events/calendar/event.html?id=${event.id}`},
            renderCover(event),
            el('span', {class: 'event-card-name', text: event.name}),
            el('span', {class: 'event-card-detail', text: Format.dateRange(event.startsOn, event.days)}),
            el('span', {class: 'event-card-detail', text: typeLabels[event.eventType]}));
    }

    function showEvents(chosen) {
        eventGrid.replaceChildren(...chosen.map(renderEvent));
        showStatus(status, chosen.length ? '' : 'No events to show.');
    }

    function hasEnded(event) {
        const lastDay = new Date(`${event.startsOn}T23:59:59`).getTime() + (event.days - 1) * MS_PER_DAY;
        return lastDay < Date.now();
    }

    function showFiltered() {
        const wantPast = whenFilter.value === 'past';
        const chosen = events.filter(function (event) {
            const typeMatches = !typeFilter.value || event.eventType === typeFilter.value;
            return typeMatches && hasEnded(event) === wantPast;
        });
        showEvents(wantPast ? chosen.reverse() : chosen);
    }

    try {
        const [options, loaded] = await Promise.all([Api.getPublic('/api/options'), Api.getPublic('/api/events')]);
        events = loaded;
        options.eventTypes.forEach(function (type) { typeLabels[type.value] = type.label; });
        Form.fillSelect(typeFilter, options.eventTypes, 'All');
        typeFilter.addEventListener('change', showFiltered);
        whenFilter.addEventListener('change', showFiltered);
        showFiltered();
    } catch (error) {
        showStatus(status, error.message, true);
    }
})();
