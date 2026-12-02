import z from "zod";
import { type ConstantValue, createConstant } from "../values";

export const KeyCode = createConstant("KeyCode", [
	"AltLeft",
	"AltRight",
	"ArrowDown",
	"ArrowLeft",
	"ArrowRight",
	"ArrowUp",
	"Backquote",
	"Backslash",
	"Backspace",
	"BracketLeft",
	"BracketRight",
	"CapsLock",
	"Comma",
	"ContextMenu",
	"ControlLeft",
	"ControlRight",
	"Delete",
	"Digit0",
	"Digit1",
	"Digit2",
	"Digit3",
	"Digit4",
	"Digit5",
	"Digit6",
	"Digit7",
	"Digit8",
	"Digit9",
	"End",
	"Enter",
	"Equal",
	"Escape",
	"F1",
	"F10",
	"F11",
	"F12",
	"F2",
	"F3",
	"F4",
	"F5",
	"F6",
	"F7",
	"F8",
	"F9",
	"Home",
	"Insert",
	"KeyA",
	"KeyB",
	"KeyC",
	"KeyD",
	"KeyE",
	"KeyF",
	"KeyG",
	"KeyH",
	"KeyI",
	"KeyJ",
	"KeyK",
	"KeyL",
	"KeyM",
	"KeyN",
	"KeyO",
	"KeyP",
	"KeyQ",
	"KeyR",
	"KeyS",
	"KeyT",
	"KeyU",
	"KeyV",
	"KeyW",
	"KeyX",
	"KeyY",
	"KeyZ",
	"MetaLeft",
	"MetaRight",
	"Minus",
	"NumLock",
	"Numpad0",
	"Numpad1",
	"Numpad2",
	"Numpad3",
	"Numpad4",
	"Numpad5",
	"Numpad6",
	"Numpad7",
	"Numpad8",
	"Numpad9",
	"NumpadAdd",
	"NumpadDecimal",
	"NumpadDivide",
	"NumpadMultiply",
	"NumpadSubtract",
	"PageDown",
	"PageUp",
	"Pause",
	"Period",
	"PrintScreen",
	"Quote",
	"ScrollLock",
	"Semicolon",
	"ShiftLeft",
	"ShiftRight",
	"Slash",
	"Space",
	"Tab",
]);

export type KeyCode = ConstantValue<typeof KeyCode>;

export const keyCodeSchema = z.enum(KeyCode.values);

export const asKeyCode = (value: unknown): KeyCode =>
	keyCodeSchema.parse(value);

export const isKeyCode = (obj: unknown): obj is KeyCode =>
	keyCodeSchema.safeParse(obj).success;

