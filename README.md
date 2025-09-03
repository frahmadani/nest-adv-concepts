

## Schematics

Build schematics generator:
```
cd schematics
npm run build -- --watch
```

Generate code using schematics (dryrun):
```
npx @angular-devkit/schematics-cli ./schematics:configurable-module
```

No dry run:
```
npx @angular-devkit/schematics-cli ./schematics:configurable-module --debug=false
```

