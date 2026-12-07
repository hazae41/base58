export namespace base16 {

  export function encode(data: Uint8Array): string {
    return data.toHex()
  }

  export function decode(text: string): Uint8Array<ArrayBuffer> {
    return Uint8Array.fromHex("0".repeat(text.length % 2) + text)
  }

}