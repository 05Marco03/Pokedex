
export default {
  bootstrap: () => import('./main.server.mjs').then(m => m.default),
  inlineCriticalCss: true,
  baseHref: '/PokedexAPI/',
  locale: undefined,
  routes: [
  {
    "renderMode": 2,
    "redirectTo": "/PokedexAPI/pokedex",
    "route": "/PokedexAPI"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-VCOT3VKN.js"
    ],
    "route": "/PokedexAPI/pokedex"
  }
],
  entryPointToBrowserMapping: undefined,
  assets: {
    'index.csr.html': {size: 715, hash: 'f2f2246b4cd6ade49dba8ed6b07f0d8e7fc13b489629ecd927466d80d9a8691e', text: () => import('./assets-chunks/index_csr_html.mjs').then(m => m.default)},
    'index.server.html': {size: 1067, hash: 'c290a81b543cdc6f02f2a8b2467821aebd26eda56f4e4dfbd6c36f4dc3337acb', text: () => import('./assets-chunks/index_server_html.mjs').then(m => m.default)},
    'pokedex/index.html': {size: 133479, hash: 'f9ddc6debdda4794a366e9a4ffdff90095059ad40cd393fb28cb65985dbe6a6b', text: () => import('./assets-chunks/pokedex_index_html.mjs').then(m => m.default)},
    'styles-O43HM2GX.css': {size: 37, hash: 'I6+uRiZIKy4', text: () => import('./assets-chunks/styles-O43HM2GX_css.mjs').then(m => m.default)}
  },
};
