/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Neutros (escala de grises, alineados al flyer en B&N)
        'soft-black': '#0A0A0A',
        'charcoal-ink': '#111111',
        'graphite': '#1A1A1A',
        'soft-white': '#FAFAFA',
        'warm-white': '#FFFFFF',
        'light-ash': '#E5E5E5',
        'primary-text': '#0A0A0A',
        'secondary-text': '#666666',
        'muted-text': '#999999',
        'disabled': '#CCCCCC',
        'silver-fog': '#D4D4D4',
        // Acentos (paleta del flyer: amarillo brillante + dorado)
        'steel-gray': '#FFD100',        // amarillo primario (franja del flyer)
        'signal-orange': '#F5C518',     // dorado secundario
        'signal-orange-soft': '#FFF8E1',// amarillo muy claro (fondos)
        'electric-blue': '#E6B800',     // dorado oscuro (hover)
        'blue-mist': '#FFFBEB',         // tinte amarillo claro
        // Estados semánticos
        'success-green': '#0F8A5F',
        'success-green-hover': '#127A56',
      },
    },
  },
  plugins: [],
}

