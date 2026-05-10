const Books = ({books,title}) =>{
    return (
        <>
         <h1>{title}</h1>
                <div className="book-pages">
                    {
                        books.map((item,index)=>{
                            return <div className="book-area">
                        <img src={item.image} alt="" />
                        <div className="book-txt">
                            <h2>{item.title}</h2>
                            <h2>{item.price}</h2>
                        </div>
                    </div>
                        })
                    }
                    
                </div>
        </>
    )
}

export default Books;