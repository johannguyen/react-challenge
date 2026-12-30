# Jubic Oy | React challenge

This repository contains a starting point and mockup for frontend developers applying to Jubic.

## UI Mockup

![UI Mockup](frontend_challenge_v1.png)


## Documentation
* https://www.typescriptlang.org/
* https://redux.js.org/introduction

## Local development

Use Node.js 24 LTS (or another version supported by the package engine)
and npm. Install with `npm ci`, run `npm start` and open
http://127.0.0.1:8082. The development server binds to loopback only;
the comment app stores its data in Redux and does not use a backend proxy.
To run tests, type checking and lint locally:

```sh
npm test
npm run types
npm run lint
npm run build
```

The production build is written to `build/`. Run `npm run preview`
to serve it locally on the same loopback address.
