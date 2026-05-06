import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import axios from 'axios'

function DetailPage({ saved = [], dispatch }) {
  const { barcode } = useParams()
  const navigate = useNavigate()

  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    let cancelled = false

    const fetchProduct = async () => {
      try {
        const response = await axios.get(
          `https://world.openfoodfacts.org/api/v0/product/${barcode}.json`
        )
        if (!cancelled) {
          setProduct(response.data.product)
          setLoading(false)
        }
      } catch (err) {
        if (!cancelled) {
          setError('Could not load product details.')
          setLoading(false)
        }
      }
    }

    fetchProduct()

    return () => {
      cancelled = true
    }
  }, [barcode])

  if (loading) return <div className="page"><p>Loading product details...</p></div>
  if (error) return <div className="page"><p>{error}</p></div>
  if (!product) return <div className="page"><p>Product not found.</p></div>

  const isSaved = saved.some(p => p.code === barcode)

  const handleSaveToggle = () => {
    if (isSaved) {
      dispatch({ type: 'REMOVE', code: barcode })
    } else {
      dispatch({ type: 'ADD', product: product })
    }
  }

  return (
    <div className="detail-page page">
      <button onClick={() => navigate(-1)} className="back-button">← Back</button>

      <div className="detail-header">
        <h2>{product.product_name}</h2>
        <p className="brand">{product.brands}</p>
        {product.image_url && (
          <img src={product.image_url} alt={product.product_name} width="200" />
        )}
      </div>

      <div className="nutrition-table">
        <h3>Nutrition per 100g</h3>
        <table>
          <tbody>
            {product.nutriments?.["energy-kcal_100g"] && (
              <tr>
                <td>Calories (kcal)</td>
                <td>{product.nutriments["energy-kcal_100g"].toFixed(1)}</td>
              </tr>
            )}
            {product.nutriments?.proteins_100g && (
              <tr>
                <td>Protein (g)</td>
                <td>{product.nutriments.proteins_100g.toFixed(1)}</td>
              </tr>
            )}
            {product.nutriments?.fat_100g && (
              <tr>
                <td>Fat (g)</td>
                <td>{product.nutriments.fat_100g.toFixed(1)}</td>
              </tr>
            )}
            {product.nutriments?.carbohydrates_100g && (
              <tr>
                <td>Carbohydrates (g)</td>
                <td>{product.nutriments.carbohydrates_100g.toFixed(1)}</td>
              </tr>
            )}
            {product.nutriments?.["fiber_100g"] && (
              <tr>
                <td>Fiber (g)</td>
                <td>{product.nutriments["fiber_100g"].toFixed(1)}</td>
              </tr>
            )}
            {product.nutriments?.["sugars_100g"] && (
              <tr>
                <td>Sugars (g)</td>
                <td>{product.nutriments["sugars_100g"].toFixed(1)}</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <button onClick={handleSaveToggle} className="save-button">
        {isSaved ? '★ Remove from Saved' : '☆ Save to My List'}
      </button>
    </div>
  )
}

export default DetailPage
