import React from 'react'
import { RouterProvider, createBrowserRouter } from 'react-router-dom'
import routes from './routes';
import store from './store/store';
import { Provider } from 'react-redux';

const router = createBrowserRouter(routes);

const App = () => {
  return (
    <Provider store={store}>
      <RouterProvider router={router} />
    </Provider>
  )
}

export default App;