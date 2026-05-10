import Layout from "../Layout";

import { useState } from "react"


const ABout = () => {
    const [color, setColor] = useState('green');

    const [text, setText] = useState('');

    const handleColor = (e) => {
        let value = e.target.value;
        setColor(value);

    }

    return (
        <Layout title="About-Page">
            <h2>{color}</h2>
            <h1 style={{ color: color, fontSize: '50px', boxShadow: `2px 2px 5px ${color}` }}>{text}</h1>
            <br />
            <input type="color" onInput={handleColor} />
            <br>
            </br>

            <input type="text" value={text} onChange={(e) => setText(e.target.value)} />
            <br>
            </br>
            <h2></h2>

        </Layout>
    )
}

export default ABout;