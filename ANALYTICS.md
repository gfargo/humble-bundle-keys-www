# Analytics

The site uses [Vercel Web Analytics](https://vercel.com/docs/analytics) for
page views and referrers, [Speed Insights](https://vercel.com/docs/speed-insights)
for Core Web Vitals, and the custom events below. All of them are cookieless
and anonymous. Nothing typed into the page leaves it, except the sample-search
query described below.

Custom events need the project on a **Pro** (or Enterprise) plan. On Pro each
event keeps two custom properties, so no event here has more than two. In
development the events are logged to the browser console instead of being
sent.

## Events

`location` is the page area an action happened in: the nearest `[data-track]`
section (`desktop`, `search`, `features`, `how-it-works`, `docs`, `install`),
`header`, `footer`, `not-found`, or `page`.

| Event | Properties | Sent when |
|---|---|---|
| `cta_click` | `location`, `variant` | A call to action: hero "Get the app" (`desktop-app`) and "or use the command line" (`command-line`), nav Install (`install`), the install section's desktop link, the 404 page's home button (`home`). |
| `desktop_download` | `platform` (`macos`/`windows`/`linux`), `location` | A download card in the desktop section. |
| `install_copy` | `method` (`uv`/`pip`/`pipx`), `location` | The install section's copy button. |
| `install_tab_switch` | `method` | A package manager tab. |
| `text_copy` | `location`, `kind` (`command`/`terminal`/`text`) | Text copied by hand. `command` is a copy from code that starts with a command (`humble-bundle-keys`, `uv`, `pip`...), `terminal` is other code or output, `text` is prose. |
| `nav_click` | `target` (section id, or `top`), `menu` (`desktop`/`mobile`) | A header link. |
| `mobile_menu` | `action` (`open`/`close`) | The phone menu button. |
| `docs_link_click` | `section`, `page` | A wiki page in the docs section. |
| `outbound_click` | `url` (host + path, no query), `location` | Any other link to another site (GitHub, PyPI, the wiki, the changelog...). |
| `sample_search` | `query`, `results` | A typed search in the sample-CSV box, 1.2 s after typing stops. The query is trimmed, lower-cased and cut to 40 characters. The box searches a fixed sample, not anyone's library. |
| `sample_search_example` | `example` | A "Try another" example. |
| `stage_view` | `stage`, `via` (`button`/`slider`) | "How it works": the stage a reader settles on (0.7 s), so a slider drag counts once. |
| `section_view` | `section` | A `[data-track]` section, the first time a quarter of it is on screen. |
| `scroll_depth` | `percent` (25/50/75/100) | Once per mark per page view. |
| `engaged` | `seconds` (30/60/120/300) | Time with the tab visible, once per mark per page view. |
| `not_found` | `path` | A 404 page view. |

## Adding one

1. Add the event and its properties (two at most) to `Events` in
   `src/lib/analytics.ts`.
2. For a click, put `data-event="name"` and `data-event-<prop>="value"` on the
   element. `<Tracker>` (mounted in the layout) sends it and adds `location`
   if there's room. This works in server components. For anything else, call
   `trackEvent("name", {...})` from a client component.
3. Add a row to the table above.

Links to other sites need nothing: `<Tracker>` sends `outbound_click`. An
element with `data-event` sends only its own event, never `outbound_click`
as well.

## Reading the data

Vercel dashboard → the project → **Analytics** → **Events**, or the Web
Analytics API (`/v1/query/web-analytics/events/aggregate`, grouped by
`eventData/<property>`). Useful breakdowns:

- Downloads by platform: `desktop_download` by `eventData/platform`.
- App vs command line: `cta_click` by `eventData/variant`, next to
  `desktop_download` against `install_copy` plus `text_copy` with `kind=command`.
- What people look for: `sample_search` by `eventData/query`.
- Drop-off: `section_view` by `eventData/section`, and `scroll_depth`.
