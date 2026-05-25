// import { StrictMode } from 'react'
// import { createRoot } from 'react-dom/client'
// import './index.css'
// import App from './App.jsx'

// createRoot(document.getElementById('root')).render(
//   <StrictMode>
//     <App />
//   </StrictMode>
// )

import { StrictMode } from 'react'
import ReactDOM from 'react-dom/client'
import './index.css'
import App from './App.jsx'

import { createStore } from 'redux'

if (import.meta.hot) {
  import.meta.hot.dispose(() => {
    root.unmount()
  })
}

console.log('Before create Redux Reducer')
const counterReducer = (state = 0, action) => {
  console.log(state, action)
  switch (action.type) {
    case 'INCREMENT':
      return state + 1
    case 'DECREMENT':
      return state - 1
    case 'ZERO':
      return 0
    default:
      return state
  }
}
console.log('Before create redux store')
const store = createStore(counterReducer)
console.log('Before define the app')
// const App = () => {
//   return (
//     <div>
//       <div>{store.getState()}</div>
//       <button onClick={(e) => store.dispatch({ type: 'INCREMENT' })}>
//         plus
//       </button>
//       <button onClick={(e) => store.dispatch({ type: 'DECREMENT' })}>
//         minus
//       </button>
//       <button onClick={(e) => store.dispatch({ type: 'ZERO' })}>zero</button>
//     </div>
//   )
// }
console.log('Before create root ReactDom element')
const root = ReactDOM.createRoot(document.getElementById('root'))
console.log('Before define the renderApp')
const renderApp = () => {
  console.log('renderApp with status', store.getState())
  root.render(
    <StrictMode>
      <App store={store} value={store.getState()} />
    </StrictMode>
  )
}

console.log('Before subscribe the renderApp component')
store.subscribe(renderApp)
renderApp()
console.log('After All')
