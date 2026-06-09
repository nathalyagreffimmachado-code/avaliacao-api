import { Link } from 'react-router-dom'
import './style.css'

function About() {
    return (
        <>

        <h2>bem vindo ao meu sistema de api</h2>
        <Link to="/about">
        <button>navegar para about</button>
        </Link>
        </>
    )
}
export default About