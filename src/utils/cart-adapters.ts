export type AddToCartPayload = {
    variantId: number;
    quantity: number;
    properties: Record<string, string>;
};

export interface CartAdapter {
    addToCart(payload: AddToCartPayload): Promise<unknown>;
}

export class ShopifyAjaxCartAdapter implements CartAdapter {
    async addToCart(payload: AddToCartPayload): Promise<unknown> {
        const response = await fetch('/cart/add.js', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                id: payload.variantId,
                quantity: payload.quantity,
                properties: payload.properties
            })
        });

        if (!response.ok) {
            throw new Error('Erreur Shopify /cart/add.js');
        }

        return response.json();
    }
}

export class MockCartAdapter implements CartAdapter {
    private lines: AddToCartPayload[] = [];

    async addToCart(payload: AddToCartPayload): Promise<unknown> {
        this.lines.push(payload);

        const event = new CustomEvent('mock-cart-updated', {
            detail: {
                count: this.lines.length,
                lines: this.lines
            }
        });

        window.dispatchEvent(event);

        return Promise.resolve({ ok: true, cartLines: this.lines });
    }
}
