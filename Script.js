// RSA Educational Demo - JavaScript
// Current RSA Key Parameters (initialized to defaults)
let rsaKey = {
    p: 67n,
    q: 71n,
    n: 4757n,
    phi: 4620n,
    e: 17n,
    d: 3533n
};

// Mathematical Helper Functions
/**
 * Fast modular exponentiation using square-and-multiply algorithm
 * Computes (base^exp) mod mod using BigInt
 */
function powMod(base, exp, mod) {
    if (mod === 1n) return 0n;
    let result = 1n;
    base = ((base % mod) + mod) % mod; // Handle negative base
    while (exp > 0n) {
        if (exp % 2n === 1n) {
            result = (result * base) % mod;
        }
        exp = exp / 2n;
        base = (base * base) % mod;
    }
    return result;
}

/**
 * Greatest Common Divisor using Euclidean algorithm
 */
function gcd(a, b) {
    a = a < 0n ? -a : a;
    b = b < 0n ? -b : b;
    while (b !== 0n) {
        const temp = b;
        b = a % b;
        a = temp;
    }
    return a;
}

/**
 * Extended Euclidean Algorithm
 * Returns [gcd, x, y] such that a*x + b*y = gcd
 */
function extendedGcd(a, b) {
    if (b === 0n) {
        return [a, 1n, 0n];
    }
    const [g, x1, y1] = extendedGcd(b, a % b);
    const x = y1;
    const y = x1 - (a / b) * y1;
    return [g, x, y];
}

/**
 * Compute modular inverse of a mod m
 * Returns null if inverse doesn't exist
 */
function modInverse(a, m) {
    const [g, x] = extendedGcd(a, m);
    if (g !== 1n) {
        return null; // Inverse doesn't exist
    }
    return ((x % m) + m) % m;
}

/**
 * Check if a number is prime using trial division
 * Works well for small numbers in this educational context
 */
function isPrime(n) {
    if (n < 2n) return false;
    if (n === 2n) return true;
    if (n % 2n === 0n) return false;
    if (n === 3n) return true;
    if (n % 3n === 0n) return false;
    
    let i = 5n;
    while (i * i <= n) {
        if (n % i === 0n || n % (i + 2n) === 0n) {
            return false;
        }
        i += 6n;
    }
    return true;
}

// Key Generation Functions
/**
 * Generate RSA key from user inputs
 */
function generateKey() {
    const keyStatus = document.getElementById('keyStatus');
    
    try {
        // Parse inputs
        const pStr = document.getElementById('inputP').value.trim();
        const qStr = document.getElementById('inputQ').value.trim();
        const eStr = document.getElementById('inputE').value.trim();

        if (!pStr || !qStr || !eStr) {
            showKeyError('Please fill in all fields: p, q, and e.');
            return;
        }

        if (!/^\d+$/.test(pStr) || !/^\d+$/.test(qStr) || !/^\d+$/.test(eStr)) {
            showKeyError('All values must be positive integers.');
            return;
        }

        const p = BigInt(pStr);
        const q = BigInt(qStr);
        const e = BigInt(eStr);

        // Validate p is prime
        if (!isPrime(p)) {
            showKeyError(`p = ${p} is not a prime number.`);
            return;
        }

        // Validate q is prime
        if (!isPrime(q)) {
            showKeyError(`q = ${q} is not a prime number.`);
            return;
        }

        // Validate p != q
        if (p === q) {
            showKeyError('p and q must be different primes.');
            return;
        }

        // Calculate n and phi
        const n = p * q;
        const phi = (p - 1n) * (q - 1n);

        // Validate n > 127 (to encrypt ASCII)
        if (n <= 127n) {
            showKeyError(`n = ${n} is too small. n must be > 127 to encrypt ASCII characters. Use larger primes.`);
            return;
        }

        // Validate e
        if (e < 2n || e >= phi) {
            showKeyError(`e must be in range [2, φ(n)-1]. φ(n) = ${phi}.`);
            return;
        }

        if (gcd(e, phi) !== 1n) {
            showKeyError(`e = ${e} is not coprime with φ(n) = ${phi}. GCD = ${gcd(e, phi)}.`);
            return;
        }

        // Calculate d
        const d = modInverse(e, phi);
        if (d === null) {
            showKeyError('Could not compute modular inverse for d.');
            return;
        }

        // Update key
        rsaKey = { p, q, n, phi, e, d };

        // Update display
        document.getElementById('displayN').value = n.toString();
        document.getElementById('displayPhi').value = phi.toString();
        document.getElementById('displayD').value = d.toString();

        showKeySuccess(`Key generated successfully! n = ${n}, d = ${d}`);

    } catch (err) {
        showKeyError('Invalid input: ' + err.message);
    }
}

/**
 * Reset key parameters to default values
 */
function resetToDefault() {
    rsaKey = {
        p: 67n,
        q: 71n,
        n: 4757n,
        phi: 4620n,
        e: 17n,
        d: 3533n
    };

    document.getElementById('inputP').value = '67';
    document.getElementById('inputQ').value = '71';
    document.getElementById('inputE').value = '17';
    document.getElementById('displayN').value = '4757';
    document.getElementById('displayPhi').value = '4620';
    document.getElementById('displayD').value = '3533';

    showKeySuccess('Reset to default key (p=67, q=71, e=17).');
}

// ============================================
// UI Helper Functions
// ============================================

