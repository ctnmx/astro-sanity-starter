# Astro Netlify Sanity Starter

![Astro Netlify Sanity Starter](https://assets.stackbit.com/docs/astro-sanity-starter-thumb.jpg)

[Live Demo](https://astro-sanity-starter-demo.netlify.app/)

Netlify Astro and Sanity minimal starter with [visual editing](https://docs.netlify.com/visual-editor/overview/).

| Prerequisites                                                                |
| :--------------------------------------------------------------------------- |
| [Node.js](https://nodejs.org/) v20.+                                         |
| (optional) [nvm](https://github.com/nvm-sh/nvm) for Node version management. |

## Getting Started

Create local project from this repo and run:

```txt
npm install
```

### Sign Into Sanity

If you are not already signed into Sanity via the CLI, install the CLI package and then run the login command.

```txt
npm install -g @sanity/cli
sanity login
```

This will open a browser and walk you through the authentication process.

### Import Content

Once authenticated, you'll be able to create a Sanity project and import content.

```txt
npm run create-project
```

_Note: You may want to sign into Sanity in the browser and rename your project._

Once the project exists and you've set the environment variables, you can import the content.

```txt
npm run import {projectId}
```

Replace `{projectId}` with the project ID output from the previous command.

### Store Sanity Values

Sign into Sanity to create an editor token, navigate to the following address (replace the `SANITY_PROJECT_ID` with your project ID) `https://www.sanity.io/manage/personal/project/SANITY_PROJECT_ID/api#tokens`. Then create `.env` file in you repo, copy & paste the following environment variables into the file and set their values.

```txt
SANITY_PROJECT_ID="..."
SANITY_DATASET="..."
SANITY_TOKEN="..."
```

### Run Sanity Studio

Sanity Studio code exists for this project in the `studio` directory. First, install the dependencies in this directory.

```txt
cd studio
npm install
```

Then create a `.env` file in the `studio` directory with the following environment variables and set their values:

```txt
SANITY_STUDIO_PROJECT_ID="..."
SANITY_STUDIO_DATASET="..."
```

Then run the studio locally.

```txt
sanity dev
```

If you want to see the content, you can open your browser and navigate to localhost:3333.

### Start Development Server

Then you can run the Astro.js development server in root directory:

```txt
npm run dev
```

Install Netlify Visual Editor CLI:

```txt
npm install -g @stackbit/cli
```

And the Stackbit development server.

```txt
stackbit dev
```

This outputs your own Netlify Visual Editor URL. Open this, register or sign in, and you will be directed to Netlify Visual Editor for your new project.

## Next Steps

Here are a few suggestions on what to do next if you're new to Netlify Visual Editor:

- Learn [how Netlify Visual Editor works](https://docs.netlify.com/visual-editor/concepts/how-visual-editor-works/)
- Check [Netlify Visual Editor reference documentation](https://visual-editor-reference.netlify.com/)

## Support

If you get stuck along the way, get help in our [support forums](https://answers.netlify.com/).

## MVP “Produit spécial” (packs randonnée)

### Accès

- Mode drawer (par défaut): `/produit-special`
- Mode page dédiée (flag): `/produit-special?mode=page`
- Route dédiée configurateur page: `/produit-special/configurateur?offer=starter`

### Lancer le MVP

```bash
npm run dev
```

Puis ouvrez une des URL ci-dessus.

### Où modifier les données

- Produits Zooms/Coffrets, offres, images, prix, textes promo, variant IDs: `src/data/special-product-data.ts`
- Règles de livraison et logique de validation/sélection: `src/utils/special-product.ts`
- Adaptateurs panier (`MockCartAdapter` et `ShopifyAjaxCartAdapter`): `src/utils/cart-adapters.ts`

### Brancher au vrai panier Shopify

Le code utilise une interface `addToCart(payload)` commune.

- En mode Shopify, l’adapter `ShopifyAjaxCartAdapter` poste sur `POST /cart/add.js` avec:
  - `id`: le variant ID du pack
  - `quantity`: 1
  - `properties`: `offer_code`, `zoom_1`, `zoom_2`, `coffret`, etc.
- Par défaut, le projet est prêt en mock out-of-the-box (`MockCartAdapter`) et affiche les lignes ajoutées à l’écran.
- Pour basculer côté front sur Shopify:

```js
window.CART_ADAPTER = 'shopify';
```

à définir avant l’initialisation du script du configurateur.
