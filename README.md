# 🔐 RSA Encryption Demo

An interactive, educational web application that demonstrates how RSA encryption works using customizable key parameters.

![RSA Demo](https://img.shields.io/badge/RSA-Educational%20Demo-blue)
## 🎯 Features

- **Encrypt Messages** - Convert plaintext to RSA-encrypted ciphertext
- **Decrypt Messages** - Decode ciphertext back to readable text
- **Customizable Keys** - Set your own prime numbers (p, q) and public exponent (e)
- **Real-time Validation** - Checks for valid primes and coprimality
- **Copy to Clipboard** - Easy copying of encrypted/decrypted output
- **Responsive Design** - Works on desktop and mobile

## 🚀 Quick Start

1. Clone the repository:
   ```bash
   git clone git@github.com:KimmmySay/Encription.git
   ```

2. Open `index.html` in your browser

That's it! No build tools or dependencies required.

## 📁 Project Structure

```
Encrypt/
├── index.html    # Main HTML structure
├── styles.css    # Styling and layout
├── script.js     # RSA logic and UI interactions
└── README.md     # Documentation
```

## 🔧 How It Works

### RSA Algorithm

1. **Key Generation:**
   - Choose two distinct prime numbers: `p` and `q`
   - Compute `n = p × q`
   - Compute `φ(n) = (p-1) × (q-1)`
   - Choose public exponent `e` (coprime with φ(n))
   - Compute private exponent `d` where `e × d ≡ 1 (mod φ(n))`

2. **Encryption:**
   - For each character, get ASCII code `m`
   - Compute ciphertext: `c = m^e mod n`

3. **Decryption:**
   - For each ciphertext value `c`
   - Compute plaintext: `m = c^d mod n`
   - Convert back to ASCII character

### Default Key Parameters

| Parameter | Value | Description |
|-----------|-------|-------------|
| p | 67 | First prime |
| q | 71 | Second prime |
| n | 4757 | Modulus (p × q) |
| φ(n) | 4620 | Euler's totient |
| e | 17 | Public exponent |
| d | 3533 | Private exponent |

## 💡 Usage Examples

### Encrypting a Message
1. Enter your message in the "Plaintext Message" box
2. Click "Encrypt →"
3. Copy the comma-separated numbers from the output

### Decrypting a Message
1. Paste the ciphertext numbers in the "Ciphertext" box
2. Click "← Decrypt"
3. View the original message in the output

### Using Custom Keys
1. Enter your own prime numbers for `p` and `q`
2. Enter a public exponent `e` (must be coprime with φ(n))
3. Click "🔄 Generate Key"
4. The app calculates `n`, `φ(n)`, and `d` automatically

## ⚠️ Security Warning

**This is for educational purposes only!**

- Uses small primes that can be easily factored
- No padding (vulnerable to various attacks)
- Real RSA uses 2048+ bit keys and OAEP padding
- **Never use this for actual security!**

## 🛠️ Technical Details

- Pure vanilla JavaScript (no dependencies)
- Uses `BigInt` for arbitrary-precision arithmetic
- Fast modular exponentiation (square-and-multiply)
- Extended Euclidean Algorithm for modular inverse

## 📝 License

MIT License - feel free to use, modify, and distribute.

## 🤝 Contributing

Contributions are welcome! Feel free to:
- Report bugs
- Suggest features
- Submit pull requests

---

Made for learning cryptography
