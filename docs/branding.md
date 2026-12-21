# Client branding guide

Apply a client's brand guide, including a shire guide, by editing that project's configuration. Do not copy logo files, colour values, or font files from another project in this repository. Demonstration branding in the examples is fictional and is not a real shire's identity.

The visitor shell reads `branding` and sets CSS variables. Shared modules do not contain a client palette.

## Fields to fill from a brand guide

Copy the values from the guide into `project.config.json`. Leave a field null only where the table says that is allowed.

| Field | What to copy from the guide |
| --- | --- |
| `branding.guide.title` | The guide's title, as printed on the cover or title page. |
| `branding.guide.organisation` | The organisation named in the guide, such as the shire council. |
| `branding.guide.version` | The guide's version, issue date, or edition. Use `null` if the guide has none. |
| `branding.guide.notes` | Where this project's logo and font files came from, and any licence limit the guide states. Use `null` if there is nothing to record. |
| `branding.logoSrc` | A root-relative path, or https URL, for **this** project's logo file. |
| `branding.logoAlt` | The logo's alternative text. Say it is a logo, and name the organisation. |
| `branding.colours.primary` | The guide's primary colour, as a six-digit hex value. |
| `branding.colours.secondary` | The guide's secondary colour. |
| `branding.colours.accent` | The guide's accent or highlight colour. |
| `branding.colours.background` | The page background colour. |
| `branding.colours.surface` | The card or panel colour. |
| `branding.colours.text` | The main text colour. |
| `branding.colours.mutedText` | The secondary text colour. |
| `branding.colours.primaryText` | Text that sits on the primary colour. |
| `branding.colours.focus` | The keyboard focus colour. If the guide has none, keep a high-contrast blue such as `#1F4E79`. |
| `branding.colours.danger` | The error colour. If the guide has none, keep `#8C2F2F`. |
| `branding.typography.headingFamily` | The heading font stack from the guide. |
| `branding.typography.bodyFamily` | The body font stack from the guide. |
| `branding.typography.fontStylesheet` | A root-relative CSS file in this project that loads fonts the guide licenses, or `null` when system font stacks are enough. |
| `branding.radius` | Corner radius from the guide, such as `0.25rem`. If the guide is silent, use `0.5rem`. |

Put the logo file in this project's `public/` directory, for example `public/logo.svg`, and point `logoSrc` at `/logo.svg`. Do not point it at another example's `/examples/.../logo.svg`.

If the guide supplies font files, add them under this project's `public/fonts/` and a stylesheet such as `/fonts/brand.css`. Set `fontStylesheet` to that path. The app loads that stylesheet from the same origin. It does not download fonts from another client's site.

## Mapping area photograph

The top of the mapping area is always a photo-shaped header. It is separate from the logo.

| Field | What to supply |
| --- | --- |
| `map.headerPhoto.status` | `supplied` when a real photograph has been provided and may be published. `missing` when it has not. |
| `map.headerPhoto.src` | Required when status is `supplied`. Root-relative path or https URL of the photograph. |
| `map.headerPhoto.alt` | Required when status is `supplied`. Describe the photograph. |
| `map.headerPhoto.credit` | Required when status is `supplied`. Name the photographer or rights holder. |
| `map.headerPhoto.reason` | Required when status is `missing`. Say why no photograph is available. |

When status is `missing`, the mapping area still shows a photo-shaped header labelled "Photograph not supplied. The real photo is missing." Do not substitute a stock picture or an invented photograph of a place.

Maps stay off until geography is verified. A header photograph does not turn the interactive map on and does not supply coordinates.
