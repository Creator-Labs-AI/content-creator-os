/**
 * TypeScript 7 ships only a CLI (Go binary) and no longer includes the
 * JavaScript compiler API (typescript.js). Tools that depend on the JS API —
 * such as @typescript-eslint/* — need TypeScript 6 to be resolvable from
 * their own node_modules directories.
 *
 * This postinstall script creates nested node_modules/typescript symlinks
 * inside the @typescript-eslint scope directory and inside typescript-eslint,
 * pointing to the `typescript-6` alias (TypeScript 6.x) installed alongside
 * TypeScript 7. Node.js module resolution walks up the directory tree, so
 * those packages will resolve their `require('typescript')` to TypeScript 6.
 *
 * Remove this script once typescript-eslint officially supports TypeScript 7.
 * Tracking: https://github.com/typescript-eslint/typescript-eslint/issues/10940
 */
'use strict';

const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
const ts6Path = path.join(root, 'node_modules', 'typescript-6');

// Only run when typescript-6 and the @typescript-eslint scope are present.
if (!fs.existsSync(ts6Path)) {
	console.log('setup-ts-for-eslint: typescript-6 not found, skipping.');
	process.exit(0);
}

const targets = [
	path.join(root, 'node_modules', '@typescript-eslint', 'node_modules'),
	path.join(root, 'node_modules', 'typescript-eslint', 'node_modules'),
	path.join(root, 'node_modules', 'ts-api-utils', 'node_modules'),
];

for (const nestedNM of targets) {
	const linkPath = path.join(nestedNM, 'typescript');
	if (fs.existsSync(linkPath)) {
		continue;
	}
	fs.mkdirSync(nestedNM, { recursive: true });
	const relTarget = path.relative(nestedNM, ts6Path);
	fs.symlinkSync(relTarget, linkPath, 'dir');
	console.log(`setup-ts-for-eslint: linked ${linkPath} → ${relTarget}`);
}
