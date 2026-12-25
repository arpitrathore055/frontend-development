import './App.css'
import Card from "./components/Card.jsx";

const App = () => {
    return (
        <div className='parent'>
            <Card user='Arpit Rathore' age={18} img='https://plus.unsplash.com/premium_photo-1794812385965-b50fa870a08b?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D' />
            <Card user='Bhavik Kothari' age={15} img='https://images.unsplash.com/photo-1794929454717-94bc887aa180?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D' />
        </div>
    )
}

export default App