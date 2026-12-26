# ExcelSmartTools
Remove duplicate rows from an XLSX sheet or compare two worksheets by exact row values, with duplicate occurrences counted. Download the source ZIP, extract and open index.html. Internet access is required to load SheetJS CE 0.20.3 from its CDN; workbook bytes are handled by the browser.

## Limitations
.xlsx only; 15 MB per file, 10,000 data rows and 100 columns per sheet. First row is unique nonempty headers. Headers and order must match for comparison. Outputs a new values-only XLSX; cached formula values may be stale, and formulas, formatting, merged cells, charts and macros are not retained. Check results before replacing records. No cloud upload, synchronization or file overwrite.

ગુજરાતી: Excelમાંથી એકસરખી Rows કાઢો અને બે worksheetની માહિતી સરખાવો.

Node.js 20+: node --test runs row-processing tests. Browser spreadsheet I/O uses [SheetJS CE](https://docs.sheetjs.com/) (Apache 2.0). MIT license for this project's original code. Use synthetic examples only for bug reports.