function showKeyError(message) {
    const keyStatus = document.getElementById('keyStatus');
    keyStatus.textContent = '❌ ' + message;
    keyStatus.className = 'key-status error';
}

function showKeySuccess(message) {
    const keyStatus = document.getElementById('keyStatus');
    keyStatus.textContent = '✅ ' + message;
    keyStatus.className = 'key-status success';
}

/**
 * Show error message in the error banner
 */
function showError(message) {
    const banner = document.getElementById('errorBanner');
    banner.textContent = '❌ ' + message;
    banner.classList.add('visible');
}

/**
 * Hide the error banner
 */
function hideError() {
    const banner = document.getElementById('errorBanner');
    banner.classList.remove('visible');
}

// String/Byte Conversion Functions
/**
 * Convert a string to an array of ASCII byte values
 * Returns error if any character is outside 0-127 range
 */
function stringToAsciiBytes(str) {
    const bytes = [];
    for (let i = 0; i < str.length; i++) {
        const code = str.charCodeAt(i);
        if (code < 0 || code > 127) {
            return { error: `Character "${str[i]}" at position ${i + 1} has code ${code}, which is outside ASCII range (0-127).` };
        }
        bytes.push(code);
    }
    return { bytes };
}

/**
 * Convert an array of ASCII byte values back to a string
 */
function asciiBytesToString(bytes) {
    return bytes.map(b => String.fromCharCode(b)).join('');
}

/**
 * Parse ciphertext input (comma, space, newline separated integers)
 * Returns array of BigInt values or error
 */
function parseCiphertext(input) {
    const trimmed = input.trim();
    if (trimmed === '') {
        return { error: 'Ciphertext input is empty.' };
    }
    
    // Split by commas, spaces, tabs, or newlines
    const tokens = trimmed.split(/[\s,]+/).filter(t => t.length > 0);
    const values = [];
    
    for (let i = 0; i < tokens.length; i++) {
        const token = tokens[i];
        
        // Check if token is a valid non-negative integer
        if (!/^\d+$/.test(token)) {
            return { error: `Token "${token}" at position ${i + 1} is not a valid non-negative integer.` };
        }
        
        const value = BigInt(token);
        
        // Check if value is in valid range [0, n-1]
        if (value < 0n || value >= rsaKey.n) {
            return { error: `Value ${token} at position ${i + 1} is outside valid range [0, ${rsaKey.n - 1n}].` };
        }
        
        values.push(value);
    }
    
    return { values };
}

// Encryption/Decryption Functions
/**
 * Encrypt plaintext to ciphertext
 */
function encrypt() {
    hideError();
    
    const plaintext = document.getElementById('plaintextInput').value;
    
    if (plaintext === '') {
        showError('Please enter a message to encrypt.');
        return;
    }
    
    // Convert to ASCII bytes
    const result = stringToAsciiBytes(plaintext);
    if (result.error) {
        showError(result.error);
        document.getElementById('ciphertextOutput').value = '';
        return;
    }
    
    // Encrypt each byte: c = m^e mod n
    const cipherValues = result.bytes.map(m => powMod(BigInt(m), rsaKey.e, rsaKey.n));
    
    // Format as comma-separated string
    const ciphertext = cipherValues.join(',');
    document.getElementById('ciphertextOutput').value = ciphertext;
}

/**
 * Decrypt ciphertext to plaintext
 */
function decrypt() {
    hideError();
    
    const ciphertextInput = document.getElementById('ciphertextInput').value;
    
    // Parse ciphertext
    const parseResult = parseCiphertext(ciphertextInput);
    if (parseResult.error) {
        showError(parseResult.error);
        document.getElementById('plaintextOutput').value = '';
        return;
    }
    
    // Decrypt each value: m = c^d mod n
    const decryptedBytes = [];
    for (let i = 0; i < parseResult.values.length; i++) {
        const c = parseResult.values[i];
        const m = powMod(c, rsaKey.d, rsaKey.n);
        
        // Check if decrypted value is valid ASCII
        if (m < 0n || m > 127n) {
            showError(`Decrypted value ${m} at position ${i + 1} is outside ASCII range (0-127). The ciphertext may be corrupted or not encrypted with this key.`);
            document.getElementById('plaintextOutput').value = '';
            return;
        }
        
        decryptedBytes.push(Number(m));
    }
    
    // Convert bytes back to string
    const plaintext = asciiBytesToString(decryptedBytes);
    document.getElementById('plaintextOutput').value = plaintext;
}

// Utility Functions
/**
 * Copy textarea content to clipboard
 */
function copyToClipboard(elementId, button) {
    const textarea = document.getElementById(elementId);
    const text = textarea.value;
    
    if (text === '') {
        return;
    }
    
    navigator.clipboard.writeText(text).then(() => {
        // Visual feedback
        const originalText = button.textContent;
        button.textContent = 'Copied!';
        button.classList.add('copied');
        
        setTimeout(() => {
            button.textContent = originalText;
            button.classList.remove('copied');
        }, 1500);
    }).catch(err => {
        showError('Failed to copy to clipboard.');
    });
}

/**
 * Clear all input and output fields
 */
function clearAll() {
    hideError();
    document.getElementById('plaintextInput').value = '';
    document.getElementById('ciphertextOutput').value = '';
    document.getElementById('ciphertextInput').value = '';
    document.getElementById('plaintextOutput').value = '';
}