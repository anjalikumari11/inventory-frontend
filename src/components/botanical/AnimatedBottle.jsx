function AnimatedBottle({ product, className = '' }) { return <img src={product.image} alt={`${product.name} ${product.variant} Ayudravya bottle`} className={`animated-bottle ${className}`} /> }
export default AnimatedBottle
