/* The shared App object. app.js fills it in (router, addPage, renderMath, toast, …); page modules add to it
   (showPerson, filmLength, Problem). Low-level modules that app.js itself imports (progress.js, terms.js)
   take App from here, so they can call App.toast / App.renderMath at runtime without an import cycle. */
export const App = {};
