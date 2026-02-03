# API Reference

This document outlines the programmatic interfaces available within ForgeTS.

## CLI Command Reference

The primary API is the Command Line Interface.

### `forgets new`
Creates a new project from a template.

**Usage**:
```bash
forgets new <name> [options]
```

**Options**:
-   `--template <id>`: Specify the template to use (e.g., `react-vite`).
-   `--skip-install`: Do not install dependencies after generation.
-   `--dry-run`: Preview files to be generated.

### `forgets help`
Display help information for any command.

**Usage**:
```bash
forgets help [command]
```

## Internal Library API
*Note: This API is currently internal to the monorepo and subject to change.*

### `CoreGenerator`
The core class responsible for scaffolding.

```typescript
import { CoreGenerator } from '@forge-ts/core';

const generator = new CoreGenerator({
  templateDir: './templates/react',
  targetDir: './my-app'
});

await generator.run();
```
