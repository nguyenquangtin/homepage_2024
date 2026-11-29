// Enter animations that start hidden (opacity 0 / blur) get baked into the
// server-rendered HTML, so the page stays invisible until JS hydrates. This
// flag is true for the server render and the first client render (hydration),
// letting those wrappers start settled on the first load. _app marks it done
// after mount, so client-side route changes and theme switches still animate.
// Only browser effects flip it, so the server copy always stays true.
let firstLoad = true

export const isFirstLoad = () => firstLoad

export const markFirstLoadDone = () => {
  firstLoad = false
}
