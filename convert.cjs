const fs = require('fs');

try {
  let svg = fs.readFileSync('c:/Users/franc/aido-landing/logoAIDO.svg', 'utf8');

  // Replace style="fill:..." with fill="..."
  svg = svg.replace(/style="fill:([^"]+)"/g, 'fill="$1"');

  // Replace root svg tag to include animation properties
  const rootReplacement = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1536 1024" className="w-full h-full" style={{ filter: animated ? "drop-shadow(0 0 15px rgba(74, 108, 247, 0.4))" : "none" }}>';
  svg = svg.replace(/<svg[^>]*>/, rootReplacement);

  // Replace <path ... /> with <motion.path ... /> and add animation logic
  svg = svg.replace(/<path\s+([^>]*?)(\/?)>/g, function (match, inner) {
    let dMatch = inner.match(/d="([^"]+)"/);
    let fillMatch = inner.match(/fill="([^"]+)"/);
    let transformMatch = inner.match(/transform="([^"]+)"/);

    if (!dMatch) return match;

    let d = dMatch[1];
    let fillValue = fillMatch ? fillMatch[1] : "currentColor";
    let transformStr = transformMatch ? ` transform="${transformMatch[1]}"` : "";

    return `<motion.path d="${d}"${transformStr} stroke={animated ? "#4A6CF7" : "none"} strokeWidth={animated ? 1.5 : 0} fill={animated ? "transparent" : "${fillValue}"} initial={animated ? { pathLength: 0, fill: "transparent" } : false} animate={animated ? { pathLength: 1, fill: "${fillValue}" } : false} transition={animated ? { pathLength: { duration: duration * 0.7, ease: [0.76, 0, 0.24, 1] }, fill: { delay: duration * 0.7, duration: duration * 0.3, ease: "easeOut" } } : {}} />`;
  });

  const code = `import React from 'react';
import { motion } from 'motion/react';

interface LogoProps {
  className?: string;
  animated?: boolean;
  duration?: number;
}

const Logo: React.FC<LogoProps> = ({ className = 'h-8 w-auto', animated = false, duration = 3.5 }) => {
  return (
    <div className={className}>
      ${svg}
    </div>
  );
};
export default Logo;`;

  fs.writeFileSync('c:/Users/franc/aido-landing/src/components/ui/Logo.tsx', code);
  console.log("Logo updated");
} catch (e) {
  console.log("Error:", e);
}