export const AltLeft = "AltLeft" as const satisfies KeyCode;
export const AltRight = "AltRight" as const satisfies KeyCode;
export const ArrowDown = "ArrowDown" as const satisfies KeyCode;
export const ArrowLeft = "ArrowLeft" as const satisfies KeyCode;
export const ArrowRight = "ArrowRight" as const satisfies KeyCode;
export const ArrowUp = "ArrowUp" as const satisfies KeyCode;
export const Backquote = "Backquote" as const satisfies KeyCode;
export const Backslash = "Backslash" as const satisfies KeyCode;
export const Backspace = "Backspace" as const satisfies KeyCode;
export const BracketLeft = "BracketLeft" as const satisfies KeyCode;
export const BracketRight = "BracketRight" as const satisfies KeyCode;
export const CapsLock = "CapsLock" as const satisfies KeyCode;
export const Comma = "Comma" as const satisfies KeyCode;
export const ContextMenu = "ContextMenu" as const satisfies KeyCode;
export const ControlLeft = "ControlLeft" as const satisfies KeyCode;
export const ControlRight = "ControlRight" as const satisfies KeyCode;
export const Delete = "Delete" as const satisfies KeyCode;
export const Digit0 = "Digit0" as const satisfies KeyCode;
export const Digit1 = "Digit1" as const satisfies KeyCode;
export const Digit2 = "Digit2" as const satisfies KeyCode;
export const Digit3 = "Digit3" as const satisfies KeyCode;
export const Digit4 = "Digit4" as const satisfies KeyCode;
export const Digit5 = "Digit5" as const satisfies KeyCode;
export const Digit6 = "Digit6" as const satisfies KeyCode;
export const Digit7 = "Digit7" as const satisfies KeyCode;
export const Digit8 = "Digit8" as const satisfies KeyCode;
export const Digit9 = "Digit9" as const satisfies KeyCode;
export const End = "End" as const satisfies KeyCode;
export const Enter = "Enter" as const satisfies KeyCode;
export const Equal = "Equal" as const satisfies KeyCode;
export const Escape = "Escape" as const satisfies KeyCode;
export const F1 = "F1" as const satisfies KeyCode;
export const F10 = "F10" as const satisfies KeyCode;
export const F11 = "F11" as const satisfies KeyCode;
export const F12 = "F12" as const satisfies KeyCode;
export const F2 = "F2" as const satisfies KeyCode;
export const F3 = "F3" as const satisfies KeyCode;
export const F4 = "F4" as const satisfies KeyCode;
export const F5 = "F5" as const satisfies KeyCode;
export const F6 = "F6" as const satisfies KeyCode;
export const F7 = "F7" as const satisfies KeyCode;
export const F8 = "F8" as const satisfies KeyCode;
export const F9 = "F9" as const satisfies KeyCode;
export const Home = "Home" as const satisfies KeyCode;
export const Insert = "Insert" as const satisfies KeyCode;
export const KeyA = "KeyA" as const satisfies KeyCode;
export const KeyB = "KeyB" as const satisfies KeyCode;
export const KeyC = "KeyC" as const satisfies KeyCode;
export const KeyD = "KeyD" as const satisfies KeyCode;
export const KeyE = "KeyE" as const satisfies KeyCode;
export const KeyF = "KeyF" as const satisfies KeyCode;
export const KeyG = "KeyG" as const satisfies KeyCode;
export const KeyH = "KeyH" as const satisfies KeyCode;
export const KeyI = "KeyI" as const satisfies KeyCode;
export const KeyJ = "KeyJ" as const satisfies KeyCode;
export const KeyK = "KeyK" as const satisfies KeyCode;
export const KeyL = "KeyL" as const satisfies KeyCode;
export const KeyM = "KeyM" as const satisfies KeyCode;
export const KeyN = "KeyN" as const satisfies KeyCode;
export const KeyO = "KeyO" as const satisfies KeyCode;
export const KeyP = "KeyP" as const satisfies KeyCode;
export const KeyQ = "KeyQ" as const satisfies KeyCode;
export const KeyR = "KeyR" as const satisfies KeyCode;
export const KeyS = "KeyS" as const satisfies KeyCode;
export const KeyT = "KeyT" as const satisfies KeyCode;
export const KeyU = "KeyU" as const satisfies KeyCode;
export const KeyV = "KeyV" as const satisfies KeyCode;
export const KeyW = "KeyW" as const satisfies KeyCode;
export const KeyX = "KeyX" as const satisfies KeyCode;
export const KeyY = "KeyY" as const satisfies KeyCode;
export const KeyZ = "KeyZ" as const satisfies KeyCode;
export const MetaLeft = "MetaLeft" as const satisfies KeyCode;
export const MetaRight = "MetaRight" as const satisfies KeyCode;
export const Minus = "Minus" as const satisfies KeyCode;
export const NumLock = "NumLock" as const satisfies KeyCode;
export const Numpad0 = "Numpad0" as const satisfies KeyCode;
export const Numpad1 = "Numpad1" as const satisfies KeyCode;
export const Numpad2 = "Numpad2" as const satisfies KeyCode;
export const Numpad3 = "Numpad3" as const satisfies KeyCode;
export const Numpad4 = "Numpad4" as const satisfies KeyCode;
export const Numpad5 = "Numpad5" as const satisfies KeyCode;
export const Numpad6 = "Numpad6" as const satisfies KeyCode;
export const Numpad7 = "Numpad7" as const satisfies KeyCode;
export const Numpad8 = "Numpad8" as const satisfies KeyCode;
export const Numpad9 = "Numpad9" as const satisfies KeyCode;
export const NumpadAdd = "NumpadAdd" as const satisfies KeyCode;
export const NumpadDecimal = "NumpadDecimal" as const satisfies KeyCode;
export const NumpadDivide = "NumpadDivide" as const satisfies KeyCode;
export const NumpadMultiply = "NumpadMultiply" as const satisfies KeyCode;
export const NumpadSubtract = "NumpadSubtract" as const satisfies KeyCode;
export const PageDown = "PageDown" as const satisfies KeyCode;
export const PageUp = "PageUp" as const satisfies KeyCode;
export const Pause = "Pause" as const satisfies KeyCode;
export const Period = "Period" as const satisfies KeyCode;
export const PrintScreen = "PrintScreen" as const satisfies KeyCode;
export const Quote = "Quote" as const satisfies KeyCode;
export const ScrollLock = "ScrollLock" as const satisfies KeyCode;
export const Semicolon = "Semicolon" as const satisfies KeyCode;
export const ShiftLeft = "ShiftLeft" as const satisfies KeyCode;
export const ShiftRight = "ShiftRight" as const satisfies KeyCode;
export const Slash = "Slash" as const satisfies KeyCode;
export const Space = "Space" as const satisfies KeyCode;
export const Tab = "Tab" as const satisfies KeyCode;
