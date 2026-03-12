import { useEffect, useState } from "react"
import Card from "./Card"

function Products() {
    const [data, setData] = useState([])
    useEffect(() => {
        fetch("https://dummyjson.com/products")
            .then(res => res.json())
            .then(json => setData(json.products)
            )
    }, [])
    return <div div className='flex-wrap mt-10 container mx-auto  flex justify-center gap-10'>
        {
            data.map(card => <Link key={card.id} to={`/product/${card.id}`}> <Card card={card} /></Link>)
        }


    </div>
}
export default Products