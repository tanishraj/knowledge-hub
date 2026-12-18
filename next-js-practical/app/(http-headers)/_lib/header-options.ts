export const frameOptions = [
  ["DENY", "Reject all framing.", "Includes same-origin frames."],
  ["SAMEORIGIN", "Require every ancestor frame to share this origin.", "Origin means scheme, host, and port."],
  ["ALLOW-FROM <origin>", "Legacy single-origin framing rule.", "Obsolete; modern browsers ignore it. Use CSP frame-ancestors."],
  ["Header omitted", "No framing restriction from this header.", "CSP frame-ancestors can still restrict embedding; ALLOWALL is not a valid value."],
];

export const contentTypeOptions = [
  ["nosniff", "Respect the declared Content-Type; reject scripts/styles with an incompatible MIME type.", "The only defined value. Serve the correct Content-Type too."],
  ["Header omitted", "No nosniff protection; MIME sniffing may occur.", "Omission is not a header value. Values such as false or off are not defined."],
];

export const corsOptions = [
  ["*", "Allow any origin to read a response without credentials.", "Cannot be used with credentials: include."],
  ["https://shop.example.com", "Allow one exact origin.", "No path or trailing slash. Credentialed reads also require Access-Control-Allow-Credentials: true."],
  ["null", "Allow opaque origins, including sandboxed documents.", "Avoid: unrelated and hostile documents can share this origin value."],
  ["Header omitted", "Do not permit cross-origin JavaScript reads through CORS.", "Same-origin reads still work; this is not authentication."],
];

export const cacheResponseOptions = [
  ["max-age=N", "Fresh for N seconds.", "Age already spent in another cache counts."],
  ["s-maxage=N", "Shared-cache freshness lifetime.", "Overrides max-age for shared caches; browsers ignore it."],
  ["no-cache", "Validate before reuse.", "Storage is allowed."],
  ['no-cache="X-Example"', "Validate named fields before reuse.", "Qualified form; limited support."],
  ["no-store", "Do not store this response.", "Does not purge older stored responses."],
  ["private", "Exclude shared caches.", "Private caches may store it."],
  ['private="X-Example"', "Exclude named fields from shared storage.", "Qualified form; limited support."],
  ["public", "Permit shared storage.", "Other caching rules still apply."],
  ["must-revalidate", "Validate stale responses before reuse.", "Otherwise fail instead of serving stale."],
  ["proxy-revalidate", "Shared caches must validate stale responses.", "Private caches are unaffected."],
  ["must-understand", "Require cache support for the status semantics.", "Pair with no-store as a fallback."],
  ["no-transform", "Prohibit intermediary transformations.", "For example, image recompression."],
  ["immutable", "Content stays unchanged while fresh.", "Useful for versioned asset URLs."],
  ["stale-while-revalidate=N", "Allow stale reuse during background refresh.", "N seconds beyond freshness."],
  ["stale-if-error=N", "Allow stale reuse on eligible errors.", "N seconds beyond freshness; support varies."],
];

export const cacheRequestOptions = [
  ["max-age=N", "Accept a response at most N seconds old."],
  ["max-stale[=N]", "Accept stale content, optionally up to N seconds stale."],
  ["min-fresh=N", "Require at least N more seconds of freshness."],
  ["no-cache", "Require validation before cache reuse."],
  ["no-store", "Do not store this exchange."],
  ["no-transform", "Do not transform this exchange."],
  ["only-if-cached", "Use a stored response or fail; do not contact the origin."],
  ["stale-if-error=N", "Accept stale content on eligible errors, within N seconds."],
];

export const permissionsOptions = [
  ["camera=()", "Disable this feature.", "Applies to this document and its descendants."],
  ["camera=(self)", "Allow this origin.", "Does not allow cross-origin frames."],
  ["camera=*", "Make all origins eligible, subject to inheritance.", "Iframe delegation and user permission can still be required."],
  ['camera=("https://video.example.com")', "Allow a named origin.", "Quote origins; cross-origin iframes also need delegation."],
  ['camera=(self "https://video.example.com")', "Combine self and named origins.", "Separate origins with spaces and directives with commas."],
  ['camera=("https://*.example.com")', "Match subdomains where supported.", "Does not include the bare example.com origin."],
  ['camera=("https://video.example.com:*")', "Match ports where supported.", "Draft syntax; browser support varies."],
  ["camera=();report-to=policy", "Name a violation reporting endpoint.", "Requires Reporting-Endpoints; support varies."],
  ["Directive omitted", "Use its default and inherited policy.", "Defaults vary by feature. iframe allow uses separate syntax, including src."],
];

export const referrerOptions = [
  ["no-referrer", "None", "None", "None"],
  ["no-referrer-when-downgrade", "Full URL", "Full URL", "None"],
  ["origin", "Origin only", "Origin only", "Origin only"],
  ["origin-when-cross-origin", "Full URL", "Origin only", "Origin only"],
  ["same-origin", "Full URL", "None", "None"],
  ["strict-origin", "Origin only", "Origin only", "None"],
  ["strict-origin-when-cross-origin", "Full URL", "Origin only", "None"],
  ["unsafe-url", "Full URL", "Full URL", "Full URL"],
];
