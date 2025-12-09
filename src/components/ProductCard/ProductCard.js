import "./ProductCard.css"
import Card from '../Card/Card.js'

function ProductCard({name, description, price, image, isOnSale=false, salePrice = price}){ 
  return(
    <Card className='product-card'>
      <img 
        src={image} 
        alt={name}
        />
        <div className="product-info">
            <h3>{name} {isOnSale &&<span className='sale-badge'>SALE</span>}</h3>
            <p>{description}</p>
            <span className='price'>{isOnSale ? (
            <>
                <span className='original-price'>Original Price : ${price}</span><br/>
                <span className='sale-price'>Sale PRice : ${salePrice}</span><br/>
          </>
             ) : (
                <span className="price">Price : ${price}</span>
            )}</span>
             <button onClick={()=>alert(`Added ${name} to the cart`)} className="button">Add to Cart </button>
        </div>
        
    </Card>
  )

};

export default ProductCard;