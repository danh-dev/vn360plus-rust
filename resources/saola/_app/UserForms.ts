/** Session forms share the same HTTP contract in SSR and after SPA navigation. */
export async function submitUserForm(event: Event, destination: string): Promise<string> {
    event.preventDefault();
    const form = event.currentTarget instanceof HTMLFormElement ? event.currentTarget : event.target;
    if (!(form instanceof HTMLFormElement)) return 'Form unavailable.';
    try {
        const response = await fetch(form.action, {
            method: 'POST', credentials: 'same-origin',
            headers: { Accept: 'application/json' }, body: new FormData(form),
        });
        const result = await response.json();
        if (!response.ok) {
            const errors = result.errors ? Object.values(result.errors).flat().join(' ') : '';
            return errors || result.message || 'Unable to save changes.';
        }
        window.location.assign(destination);
        return '';
    } catch {
        return 'Unable to save changes. Please try again.';
    }
}
