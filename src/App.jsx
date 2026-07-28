import Button from "./components/Button";

function App() {
  return(
    <div>
      <Button label='login' styles='bg-green-400 white-text px-3 py-2 rounded cursor-pointer'/>
      <Button label='logout' styles='bg-yellow-400 white-text px-3 py-2 rounded cursor-pointer'/>
      <Button label='Enter' styles='bg-pink-400 white-text px-3 py-2 rounded cursor-pointer'/>
    </div>
  )
}

export default App;
