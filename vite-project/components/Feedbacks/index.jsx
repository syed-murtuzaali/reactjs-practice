import { useState } from "react";
import Layout from "../Layout";

const Feedbacks = () => {
    const [color, setColor] = useState('green')
    const [text, setText] = useState(false)

    const handleToggle = () => {
        setColor('red');
        setText(!text);
    }
    return (
        <Layout title="Feedbacks-Page">
            <button style={{ padding: '20px', fontSize: '50px', fontWeight: '700', cursor: 'pointer', backgroundColor: color }} onClick={handleToggle}>{text ? "On" : "Off"}</button>
        </Layout>
    )
}

export default Feedbacks;