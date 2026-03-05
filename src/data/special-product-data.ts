export type CatalogItem = {
    id: string;
    handle: string;
    title: string;
    image: string;
    price?: number;
};

export type Offer = {
    code: string;
    title: string;
    subtitle: string;
    cardTitle: string;
    cardDescription: string;
    image: string;
    requiredZooms: number;
    requiredCoffrets: number;
    packPrice: number;
    compareAtPrice?: number;
    promoText: string;
    packVariantId: number;
};

export const ZOOMS: CatalogItem[] = [
    { id: 'zoom-auvergne', handle: 'zoom-auvergne', title: 'Zoom Auvergne', image: 'https://placehold.co/640x420?text=Zoom+Auvergne', price: 16 },
    { id: 'zoom-ecrin', handle: 'zoom-ecrin', title: 'Zoom Écrin', image: 'https://placehold.co/640x420?text=Zoom+Ecrin', price: 16 },
    {
        id: 'zoom-bretagne-velo',
        handle: 'zoom-bretagne-velo',
        title: 'Zoom Bretagne à vélo',
        image: 'https://placehold.co/640x420?text=Zoom+Bretagne+velo',
        price: 16
    }
];

export const COFFRETS: CatalogItem[] = [
    { id: 'coffret-france', handle: 'coffret-france', title: 'Coffrets France', image: 'https://placehold.co/640x420?text=Coffrets+France' },
    { id: 'coffret-europe', handle: 'coffret-europe', title: 'Coffrets Europe', image: 'https://placehold.co/640x420?text=Coffrets+Europe' },
    {
        id: 'coffret-velo-france',
        handle: 'coffret-velo-france',
        title: 'Coffrets Vélo France',
        image: 'https://placehold.co/640x420?text=Coffrets+Velo+France'
    },
    {
        id: 'coffret-ile-de-france',
        handle: 'coffret-ile-de-france',
        title: 'Coffrets Île-de-France',
        image: 'https://placehold.co/640x420?text=Coffrets+Ile+de+France'
    }
];

export const OFFERS: Offer[] = [
    {
        code: 'zoom-solo',
        title: 'Zoom seul',
        subtitle: '1 Zoom au choix',
        cardTitle: 'Zoom seul',
        cardDescription: 'Composez un achat rapide avec un Zoom au choix.',
        image: 'https://placehold.co/800x450?text=Zoom+Seul',
        requiredZooms: 1,
        requiredCoffrets: 0,
        packPrice: 16,
        promoText: 'Prix standard',
        packVariantId: 111
    },
    {
        code: 'starter',
        title: 'Starter',
        subtitle: '1 Coffret + 1 Zoom',
        cardTitle: 'Pack Zoom + Coffret',
        cardDescription: 'Parfait pour démarrer : 1 coffret + 1 zoom.',
        image: 'https://placehold.co/800x450?text=Starter',
        requiredZooms: 1,
        requiredCoffrets: 1,
        packPrice: 55,
        promoText: 'Réduction 2€',
        packVariantId: 222
    },
    {
        code: 'explorer',
        title: 'Explorer',
        subtitle: '1 Coffret + 2 Zooms',
        cardTitle: '2 Zoom + Coffret',
        cardDescription: 'Deux zooms + un coffret pour préparer plus d’itinéraires.',
        image: 'https://placehold.co/800x450?text=Explorer',
        requiredZooms: 2,
        requiredCoffrets: 1,
        packPrice: 68,
        compareAtPrice: 70,
        promoText: 'Réduction 4€ au total',
        packVariantId: 333
    },
    {
        code: 'aventure',
        title: 'Aventure',
        subtitle: '1 Coffret + 3 Zooms',
        cardTitle: 'Aventure',
        cardDescription: 'Pour les grands projets : 3 zooms + 1 coffret.',
        image: 'https://placehold.co/800x450?text=Aventure',
        requiredZooms: 3,
        requiredCoffrets: 1,
        packPrice: 82,
        compareAtPrice: 85,
        promoText: 'Réduction 6,9€ au total',
        packVariantId: 444
    },
    {
        code: 'extension-2-zooms',
        title: 'Extension 2 Zooms',
        subtitle: '2 Zooms',
        cardTitle: 'Extension 2 Zooms',
        cardDescription: 'Ajoutez 2 zooms à prix réduit.',
        image: 'https://placehold.co/800x450?text=Extension+2+Zooms',
        requiredZooms: 2,
        requiredCoffrets: 0,
        packPrice: 30,
        promoText: 'Réduction 1€',
        packVariantId: 555
    },
    {
        code: 'extension-3-zooms',
        title: 'Extension 3 Zooms',
        subtitle: '3 Zooms',
        cardTitle: 'Extension 3 Zooms',
        cardDescription: 'Ajoutez 3 zooms à prix réduit.',
        image: 'https://placehold.co/800x450?text=Extension+3+Zooms',
        requiredZooms: 3,
        requiredCoffrets: 0,
        packPrice: 43,
        promoText: 'Réduction 3€',
        packVariantId: 666
    }
];
