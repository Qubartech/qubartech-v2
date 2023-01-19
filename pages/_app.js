import { Provider } from "react-redux";
import "../assets/css/global.css";
import { store } from "./../app/store";
import Layout from "./../components/layout";

function MyApp({ Component, pageProps }) {
  return (
    <Provider store={store}>
      <Layout>
        <Component {...pageProps} />
      </Layout>
    </Provider>
  );
}

export default MyApp;
