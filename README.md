# bng-app-frontend

**Demo only.** This is BNG's webapp ([`packages/webapp`](https://github.com/DEFRA/bng-service-migration/tree/ded70cbc/packages/webapp) in `bng-service-migration`), copied in more or less as it is so it can run on CDP for a demo. After the demo, `main` goes back to the CDP frontend template. The plan is `POC/frontend-plan.md` in `bng-service-adrs`.

The webapp's tests and test data are left out: they only run from BNG's root Jest set-up.

## Running it

```bash
npm ci
npm run build   # Sass and webpack, into public/ (.npmrc turns off install scripts, so npm ci doesn't build)
npm start
```

Or build the Docker image: `docker build -t bng-app-frontend .`

Settings come from environment variables: see [`src/utils/config.js`](src/utils/config.js) and the webapp's [README](https://github.com/DEFRA/bng-service-migration/blob/ded70cbc/packages/webapp/README.md).

## Licence

THIS INFORMATION IS LICENSED UNDER THE CONDITIONS OF THE OPEN GOVERNMENT LICENCE found at:

<http://www.nationalarchives.gov.uk/doc/open-government-licence/version/3>
