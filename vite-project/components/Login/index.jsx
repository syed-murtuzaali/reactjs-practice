import Layout from "../Layout";
import './login.css'


const Login = () => {
    return (
        <Layout title="Login-Page">
            <div>
                <form className="login-form">
                    <h2 className="login-title">Login</h2>
                    <div>
                        <label htmlFor="name">Name</label>
                        <input type="text" name="name" id="" placeholder="Name" />
                    </div>

                    <div>
                        <label htmlFor="email">Email</label>
                        <input type="email" name="email" id="" placeholder="Email" />
                    </div>

                    <div>
                        <label htmlFor="password">Password</label>
                        <input type="password" name="password" id="" placeholder="Password" />
                    </div>
                    <button>Login</button>
                </form>
            </div>
        </Layout>
    )
}

export default Login;