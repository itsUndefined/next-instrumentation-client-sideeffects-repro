// Runs once on the client before the app starts, like a monitoring SDK's init().
;(globalThis as { __instrumentationClientRan?: boolean }).__instrumentationClientRan = true
console.log('INSTRUMENTATION_CLIENT_BODY_RAN')

export { onRouterTransitionStart } from './routerHooks'
