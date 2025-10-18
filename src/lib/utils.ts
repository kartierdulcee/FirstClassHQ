export function cn(...inputs: Array<false | null | undefined | string>) {
  return inputs.filter(Boolean).join(" ");
}
