# First Run Guide

This guide will help you run the ForgeTS CLI locally for development or testing purposes.

## The "Golden Path"

After [Installation](./install.md) and [Setup](./setup.md), follow these steps to verify the CLI functionality.

1.  **Build the Project**

    Ensure the latest code is compiled.

    ```bash
    pnpm build
    ```

2.  **Run the CLI Help Command**

    You can execute the CLI directly via `pnpm` from the root:

    ```bash
    pnpm --filter @forge-ts/cli start --help
    ```

    Or navigate to the package:

    ```bash
    cd packages/cli
    pnpm start --help
    ```

    You should see the help output listing available commands and options.

3.  **Test Scaffolding (Example)**

    To test the generator, you can run the scaffold command.
    *Note: Being a scaffolding tool, this will generate files. It is recommended to run this in a temporary directory or clean up afterwards.*

    ```bash
    # (Assuming a 'new' or 'init' command exists - adjust based on actual CLI implementation)
    pnpm --filter @forge-ts/cli start new my-test-project
    ```

## Development Workflow

When developing new features for the CLI:

1.  Start the build in watch mode (if available) or rebuild manually after changes.
    ```bash
    pnpm --filter @forge-ts/cli run build --watch
    ```
2.  Test your changes immediately by running the CLI against a test folder.

## Troubleshooting First Run

*   **"Command not found"**: Ensure dependencies are installed (`pnpm install`) and the project is built (`pnpm build`).
*   **Permission errors**: Check file permissions, though `pnpm` usually handles this.
