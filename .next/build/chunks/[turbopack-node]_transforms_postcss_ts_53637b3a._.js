module.exports = [
"[turbopack-node]/transforms/postcss.ts { CONFIG => \"[project]/animania-web-2/postcss.config.mjs [postcss] (ecmascript)\" } [postcss] (ecmascript, async loader)", ((__turbopack_context__) => {

__turbopack_context__.v((parentImport) => {
    return Promise.all([
  "build/chunks/f1bb5_ccb1c7a1._.js",
  "build/chunks/[root-of-the-server]__f308ce69._.js"
].map((chunk) => __turbopack_context__.l(chunk))).then(() => {
        return parentImport("[turbopack-node]/transforms/postcss.ts { CONFIG => \"[project]/animania-web-2/postcss.config.mjs [postcss] (ecmascript)\" } [postcss] (ecmascript)");
    });
});
}),
];