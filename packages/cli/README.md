# ApexRN

**Bold interfaces. Brutalist design. Native experiences.**

ApexRN is an open-source, brutalist UI library for React Native and Expo. Build distinctive mobile interfaces with bold typography, hard shadows, expressive motion, and fully customizable components.

[Documentation](https://apexrn.pages.dev) · [GitHub](https://github.com/Blackmonk892/apexrn) · [npm](https://www.npmjs.com/package/apexrn)

![License](https://img.shields.io/badge/license-MIT-green)
![npm](https://img.shields.io/npm/v/apexrn)
![TypeScript](https://img.shields.io/badge/TypeScript-ready-blue)
![Components](https://img.shields.io/badge/components-40-orange)

## Features

- **40 UI components** — from buttons and inputs to drawers, dialogs, carousels, and navigation.
- **Brutalist design language** — bold borders, hard shadows, and distinctive visual hierarchy.
- **Expressive motion** — spring animations, gesture-driven interactions, and haptic feedback.
- **Customizable themes** — Neo and Raw presets with light, dark, and system modes.
- **TypeScript** — typed components and utilities.
- **Source-code ownership** — components live directly inside your application. Customize everything without depending on a runtime UI package.
- **Dependency management** — automatically resolves component dependencies and installs required peer packages.

## Getting started

Inside your Expo project, run:

```bash
npx apexrn init
```

Add your first components:

```bash
npx apexrn add button card dialog
```

Follow the setup instructions printed by the installer to configure `ApexRNProvider` and `GestureHandlerRootView`.

Explore the complete component collection, interactive previews, and usage examples at **[apexrn.pages.dev](https://apexrn.pages.dev)**.

## Components

| Category   | Components                                                                                                              |
| ---------- | ----------------------------------------------------------------------------------------------------------------------- |
| Actions    | Button, Floating Action Button, Chip                                                                                    |
| Inputs     | Input, Textarea, Checkbox, Radio Group, Switch, Slider, Select, Number Input, Input OTP, Date Picker, Search Bar, Label |
| Layout     | Card, Brutal Surface, Separator, Accordion, Carousel                                                                    |
| Navigation | App Bar, Bottom Nav, Tabs, Segmented Control, Drawer                                                                    |
| Overlays   | Dialog, Alert Dialog, Sheet, Dropdown Menu                                                                              |
| Feedback   | Alert, Toast, Toaster, Progress, Skeleton, Empty State                                                                  |
| Display    | Avatar, Badge, Text, Marquee, List Item                                                                                 |

## CLI reference

| Command                             | Description                                            |
| ----------------------------------- | ------------------------------------------------------ |
| `npx apexrn init`                   | Initialize ApexRN and install theme files.             |
| `npx apexrn add button`             | Install a component and its dependencies.              |
| `npx apexrn add --all`              | Install all components.                                |
| `npx apexrn list`                   | Explore available components.                          |
| `npx apexrn diff button`            | Compare your component with the upstream version.      |
| `npx apexrn add button --overwrite` | Replace the named component with its upstream version. |
| `npx apexrn add button --dry-run`   | Preview installation without writing files.            |

## Customization

ApexRN is designed to be yours.

Components are installed as editable TypeScript source files. Modify their appearance, behavior, animations, and implementation directly within your application.

Edit `colors.ts` in your configured library directory to customize design tokens, typography, spacing, borders, and elevation across your interface.

## Requirements

- Node.js 18 or newer.
- An Expo project.
- Components tested against Expo SDK 57 and 58.

Required peer dependencies are installed using `npx expo install` to match your Expo SDK.

## Advanced configuration

- `--registry <url|path>` — use a custom registry.
- `--components-dir <dir>` — configure the component directory during initialization.
- `--lib-dir <dir>` — configure the shared library directory during initialization.
- `--cwd <dir>` — specify the project root.
- `--no-install` — skip automatic peer dependency installation.
- `--force` — reinitialize or bypass the Expo project check.

The official component registry is hosted at `https://apexrn.pages.dev`.

The installer copies executable source code and may install peer dependencies. Only use trusted registries. Use `--dry-run` to inspect planned changes or `--no-install` to review source before installing dependencies.

## Contributing

Issues, feature requests, and contributions are welcome.

Visit the [GitHub repository](https://github.com/Blackmonk892/apexrn) to contribute.

## License

MIT

---

**ApexRN — Give your native interfaces a personality.**
