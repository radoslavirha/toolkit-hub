// Find the names a README lists as exports, so that check-doc-snippets.mjs can import them.
//
// A name counts as listed when it stands in backticks
//   - in a table column headed `Export`, `Exports` or `Key Exports`, or
//   - behind the label `**Key exports:**`, on that line or in the bullets right below it.
//     Only the names a line or bullet opens with count; what follows describes them.
//
// Names in prose are left alone: a README may explain a class the package does not export.

const EXPORT_HEADING = /^(key )?exports?$/i;
const EXPORT_LABEL = /^\s*\*\*key exports:?\*\*:?(.*)$/i;
const BULLET = /^\s*[-*]\s+(.*)$/;
const FENCE = /^\s*(```|~~~)/;
const TABLE_ROW = /^\s*\|.*\|\s*$/;
const TABLE_DIVIDER = /^[\s|:-]+$/;
const PACKAGE_LINK = /\[(@radoslavirha\/[a-z0-9-]+)\]/;

const cellsOf = (row) => row.trim().slice(1, -1).split(/(?<!\\)\|/).map((cell) => cell.trim());

// `@Nullable(String)` -> Nullable, `ConfigProvider<T>` -> ConfigProvider, `getX()` -> getX
const nameOf = (code) => code.match(/^@?([A-Za-z_$][\w$]*)/)?.[1];

const namesIn = (text) => [...text.matchAll(/`([^`]+)`/g)].map((m) => nameOf(m[1])).filter(Boolean);

// The names before the description: "`ArrayOf` / `MapOf` - decorators for `null`" -> ArrayOf, MapOf
const leadingNames = (text) => namesIn(text.match(/^[\s*]*(`[^`]+`[\s*]*([,/&]\s*|and\s+)?)*/)[0]);

/**
 * @param {string} markdown
 * @param {string} [ownPackage] package of the README, for names in rows that link no package
 * @returns {{ name: string, line: number, packageName: string | undefined }[]}
 */
export const listedExports = (markdown, ownPackage) => {
    const found = [];
    let fenced = false;
    let header; // cells of the current table's first row
    let labelled = false; // directly below a **Key exports:** label

    markdown.split('\n').forEach((text, index) => {
        const add = (names, packageName = ownPackage) =>
            names.forEach((name) => found.push({ name, line: index + 1, packageName }));

        if (FENCE.test(text)) fenced = !fenced;
        if (fenced) {
            header = undefined;
            labelled = false;
            return;
        }

        const label = text.match(EXPORT_LABEL);
        if (label) add(leadingNames(label[1]));
        const bullet = labelled && text.match(BULLET);
        if (bullet) add(leadingNames(bullet[1]));
        labelled = Boolean(label || bullet);

        if (!TABLE_ROW.test(text)) {
            header = undefined;
        } else if (!header) {
            header = cellsOf(text);
        } else if (!TABLE_DIVIDER.test(text)) {
            const linked = text.match(PACKAGE_LINK)?.[1];
            cellsOf(text).forEach((cell, column) => {
                if (EXPORT_HEADING.test(header[column] ?? '')) add(namesIn(cell), linked);
            });
        }
    });

    return found;
};
