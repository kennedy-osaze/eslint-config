# @kennedy-osaze/eslint-config

Shared [Eslint](https://eslint.org/) configuration for [Typescript](https://www.typescriptlang.org/) Projects. Supports eslint version 9 and above

## Install

Install the package using pnpm (npm or yarn)

```bash
pnpm add --save-dev @kennedy-osaze/eslint-config
```

## Usage

Example of configuration:

```javascript
import config from "@kennedy-osaze/eslint-config";

export default [
    ...config,
    {
        rules: {
            ...
        }
    }
];
```

## Run Eslint

Run the eslint in the terminal:

```bash
npx eslint . --ext .js,.ts
```
