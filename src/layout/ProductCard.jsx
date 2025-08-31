function ProductCard({src, nome}) {
    return(
        <div>
            <img
                src={src}
                alt={nome}
                className="w-60 h-60 object-cover rounded-xl shadow"
            />
            <button className="w-full">{nome}</button>
        </div>
    )
}
export default ProductCard;