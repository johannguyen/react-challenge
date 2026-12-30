import React from 'react'
import { Provider } from 'react-redux'
import { createStore } from 'redux'
import { Container } from '@material-ui/core'

import reducer from '../reducer'
import { CommentForm, CommentList } from './'

const extension = (window as Window & {
  __REDUX_DEVTOOLS_EXTENSION__?: () => Parameters<typeof createStore>[1]
}).__REDUX_DEVTOOLS_EXTENSION__
const store = createStore(reducer, extension?.())

const App = () => (
  <Provider store={store}>
    <Container>
      <CommentForm/>
      <CommentList />
    </Container>
  </Provider>
)

export default App
