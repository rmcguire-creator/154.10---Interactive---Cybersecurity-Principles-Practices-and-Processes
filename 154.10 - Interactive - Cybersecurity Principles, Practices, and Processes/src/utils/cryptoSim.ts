// Cryptographic utilities using Web Crypto API and simulation helpers

export async function computeSHA256(text: string): Promise<string> {
  const encoder = new TextEncoder();
  const data = encoder.encode(text);
  const hashBuffer = await crypto.subtle.digest('SHA-256', data);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map((b) => b.toString(16).padStart(2, '0')).join('');
}

export async function computeHMAC(text: string, secretKey: string): Promise<string> {
  const encoder = new TextEncoder();
  const keyData = encoder.encode(secretKey || 'cisco-default-key');
  const messageData = encoder.encode(text);

  try {
    const cryptoKey = await crypto.subtle.importKey(
      'raw',
      keyData,
      { name: 'HMAC', hash: 'SHA-256' },
      false,
      ['sign']
    );
    const signature = await crypto.subtle.sign('HMAC', cryptoKey, messageData);
    const signatureArray = Array.from(new Uint8Array(signature));
    return signatureArray.map((b) => b.toString(16).padStart(2, '0')).join('');
  } catch (e) {
    // Fallback simple hash calculation if subtle fails in odd environments
    return computeSHA256(text + secretKey);
  }
}

// Compute difference in bits between two hex strings
export function calculateHexBitDifference(hex1: string, hex2: string): { diffBits: number; totalBits: number; percentage: number } {
  if (!hex1 || !hex2) return { diffBits: 0, totalBits: 256, percentage: 0 };
  const minLen = Math.min(hex1.length, hex2.length);
  let diffBits = 0;
  
  for (let i = 0; i < minLen; i += 2) {
    const b1 = parseInt(hex1.substr(i, 2), 16) || 0;
    const b2 = parseInt(hex2.substr(i, 2), 16) || 0;
    let xor = b1 ^ b2;
    while (xor > 0) {
      if (xor & 1) diffBits++;
      xor >>= 1;
    }
  }
  const totalBits = (minLen / 2) * 8;
  const percentage = totalBits > 0 ? (diffBits / totalBits) * 100 : 0;
  return { diffBits, totalBits, percentage: Math.round(percentage * 10) / 10 };
}
