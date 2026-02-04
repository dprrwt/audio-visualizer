// Color themes
const THEMES = {
  neon: {
    colors: ['#ff006e', '#8338ec', '#3a86ff', '#06ffa5', '#ffbe0b'],
    background: '#0a0a0f'
  },
  sunset: {
    colors: ['#ff6b6b', '#feca57', '#ff9ff3', '#54a0ff', '#5f27cd'],
    background: '#1a0a1a'
  },
  ocean: {
    colors: ['#0077b6', '#00b4d8', '#90e0ef', '#caf0f8', '#03045e'],
    background: '#000814'
  },
  fire: {
    colors: ['#ff0000', '#ff4500', '#ff8c00', '#ffd700', '#ffff00'],
    background: '#0f0000'
  },
  mono: {
    colors: ['#ffffff', '#e0e0e0', '#c0c0c0', '#a0a0a0', '#808080'],
    background: '#000000'
  }
};

// Get color from theme based on value (0-255)
function getColor(theme, value, alpha = 1) {
  const colors = THEMES[theme].colors;
  const index = Math.floor((value / 255) * (colors.length - 1));
  const color = colors[Math.min(index, colors.length - 1)];
  
  if (alpha < 1) {
    return hexToRgba(color, alpha);
  }
  return color;
}

// Get gradient colors for theme
function getGradient(ctx, theme, x1, y1, x2, y2) {
  const colors = THEMES[theme].colors;
  const gradient = ctx.createLinearGradient(x1, y1, x2, y2);
  
  colors.forEach((color, i) => {
    gradient.addColorStop(i / (colors.length - 1), color);
  });
  
  return gradient;
}

// Hex to RGBA
function hexToRgba(hex, alpha) {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

// Map value from one range to another
function map(value, inMin, inMax, outMin, outMax) {
  return (value - inMin) * (outMax - outMin) / (inMax - inMin) + outMin;
}

// Lerp
function lerp(a, b, t) {
  return a + (b - a) * t;
}

// Clamp
function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

// Smooth array (moving average)
function smooth(arr, windowSize = 3) {
  const result = [];
  for (let i = 0; i < arr.length; i++) {
    let sum = 0;
    let count = 0;
    for (let j = Math.max(0, i - windowSize); j <= Math.min(arr.length - 1, i + windowSize); j++) {
      sum += arr[j];
      count++;
    }
    result.push(sum / count);
  }
  return result;
}
