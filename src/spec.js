// Google GA4 — pure spec: canonical→GA4 event map + the signals it needs
// (the _ga client_id is REQUIRED by the Measurement Protocol).

export const name = 'google'
export const pixelGlobal = 'gtag'

export const events = {
  page_view: 'page_view',
  view_content: 'view_item',
  search: 'search',
  add_to_cart: 'add_to_cart',
  add_to_wishlist: 'add_to_wishlist',
  begin_checkout: 'begin_checkout',
  add_payment_info: 'add_payment_info',
  purchase: 'purchase',
  lead: 'generate_lead',
  complete_registration: 'sign_up',
  subscribe: 'subscribe',
  contact: 'contact',
}

export const signals = [
  { key: 'ga_client_id', from: 'cookie', name: '_ga', transform: 'ga_cid' },
  // `clickId` marks an id worth remembering past the landing page — see
  // stickyParam in whitebox-pro-adnetworks/browser.
  { key: 'gclid', from: 'url', name: 'gclid', clickId: true },
  // Google sends wbraid/gbraid INSTEAD of gclid when consent or platform limits
  // click-level tracking (web-to-app and iOS respectively). They were arriving
  // and being dropped: on ten days of one deployment's traffic, 11,605 wbraid
  // and 2,479 gbraid values reached the landing page with nothing to collect
  // them, so those campaigns had no attribution path at all.
  { key: 'wbraid', from: 'url', name: 'wbraid', clickId: true },
  { key: 'gbraid', from: 'url', name: 'gbraid', clickId: true },
]

export const eventName = (canonical) =>
  canonical.standard ? (events[canonical.standard] || canonical.standard) : canonical.event
