import './App.css'

const App = (props) => {
  const { store, value } = props
  //   const counterReducer = (state = 0, action) => {
  //     console.log(state, action)
  //     switch (action.type) {
  //       case 'INCREMENT':
  //         return state + 1
  //       case 'DECREMENT':
  //         return state - 1
  //       case 'ZERO':
  //         return 0
  //       default:
  //         return state
  //     }
  //   }

  //const store = createStore(counterReducer)
  console.log('props', props)
  return (
    <div id="center">
      <div className="counter">{value}</div>
      <div>
        <button
          type="button"
          className="counter"
          onClick={() => store.dispatch({ type: 'INCREMENT' })}
        >
          plus
        </button>
        <button
          type="button"
          className="counter"
          onClick={() => store.dispatch({ type: 'DECREMENT' })}
        >
          minus
        </button>
        <button
          type="button"
          className="counter"
          onClick={() => store.dispatch({ type: 'ZERO' })}
        >
          zero
        </button>
      </div>
    </div>
  )
}

export default App
