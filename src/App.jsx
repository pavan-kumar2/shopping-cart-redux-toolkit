import { useSelector } from "react-redux";
import "./App.css";
// import Counter from "./components/Counter";

function App() {
  const isLoggedIn = useSelector((state) => state.auth.isLoggedIn);

  return <>{/* <Counter></Counter> */}</>;
}

export default App;
