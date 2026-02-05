# 🖨️ Retro Print Shop - Shopify Theme

A highly stylized, Online Store 2.0 Shopify theme designed to mimic the tactile feel of a 90s print shop. This theme uses CMYK color palettes, halftone image overlays, and procedural grain textures to create a vintage aesthetic.

## 🛠️ Key Retro Features

### 1. Procedural Paper Grain
The background is not an image file! It uses an **SVG fractal noise filter** defined in `assets/retro-print.css`. This ensures the texture is infinitely scalable, fast-loading, and never pixelated.

### 2. Digital Halftone Overlays
Product images automatically receive a "dot-grid" halftone effect via CSS gradients.
* **Effect:** Visible dots that "multiply" over the image.
* **Interaction:** The effect clears up on hover to reveal the high-resolution product details.

### 3. Woodblock Buttons
Buttons are designed with a "misregistered" look, featuring offset box shadows and high-contrast CMYK color states.

---

## 📂 Repository Structure

| Folder | Purpose |
| :--- | :--- |
| `/assets` | Contains `retro-print.css` and `retro-scripts.js`. |
| `/layout` | `theme.liquid` (The main wrapper). |
| `/sections` | Modular blocks like `retro-hero.liquid` and `main-product.liquid`. |
| `/snippets` | Reusable components like `product-card.liquid`. |
| `/templates` | JSON files defining page structures for OS 2.0. |

---

## 🚀 Setup & Installation

1. **Connect to Shopify:**
    - Go to your Shopify Admin > **Online Store** > **Themes**.
    - Click **Add Theme** > **Connect from GitHub**.
    - Log in to your GitHub account and select this repository.

2. **Required Fonts:**
   This theme uses Google Fonts. Ensure your `theme.liquid` includes:
    - `Courier Prime` (Body & Mono feel)
    - `Bebas Neue` (Chunky Headlines)

3. **Customizing the Vibe:**
    - Open the **Theme Editor** (Customize).
    - Go to **Theme Settings** > **Colors** to adjust the Cyan, Magenta, and Yellow accents.
    - The grain intensity can be adjusted in `assets/retro-print.css` by changing the `opacity` of the `body` background-image.

---

## 📝 Custom Liquid Logic
To add a specific CMYK color to a button in the editor, use the following classes in your HTML blocks:
- `btn-cyan`
- `btn-magenta` (default)
- `btn-yellow`

---

**Developed for the Retro Print Shop Project by Hackerslord Studios — 2026**