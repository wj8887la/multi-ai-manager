import { Injectable, InternalServerErrorException } from '@nestjs/common';
import {
  createCipheriv,
  createDecipheriv,
  createHash,
  randomBytes,
  scrypt as scryptCallback,
  timingSafeEqual,
} from 'node:crypto';
type ScryptParameters = { N: number; r: number; p: number; maxmem: number };

const scrypt = (
  password: string,
  salt: Buffer,
  keyLength: number,
  options: ScryptParameters,
): Promise<Buffer> =>
  new Promise((resolve, reject) => {
    scryptCallback(password, salt, keyLength, options, (error, derivedKey) => {
      if (error) reject(error);
      else resolve(derivedKey);
    });
  });
const SCRYPT_N = 1 << 15;
const SCRYPT_R = 8;
const SCRYPT_P = 1;
const KEY_LENGTH = 64;
const MAXMEM = 128 * 1024 * 1024;

export interface EncryptedCredential {
  version: 1;
  algorithm: 'aes-256-gcm';
  keyVersion: number;
  nonce: string;
  tag: string;
  ciphertext: string;
}

@Injectable()
export class SecurityCryptoService {
  async hashPassword(password: string): Promise<string> {
    if (password.length < 12 || password.length > 1024) {
      throw new Error('Password must be between 12 and 1024 characters');
    }
    const salt = randomBytes(16);
    const derived = (await scrypt(password, salt, KEY_LENGTH, {
      N: SCRYPT_N,
      r: SCRYPT_R,
      p: SCRYPT_P,
      maxmem: MAXMEM,
    })) as Buffer;
    return ['scrypt', SCRYPT_N, SCRYPT_R, SCRYPT_P, salt.toString('base64url'), derived.toString('base64url')].join('$');
  }

  async verifyPassword(password: string, encoded: string): Promise<boolean> {
    const parts = encoded.split('$');
    if (parts.length !== 6 || parts[0] !== 'scrypt') return false;
    const [n, r, p] = parts.slice(1, 4).map(Number);
    if (n !== SCRYPT_N || r !== SCRYPT_R || p !== SCRYPT_P) return false;
    try {
      const salt = Buffer.from(parts[4], 'base64url');
      const expected = Buffer.from(parts[5], 'base64url');
      if (salt.length !== 16 || expected.length !== KEY_LENGTH) return false;
      const actual = (await scrypt(password, salt, expected.length, {
        N: n, r, p, maxmem: MAXMEM,
      })) as Buffer;
      return timingSafeEqual(actual, expected);
    } catch {
      return false;
    }
  }

  hashRefreshToken(token: string): string {
    return createHash('sha256').update(token, 'utf8').digest('hex');
  }

  createRefreshToken(): string {
    return randomBytes(48).toString('base64url');
  }

  encryptCredential(plaintext: string, accountId: string, kind: string): EncryptedCredential {
    const key = this.getEncryptionKey();
    const nonce = randomBytes(12);
    const cipher = createCipheriv('aes-256-gcm', key, nonce);
    cipher.setAAD(Buffer.from(`${accountId}:${kind}`, 'utf8'));
    const ciphertext = Buffer.concat([cipher.update(plaintext, 'utf8'), cipher.final()]);
    return {
      version: 1,
      algorithm: 'aes-256-gcm',
      keyVersion: this.getKeyVersion(),
      nonce: nonce.toString('base64'),
      tag: cipher.getAuthTag().toString('base64'),
      ciphertext: ciphertext.toString('base64'),
    };
  }

  decryptCredential(payload: EncryptedCredential, accountId: string, kind: string): string {
    if (payload.version !== 1 || payload.algorithm !== 'aes-256-gcm') {
      throw new Error('Unsupported credential encryption format');
    }
    if (payload.keyVersion !== this.getKeyVersion()) {
      throw new Error('Credential encryption key version mismatch');
    }
    const decipher = createDecipheriv(
      'aes-256-gcm',
      this.getEncryptionKey(),
      Buffer.from(payload.nonce, 'base64'),
    );
    decipher.setAAD(Buffer.from(`${accountId}:${kind}`, 'utf8'));
    decipher.setAuthTag(Buffer.from(payload.tag, 'base64'));
    return Buffer.concat([
      decipher.update(Buffer.from(payload.ciphertext, 'base64')),
      decipher.final(),
    ]).toString('utf8');
  }

  private getKeyVersion(): number {
    const version = Number(process.env.CREDENTIAL_ENCRYPTION_KEY_VERSION ?? '1');
    if (!Number.isSafeInteger(version) || version < 1) {
      throw new InternalServerErrorException('Invalid credential encryption key version');
    }
    return version;
  }

  private getEncryptionKey(): Buffer {
    const encoded = process.env.CREDENTIAL_ENCRYPTION_KEY;
    if (!encoded) {
      throw new InternalServerErrorException('CREDENTIAL_ENCRYPTION_KEY is not configured');
    }
    const key = Buffer.from(encoded, 'base64');
    if (key.length !== 32 || key.toString('base64').replace(/=+$/, '') !== encoded.replace(/=+$/, '')) {
      throw new InternalServerErrorException('CREDENTIAL_ENCRYPTION_KEY must be a base64-encoded 32-byte key');
    }
    return key;
  }
}
