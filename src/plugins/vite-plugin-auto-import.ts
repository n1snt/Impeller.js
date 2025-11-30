import type { Plugin } from 'vite';

/**
 * Vite plugin that automatically injects `import { createElement } from "impeller";`
 * at the top of TSX/JSX files if it's not already present.
 */
export function autoImportCreateElement(): Plugin {
  return {
    name: 'auto-import-create-element',
    enforce: 'pre',
    transform(code, id) {
      // Only process TSX/JSX files
      if (!id.match(/\.(tsx|jsx)$/)) {
        return null;
      }

      // Check if createElement is already imported from "impeller"
      const hasCreateElementImport = /import\s+.*createElement.*from\s+["']impeller["']/.test(code);

      if (hasCreateElementImport) {
        return null; // Already imported, no need to add
      }

      // Check if the file uses JSX (has < or />)
      const hasJSX = /<[A-Za-z]|<\/[A-Za-z]/.test(code);

      if (!hasJSX) {
        return null; // No JSX, no need for createElement
      }

      // Check if there's already an import from "impeller" (but without createElement)
      const smallImportMatch = code.match(/^import\s+{([^}]+)}\s+from\s+["']impeller["'];?\s*\n/m);

      if (smallImportMatch) {
        // Add createElement to the existing import
        const existingImports = smallImportMatch[1].trim();
        const newImports = `{ createElement, ${existingImports} }`;
        const newCode = code.replace(
          /^import\s+{([^}]+)}\s+from\s+["']impeller["'];?\s*\n/m,
          `import ${newImports} from "impeller";\n`
        );

        return {
          code: newCode,
          map: null,
        };
      }

      // Find the first import statement to insert after it
      const importMatch = code.match(/^import\s+.*?from\s+["'][^"']+["'];?\s*\n/m);

      if (importMatch) {
        // Insert after the first import
        const insertPosition = importMatch.index! + importMatch[0].length;
        const newCode =
          code.slice(0, insertPosition) +
          'import { createElement } from "impeller";\n' +
          code.slice(insertPosition);

        return {
          code: newCode,
          map: null,
        };
      } else {
        // No imports found, add at the very beginning
        return {
          code: 'import { createElement } from "impeller";\n' + code,
          map: null,
        };
      }
    },
  };
}

