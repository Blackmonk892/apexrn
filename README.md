# ApexRN

Brutalist UI components for React Native and Expo.

ApexRN gives mobile apps a bold visual language: thick borders, hard offset shadows, sharp corners, high-contrast colors, and expressive interactions. Components are copied into your project, so you own the source and can change anything.

<img width="1366" height="627" alt="screenshot-2026-12-29-004258" src="https://github.com/user-attachments/assets/81bd62c1-44bf-4727-b6f2-13a6ff2bffa0" />


<img width="1366" height="627" alt="screenshot-2026-12-29-004247" src="https://github.com/user-attachments/assets/6d2a78af-6336-4a22-b000-c78dd1ac0992" />


## Why ApexRN

- 40 React Native components and primitives
- Expo-first workflow for Android and iOS
- TypeScript-friendly APIs
- Theme tokens with light and dark modes
- Accessible defaults and platform-aware behavior
- No runtime UI dependency after components are copied

## Installation

ApexRN works like shadcn/ui: the CLI copies the components you choose into your app.

```bash
npx apexrn init
npx apexrn add button card dialog
npx apexrn add --all
```

Existing files are not overwritten unless you explicitly pass `--overwrite`. Requirements: an Expo project, Node.js 18+, and Expo SDK 57 or 58.

Useful commands:

```bash
npx apexrn list
npx apexrn diff button
npx apexrn add button --overwrite
```

See the [CLI documentation](packages/cli/README.md) for advanced options.

## Usage

Initialize the provider near the root of your app:

```tsx
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { ApexRNProvider } from "./components/apexrn/theme";

export default function App() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <ApexRNProvider defaultMode="system">{/* your app */}</ApexRNProvider>
    </GestureHandlerRootView>
  );
}
```

Then import the components you added:

```tsx
import { Button, Card, CardTitle } from "./components/apexrn";

export function Example() {
  return (
    <Card>
      <CardTitle>Welcome</CardTitle>
      <Button onPress={() => console.log("Pressed")}>Continue</Button>
    </Card>
  );
}
```

See the [component documentation](docs/components.md) for props and examples.

## Theming

ApexRN uses editable design tokens. Customize colors, typography, spacing, borders, shadows, and motion in the generated theme files. The repository includes `neo` and `raw` presets, each with light and dark modes.

## Repository layout

```text
packages/ui       React Native component source
packages/cli      npx apexrn CLI
registry           Component metadata and registry scripts
website            Documentation website
preview            Interactive Expo web preview
demo               Example application
```

## Development

```bash
cd website
npm install
npm run dev
```

Open `http://localhost:3000` in a browser.

## Project status

ApexRN is in active development. Android and Expo workflows are the primary supported targets. The website preview uses a web build for demonstration; web is not currently a supported production target for the components.

See [CHANGELOG.md](CHANGELOG.md) for release notes and known limitations.

## Contributing

Bug reports, documentation improvements, component ideas, and code contributions are welcome. Read [CONTRIBUTING.md](CONTRIBUTING.md) before opening a pull request.

## License

MIT
