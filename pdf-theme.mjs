// Wraps the stackoverflow theme so a job or project is never split across pages
import theme from 'jsonresume-theme-stackoverflow';

const printFixes = '<style>.timeline-item { break-inside: avoid; }</style>';

export const pdfRenderOptions = theme.pdfRenderOptions;
export const render = (resume, options) =>
  theme.render(resume, options).replace('</head>', `${printFixes}</head>`);
