// Minimal typed postMessage protocol between the website (parent) and this
// preview runtime (iframe). Keep this the single source of truth for the
// message shapes both sides use.

import { Platform } from 'react-native';

export type PreviewTheme = 'light' | 'dark' | 'system';

/** parent -> preview: render (or re-render) a named @apexrn/ui export with props. */
export interface RenderMessage {
  type: 'apexrn:render';
  component: string;
  props?: Record<string, unknown>;
  theme?: PreviewTheme;
}

/** parent -> preview: switch colour mode without remounting the tree. */
export interface ThemeMessage {
  type: 'apexrn:theme';
  mode: 'light' | 'dark';
}

/** parent -> preview: switch the token preset. */
export interface PresetMessage {
  type: 'apexrn:preset';
  preset: 'neo' | 'raw';
}

/**
 * parent -> preview: start or stop the showcase's idle self-demo. The loop only runs after an explicit
 * `running: true`, so screenshots and docs embeds never move on their own.
 */
export interface DemoControlMessage {
  type: 'apexrn:demo-control';
  running: boolean;
}

/**
 * parent -> preview: outline the showcase part with this component slug, or clear the outline with null.
 * The landing page never draws over the phone; it asks the phone to mark the part it is naming.
 */
export interface HighlightMessage {
  type: 'apexrn:highlight';
  part: string | null;
}

export type ParentToPreviewMessage = RenderMessage | ThemeMessage | PresetMessage | DemoControlMessage | HighlightMessage;

/** preview -> parent: mounted and listening. */
export interface ReadyMessage {
  type: 'apexrn:ready';
}

/** preview -> parent: content height changed, so the parent can size the iframe. */
export interface ResizeMessage {
  type: 'apexrn:resize';
  height: number;
}

/** preview -> parent: the requested component failed to render. */
export interface ErrorMessage {
  type: 'apexrn:error';
  message: string;
}

/** preview -> parent: the self-demo just acted on this part (a component slug), so the parent can highlight its label. */
export interface DemoStepMessage {
  type: 'apexrn:demo-step';
  part: string;
}

export type PreviewToParentMessage = ReadyMessage | ResizeMessage | ErrorMessage | DemoStepMessage;

// The website, preview and screenshot harness share an origin. An explicitly
// configured origin still supports a separately hosted, trusted parent.
function parentOrigin(): string {
  const configured = process.env.EXPO_PUBLIC_PARENT_ORIGIN;
  return configured && configured !== '*' ? configured : window.location.origin;
}

export function isParentMessage(event: MessageEvent): boolean {
  return window.parent !== window && event.source === window.parent && event.origin === parentOrigin();
}

export function postToParent(message: PreviewToParentMessage): void {
  if (Platform.OS !== 'web' || typeof window === 'undefined' || window.parent === window) return;
  window.parent.postMessage(message, parentOrigin());
}

export function isRenderMessage(data: unknown): data is RenderMessage {
  const d = data as { type?: unknown; component?: unknown; props?: unknown; theme?: unknown } | null;
  return typeof d === 'object' && d !== null && d.type === 'apexrn:render' &&
    typeof d.component === 'string' &&
    (d.props === undefined || (typeof d.props === 'object' && d.props !== null && !Array.isArray(d.props))) &&
    (d.theme === undefined || d.theme === 'light' || d.theme === 'dark' || d.theme === 'system');
}

export function isThemeMessage(data: unknown): data is ThemeMessage {
  const d = data as { type?: unknown; mode?: unknown } | null;
  return typeof d === 'object' && d !== null && d.type === 'apexrn:theme' && (d.mode === 'light' || d.mode === 'dark');
}

export function isPresetMessage(data: unknown): data is PresetMessage {
  const d = data as { type?: unknown; preset?: unknown } | null;
  return typeof d === 'object' && d !== null && d.type === 'apexrn:preset' && (d.preset === 'neo' || d.preset === 'raw');
}

export function isDemoControlMessage(data: unknown): data is DemoControlMessage {
  const d = data as { type?: unknown; running?: unknown } | null;
  return typeof d === 'object' && d !== null && d.type === 'apexrn:demo-control' && typeof d.running === 'boolean';
}

export function isHighlightMessage(data: unknown): data is HighlightMessage {
  const d = data as { type?: unknown; part?: unknown } | null;
  return typeof d === 'object' && d !== null && d.type === 'apexrn:highlight' && (d.part === null || typeof d.part === 'string');
}
