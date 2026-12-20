# API v1

Base URL: `/api/v1`

## Endpoints currently implemented

### GET /movies
Returns a paginated movie catalog.

Query parameters:
- `page`: page number, default 1.
- `limit`: items per page, default 20, maximum 100.
- `q`: optional title search.

### GET /series
Returns a paginated series catalog with the same query parameters.

### GET /api/health
Returns service status and whether a database URL is configured.

### GET /api/docs
Returns the initial OpenAPI 3.1 document as JSON.

## Not yet enabled
Protected source resolution, embed playback URLs, API-key issuance, user authentication, domain allowlists, rate limiting, channel endpoints and partner adapters must be implemented and tested before production. Do not expose provider URLs until authorization and access controls are in place.

All playback sources must be owned, licensed, or otherwise authorized for distribution.
