# ForgeTS

> **Production-grade project scaffolding for TypeScript.**

**ForgeTS** is a powerful CLI tool and infrastructure factory designed to accelerate TypeScript development. It provides deterministic, security-first scaffolding for modern applications, handling everything from monorepo structure to strict quality gates.

## 🚀 Key Features

*   **Production-Ready Scaffolding**: Generate full-stack TypeScript applications with best practices baked in.
*   **Security First**: Built-in adherence to NIST 800-53 Rev5 compliance standards (where applicable).
*   **Monorepo Support**: Optimized for managing multiple packages and applications in a single workspace.
*   **Quality Gates**: Pre-configured pipelines for strict type checking, linting, and testing.
*   **AI-Native**: Designed with AI agents in mind, including comprehensive self-documentation (`AGENTS.md`).

## 🛠️ Tech Stack

*   **Runtime**: [Node.js](https://nodejs.org/) (>=20.0.0)
*   **Package Manager**: [pnpm](https://pnpm.io/)
*   **Language**: [TypeScript](https://www.typescriptlang.org/)
*   **Testing**: [Vitest](https://vitest.dev/)
*   **Tooling**: ESLint, Prettier, Husky

## 🏁 Quick Start

To get started with ForgeTS locally:

1.  **Clone the repository**:
    ```bash
    git clone <repository-url>
    cd ForgeTS
    ```

2.  **Install dependencies**:
    ```bash
    pnpm install
    ```

3.  **Build the project**:
    ```bash
    pnpm build
    ```

4.  **Run the CLI** (example):
    ```bash
    # Run the CLI from the package source
    pnpm --filter @forge-ts/cli run start --help
    ```

For detailed instructions, see the [Installation Guide](./docs/install.md) and [First Run Guide](./docs/first-run.md).

## 📚 Documentation

Detailed documentation is available in the [`docs/`](./docs/README.md) directory.

*   [**Installation**](./docs/install.md): Prerequisites and detailed setup steps.
*   [**Setup**](./docs/setup.md): Environment configuration and secrets management.
*   [**Functionality**](./docs/functionality.md): Core features and capabilities.
*   [**Architecture**](./docs/architecture.md): Deep dive into the monorepo structure and components.
*   [**Testing & Coverage**](./docs/testing.md): comprehensive guide to testing strategy and coverage reports.
*   [**Security**](./docs/security.md): Authentication, authorization, and security practices.
*   [**Contributing**](./docs/contributing.md): Guidelines for developers contributing to ForgeTS.

## 🧪 Testing

We use Vitest for unit and integration testing.

```bash
# Run all tests
pnpm test

# Run tests with coverage
pnpm test --coverage
```

See [Testing Documentation](./docs/testing.md) for more details.

## 🤝 Contributing

We welcome contributions! Please see our [Contributing Guide](./docs/contributing.md) for details on how to get started.

## 📄 License

[MIT](LICENSE)
