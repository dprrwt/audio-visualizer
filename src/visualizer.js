// Visualization modes
const visualizers = {
  
  // Bar visualizer (classic EQ style)
  bars: (ctx, width, height, data, theme) => {
    const barCount = 64;
    const barWidth = width / barCount - 2;
    const smoothed = smooth(Array.from(data).slice(0, barCount * 2), 2);
    
    ctx.fillStyle = THEMES[theme].background;
    ctx.fillRect(0, 0, width, height);
    
    for (let i = 0; i < barCount; i++) {
      const value = smoothed[i * 2] || 0;
      const barHeight = (value / 255) * height * 0.8;
      const x = i * (barWidth + 2);
      const y = height - barHeight;
      
      // Gradient fill
      const gradient = ctx.createLinearGradient(x, height, x, y);
      const colors = THEMES[theme].colors;
      gradient.addColorStop(0, colors[0]);
      gradient.addColorStop(0.5, colors[2]);
      gradient.addColorStop(1, colors[4]);
      
      ctx.fillStyle = gradient;
      ctx.fillRect(x, y, barWidth, barHeight);
      
      // Glow effect
      ctx.shadowColor = colors[2];
      ctx.shadowBlur = 15;
      ctx.fillRect(x, y, barWidth, 3);
      ctx.shadowBlur = 0;
    }
  },

  // Waveform visualizer
  wave: (ctx, width, height, data, theme, waveform) => {
    ctx.fillStyle = THEMES[theme].background;
    ctx.fillRect(0, 0, width, height);
    
    const colors = THEMES[theme].colors;
    const centerY = height / 2;
    const sliceWidth = width / waveform.length;
    
    // Draw multiple waves with offset
    for (let w = 0; w < 3; w++) {
      ctx.beginPath();
      ctx.lineWidth = 3 - w;
      ctx.strokeStyle = hexToRgba(colors[w], 0.7 - w * 0.2);
      ctx.shadowColor = colors[w];
      ctx.shadowBlur = 20;
      
      let x = 0;
      for (let i = 0; i < waveform.length; i++) {
        const v = waveform[i] / 128.0;
        const y = centerY + (v - 1) * (height / 3) * (1 + w * 0.3);
        
        if (i === 0) {
          ctx.moveTo(x, y);
        } else {
          ctx.lineTo(x, y);
        }
        x += sliceWidth;
      }
      
      ctx.stroke();
    }
    ctx.shadowBlur = 0;
  },

  // Radial/circular visualizer
  radial: (ctx, width, height, data, theme) => {
    ctx.fillStyle = THEMES[theme].background;
    ctx.fillRect(0, 0, width, height);
    
    const centerX = width / 2;
    const centerY = height / 2;
    const radius = Math.min(width, height) * 0.25;
    const barCount = 128;
    const colors = THEMES[theme].colors;
    const smoothed = smooth(Array.from(data).slice(0, barCount), 2);
    
    // Draw circular bars
    for (let i = 0; i < barCount; i++) {
      const value = smoothed[i] || 0;
      const angle = (i / barCount) * Math.PI * 2 - Math.PI / 2;
      const barLength = (value / 255) * radius * 1.5;
      
      const x1 = centerX + Math.cos(angle) * radius;
      const y1 = centerY + Math.sin(angle) * radius;
      const x2 = centerX + Math.cos(angle) * (radius + barLength);
      const y2 = centerY + Math.sin(angle) * (radius + barLength);
      
      const colorIndex = Math.floor((value / 255) * (colors.length - 1));
      ctx.strokeStyle = colors[colorIndex];
      ctx.lineWidth = 3;
      ctx.shadowColor = colors[colorIndex];
      ctx.shadowBlur = 10;
      
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.stroke();
    }
    
    // Inner circle
    ctx.shadowBlur = 30;
    ctx.shadowColor = colors[2];
    ctx.beginPath();
    ctx.arc(centerX, centerY, radius * 0.9, 0, Math.PI * 2);
    ctx.strokeStyle = hexToRgba(colors[2], 0.5);
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.shadowBlur = 0;
  },

  // Particle system visualizer
  particles: (() => {
    const particles = [];
    const maxParticles = 200;
    
    return (ctx, width, height, data, theme) => {
      ctx.fillStyle = hexToRgba(THEMES[theme].background, 0.2);
      ctx.fillRect(0, 0, width, height);
      
      const colors = THEMES[theme].colors;
      const bass = 0;
      let bassSum = 0;
      for (let i = 0; i < 10; i++) bassSum += data[i];
      const bassLevel = bassSum / 10;
      
      // Spawn new particles based on bass
      if (bassLevel > 100 && particles.length < maxParticles) {
        const count = Math.floor(bassLevel / 50);
        for (let i = 0; i < count; i++) {
          particles.push({
            x: width / 2,
            y: height / 2,
            vx: (Math.random() - 0.5) * (bassLevel / 20),
            vy: (Math.random() - 0.5) * (bassLevel / 20),
            size: Math.random() * 4 + 2,
            life: 1,
            color: colors[Math.floor(Math.random() * colors.length)]
          });
        }
      }
      
      // Update and draw particles
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        
        // Update
        p.x += p.vx;
        p.y += p.vy;
        p.life -= 0.01;
        p.size *= 0.99;
        
        // Remove dead particles
        if (p.life <= 0 || p.size < 0.5) {
          particles.splice(i, 1);
          continue;
        }
        
        // Draw
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = hexToRgba(p.color, p.life);
        ctx.shadowColor = p.color;
        ctx.shadowBlur = 15;
        ctx.fill();
      }
      ctx.shadowBlur = 0;
    };
  })()
};
