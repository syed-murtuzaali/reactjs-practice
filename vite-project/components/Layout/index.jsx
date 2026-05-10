import "./layout.css"
import { Link } from "react-router-dom"


const menus = [
    {
        title: 'Home',
        Link: '/',
    },

    {
        title: 'About us',
        Link: '/about-us',
    },

    {
        title: 'Contact us',
        Link: '/contact-us',
    },

    {
        title: 'Feedbacks',
        Link: '/feedbacks',
    },

    {
        title: 'Services',
        Link: '/services',
    },

    {
        title: 'Login',
        Link: '/login',
    },
]

const Layout = ({ children, title }) => {
    return (
        <div>
            <div className="header">
                <div className="logo">
                    <img width={80} src="https://www.justforcode.in/_next/image?url=https%3A%2F%2Fjfc-solution.s3.ap-south-1.amazonaws.com%2Fthumbnail%2F45355202-b96e-429d-a5c6-b7d6bd90deb1.jpg&w=1920&q=75" alt="" />
                    <h1>{title}</h1>
                </div>
                <ul className="logo-bullits">
                    {
                        menus.map((item, index) => {
                            return <li key={index}><Link to={item.Link}>{item.title}</Link></li>
                        })
                    }
                </ul>
            </div>
            <div className="section">
                {children}
            </div>
            <div className="footer">faf</div>
        </div>
    )
}

export default Layout;