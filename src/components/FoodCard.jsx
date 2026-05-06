import { useNavigate } from 'react-router-dom'

export default function FoodCard({ product }) {
  const navigate = useNavigate()

  const handleClick = () => {
    navigate(`/product/${product.code}`)
  }

  return (
    <div 
      style={{ border: "1px solid black", margin: 10, padding: 10, cursor: 'pointer' }}
      onClick={handleClick}
    >
      <h3>{product.product_name}</h3>
      <p>{product.brands}</p>

      <img
        src={product.image_small_url}
        alt="food"
        width="100"
      />

      <p>Calories: {product.nutriments?.["energy-kcal_100g"]}</p>
      <p>Protein: {product.nutriments?.proteins_100g}</p>
      <p>Fat: {product.nutriments?.fat_100g}</p>
    </div>
  );
}