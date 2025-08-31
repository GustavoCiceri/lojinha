import corrente from "../imgs/colar.jpeg"
import correntes from "../imgs/pulseiras.png"
import anel from "../imgs/anel.jpeg"
import brinco from "../imgs/brinco.jpeg"
import ProductCard from "./ProductCard"


function Body() {
    const produtos = [
        {id: 0, src: corrente, nome: "Colar"},
        {id: 1, src: correntes, nome: "Correntes"},
        {id: 2, src: anel, nome: "Anel"},
        {id: 3, src: brinco, nome: "Brinco"},
    ]
    return(
        <div className="grid gap-4 justify-center flex-wrap m-5"> 
            {produtos.map((item) => (
                <ProductCard key={item.id} src={item.src} nome={item.nome}/>
        ))}
        </div>
    )
}

export default Body;