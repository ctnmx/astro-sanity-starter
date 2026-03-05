import type { Offer } from '@data/special-product-data';
import { MockCartAdapter, ShopifyAjaxCartAdapter, type CartAdapter } from '@utils/cart-adapters';
import { buildLineItemProperties, formatMoney, getExpectedShipping, isSelectionComplete, type ConfigSelection } from '@utils/special-product';

type CatalogItem = { id: string; title: string; image: string };

declare global {
    interface Window {
        CART_ADAPTER?: 'mock' | 'shopify';
    }
}

const root = document.querySelector<HTMLElement>('#special-product-app');

if (root) {
    const offers = JSON.parse(root.dataset.offers || '[]') as Offer[];
    const zooms = JSON.parse(root.dataset.zooms || '[]') as CatalogItem[];
    const coffrets = JSON.parse(root.dataset.coffrets || '[]') as CatalogItem[];
    const mode = (root.dataset.mode || 'drawer') as 'drawer' | 'page';
    const initialOffer = root.dataset.initialOffer || 'starter';

    const adapter: CartAdapter = window.CART_ADAPTER === 'shopify' ? new ShopifyAjaxCartAdapter() : new MockCartAdapter();

    const pageShell = document.querySelector<HTMLElement>('#config-page-shell');
    const backdrop = document.querySelector<HTMLElement>('#drawer-backdrop');
    const drawer = document.querySelector<HTMLElement>('#drawer-panel');
    const toast = document.querySelector<HTMLElement>('#add-toast');

    let selection: ConfigSelection = { zoomIds: [], coffretId: null };
    let activeOffer = offers.find((offer) => offer.code === initialOffer) || offers[1];
    let lastFocused: HTMLElement | null = null;

    const track = (event: string, payload: Record<string, unknown> = {}) => console.log('[track]', event, payload);

    const setToast = (message: string) => {
        if (!toast) return;
        toast.textContent = message;
        toast.classList.add('show');
        setTimeout(() => toast.classList.remove('show'), 2200);
    };

    const openConfig = (offerCode: string) => {
        activeOffer = offers.find((offer) => offer.code === offerCode) || offers[0];
        selection = { zoomIds: [], coffretId: null };
        render();
        if (mode === 'drawer' && backdrop && drawer) {
            lastFocused = document.activeElement as HTMLElement;
            backdrop.classList.add('open');
            drawer.classList.add('open');
            drawer.focus();
        }
        track('config_open', { offer: activeOffer.code });
    };

    const closeDrawer = () => {
        if (!backdrop || !drawer) return;
        backdrop.classList.remove('open');
        drawer.classList.remove('open');
        lastFocused?.focus();
    };

    const toggleZoom = (zoomId: string) => {
        const current = [...selection.zoomIds];
        if (current.length < activeOffer.requiredZooms) {
            current.push(zoomId);
        } else {
            current[current.length - 1] = zoomId;
        }
        selection.zoomIds = current;
        track('zoom_selected', { zoom_id: zoomId });
        render();
    };

    const selectCoffret = (coffretId: string) => {
        selection.coffretId = coffretId;
        track('coffret_selected', { coffret_id: coffretId });
        render();
    };

    const addToCart = async () => {
        const container = mode === 'drawer' ? drawer : pageShell;
        if (!container) return;
        const errorEl = container.querySelector<HTMLElement>('[data-error]');
        if (errorEl) errorEl.textContent = '';

        if (!isSelectionComplete(activeOffer, selection)) {
            if (errorEl) errorEl.textContent = 'Merci de compléter votre sélection avant ajout panier.';
            return;
        }

        const payload = {
            variantId: activeOffer.packVariantId,
            quantity: 1,
            properties: buildLineItemProperties(activeOffer, selection)
        };

        track('add_to_cart', { offer: activeOffer.code, selection });

        try {
            const res = await adapter.addToCart(payload);
            track('add_to_cart_success', { offer: activeOffer.code });
            setToast('Pack ajouté au panier.');
            selection = { zoomIds: [], coffretId: null };
            render();
            if (mode === 'drawer') {
                closeDrawer();
            }
            if ((res as { cartLines?: unknown[] }).cartLines) {
                const output = document.querySelector<HTMLElement>('#mock-cart-output');
                if (output) {
                    output.textContent = JSON.stringify((res as { cartLines?: unknown[] }).cartLines, null, 2);
                }
            }
        } catch (error) {
            console.error(error);
            track('add_to_cart_error', { offer: activeOffer.code });
            if (errorEl) errorEl.textContent = 'Impossible d’ajouter au panier pour le moment.';
        }
    };

    const escapeHtml = (value: string) => value.replace(/[&<>"]/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[char] || char);

    const renderOfferForm = () => {
        const shipping = getExpectedShipping(activeOffer.packPrice);
        const disabled = !isSelectionComplete(activeOffer, selection);
        const summaryZooms = selection.zoomIds.length ? selection.zoomIds.join(', ') : '—';
        const summaryCoffret = selection.coffretId || '—';

        return `
            <h2 id="config-title" class="text-2xl font-bold mb-2">${escapeHtml(activeOffer.title)}</h2>
            <p class="mb-4">${escapeHtml(activeOffer.subtitle)}</p>
            <div class="summary-sticky">
                <strong>Votre pack :</strong> Zoom(s) ${escapeHtml(summaryZooms)} ${
                    activeOffer.requiredCoffrets ? `+ Coffret ${escapeHtml(summaryCoffret)}` : ''
                }
            </div>
            <h3 class="font-semibold mb-2">1) Choix du/des Zoom(s)</h3>
            <div class="choices mb-5">
                ${zooms
                    .map(
                        (zoom) => `
                    <button type="button" class="choice-item" data-zoom-id="${zoom.id}">
                        <img src="${zoom.image}" alt="${escapeHtml(zoom.title)}" style="width:100%;height:120px;object-fit:cover;border-radius:.5rem;" />
                        <p class="mt-2 font-semibold">${escapeHtml(zoom.title)}</p>
                    </button>
                `
                    )
                    .join('')}
            </div>

            ${
                activeOffer.requiredCoffrets
                    ? `
                    <h3 class="font-semibold mb-2">2) Choix du Coffret</h3>
                    <div class="choices mb-5">
                        ${coffrets
                            .map(
                                (coffret) => `
                            <button type="button" class="choice-item" data-coffret-id="${coffret.id}">
                                <img src="${coffret.image}" alt="${escapeHtml(coffret.title)}" style="width:100%;height:120px;object-fit:cover;border-radius:.5rem;" />
                                <p class="mt-2 font-semibold">${escapeHtml(coffret.title)}</p>
                            </button>
                        `
                            )
                            .join('')}
                    </div>
                `
                    : ''
            }

            <div class="config-shell">
                <p>Prix pack : <strong>${activeOffer.packPrice} €</strong> ${activeOffer.compareAtPrice ? `<s>${activeOffer.compareAtPrice} €</s>` : ''}</p>
                <p>Livraison attendue : <strong>${formatMoney(shipping)}</strong></p>
                <p>${escapeHtml(activeOffer.promoText)}</p>
                <button type="button" data-add-to-cart class="btn btn-primary mt-3" ${disabled ? 'disabled' : ''}>Ajouter au panier</button>
                <p class="error" data-error></p>
            </div>
        `;
    };

    const wireContainer = (container: HTMLElement) => {
        container.querySelectorAll<HTMLElement>('[data-zoom-id]').forEach((button) =>
            button.addEventListener('click', () => toggleZoom(button.dataset.zoomId || ''))
        );
        container.querySelectorAll<HTMLElement>('[data-coffret-id]').forEach((button) =>
            button.addEventListener('click', () => selectCoffret(button.dataset.coffretId || ''))
        );
        container.querySelector<HTMLElement>('[data-add-to-cart]')?.addEventListener('click', addToCart);
    };

    const render = () => {
        const html = renderOfferForm();
        if (mode === 'drawer' && drawer) {
            drawer.innerHTML = `<button class="btn btn-ghost mb-2" data-close-drawer>Fermer</button>${html}`;
            drawer.querySelector<HTMLElement>('[data-close-drawer]')?.addEventListener('click', closeDrawer);
            wireContainer(drawer);
        }
        if (mode === 'page' && pageShell) {
            pageShell.innerHTML = html;
            wireContainer(pageShell);
        }
    };

    root.querySelectorAll<HTMLElement>('[data-offer-card]').forEach((card) => {
        card.addEventListener('click', () => {
            const offerCode = card.dataset.offerCard || 'starter';
            track('offer_card_click', { code: offerCode });
            if (mode === 'page') {
                const url = new URL(window.location.href);
                url.searchParams.set('offer', offerCode);
                window.location.href = url.toString();
                return;
            }
            openConfig(offerCode);
        });
    });

    backdrop?.addEventListener('click', (event) => {
        if (event.target === backdrop) closeDrawer();
    });

    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && mode === 'drawer') {
            closeDrawer();
        }

        if (event.key === 'Tab' && mode === 'drawer' && drawer?.classList.contains('open')) {
            const focusable = drawer.querySelectorAll<HTMLElement>('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])');
            if (!focusable.length) return;
            const first = focusable[0];
            const last = focusable[focusable.length - 1];
            const current = document.activeElement as HTMLElement;

            if (event.shiftKey && current === first) {
                event.preventDefault();
                last.focus();
            } else if (!event.shiftKey && current === last) {
                event.preventDefault();
                first.focus();
            }
        }
    });

    window.addEventListener('mock-cart-updated', (event) => {
        const detail = (event as CustomEvent).detail;
        const output = document.querySelector<HTMLElement>('#mock-cart-output');
        if (output) {
            output.textContent = JSON.stringify(detail.lines, null, 2);
        }
    });

    render();
}
