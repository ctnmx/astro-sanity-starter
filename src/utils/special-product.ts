import type { Offer } from '@data/special-product-data';

export const DELIVERY_BRACKETS = [
    { min: 0, max: 27.99, price: 3.9 },
    { min: 28, max: 54.99, price: 2.9 },
    { min: 55, max: 74.99, price: 1.9 },
    { min: 75, max: Number.POSITIVE_INFINITY, price: 0 }
];

export type ConfigSelection = {
    zoomIds: string[];
    coffretId: string | null;
};

export function getExpectedShipping(price: number): number {
    const bracket = DELIVERY_BRACKETS.find((item) => price >= item.min && price <= item.max);
    return bracket?.price ?? 0;
}

export function formatMoney(value: number): string {
    if (value === 0) {
        return 'Offerte';
    }
    return `${value.toFixed(2).replace('.', ',')} €`;
}

export function isSelectionComplete(offer: Offer, selection: ConfigSelection): boolean {
    return selection.zoomIds.length >= offer.requiredZooms && (offer.requiredCoffrets === 0 || Boolean(selection.coffretId));
}

export function buildLineItemProperties(offer: Offer, selection: ConfigSelection): Record<string, string> {
    const properties: Record<string, string> = {
        offer_code: offer.code,
        offer_title: offer.title
    };

    selection.zoomIds.forEach((zoomId, index) => {
        properties[`zoom_${index + 1}`] = zoomId;
    });

    if (selection.coffretId) {
        properties.coffret = selection.coffretId;
    }

    return properties;
}
