import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Card from "./Card";
function Mahsulot() {
    let { id } = useParams();
    const [mahsulot, setMahsulot] = useState({})
    useEffect(() => {
        fetch(`https://dummyjson.com/products/${id}`)
            .then(res => res.json())
            .then(json => setMahsulot(json)
            )
    }, [id])

     
    return <div className="bg-white text-black">
        <Card card={mahsulot}/>
    </div>

}
export default Mahsulot