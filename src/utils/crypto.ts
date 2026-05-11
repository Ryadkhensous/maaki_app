/**
 * Security Utility for Maaaki App
 * Implements AES-256-GCM Encryption as per specifications
 */

export async function generateKey(password: string, salt: Uint8Array): Promise<CryptoKey> {
  const encoder = new TextEncoder();
  const baseKey = await crypto.subtle.importKey(
    'raw',
    encoder.encode(password),
    'PBKDF2',
    false,
    ['deriveKey']
  );

  return crypto.subtle.deriveKey(
    {
      name: 'PBKDF2',
      salt,
      iterations: 100000,
      hash: 'SHA-256',
    },
    baseKey,
    { name: 'AES-GCM', length: 256 },
    true,
    ['encrypt', 'decrypt']
  );
}

export async function encrypt(text: string, key: CryptoKey): Promise<string> {
  const encoder = new TextEncoder();
  const data = encoder.encode(text);
  const iv = crypto.getRandomValues(new Uint8Array(12));
  
  const encrypted = await crypto.subtle.encrypt(
    {
      name: 'AES-GCM',
      iv: iv
    },
    key,
    data
  );

  const encryptedArray = new Uint8Array(encrypted);
  // AES-GCM in WebCrypto puts the tag at the end of the ciphertext
  const tagLength = 16;
  const ciphertext = encryptedArray.slice(0, -tagLength);
  const tag = encryptedArray.slice(-tagLength);

  const ivHex = Array.from(iv).map(b => b.toString(16).padStart(2, '0')).join('');
  const ciphertextHex = Array.from(ciphertext).map(b => b.toString(16).padStart(2, '0')).join('');
  const tagHex = Array.from(tag).map(b => b.toString(16).padStart(2, '0')).join('');

  return `${ivHex}:${ciphertextHex}:${tagHex}`;
}

export async function decrypt(encryptedData: string, key: CryptoKey): Promise<string> {
  const [ivHex, ciphertextHex, tagHex] = encryptedData.split(':');
  
  const iv = new Uint8Array(ivHex.match(/.{1,2}/g)!.map(byte => parseInt(byte, 16)));
  const ciphertext = new Uint8Array(ciphertextHex.match(/.{1,2}/g)!.map(byte => parseInt(byte, 16)));
  const tag = new Uint8Array(tagHex.match(/.{1,2}/g)!.map(byte => parseInt(byte, 16)));

  const combined = new Uint8Array(ciphertext.length + tag.length);
  combined.set(ciphertext);
  combined.set(tag, ciphertext.length);

  const decrypted = await crypto.subtle.decrypt(
    {
      name: 'AES-GCM',
      iv: iv
    },
    key,
    combined
  );

  return new TextDecoder().decode(decrypted);
}
