import useFoodSearch from '../hooks/useFoodSearch'
import SearchBar from '../components/SearchBar'
import FoodList from '../components/FoodList'
import ErrorMessage from '../components/ErrorMessage'

function HomePage() {
  const { results, loading, error, searchFood } = useFoodSearch()

  return (
    <div className="page">
      <h2>Search Nutrition Info</h2>
      <SearchBar onSearch={searchFood} />
      {error && <ErrorMessage message={error} />}
      {loading && <p>Loading...</p>}
      {!loading && results.length === 0 && !error && <p>No results. Try searching for a food!</p>}
      <FoodList products={results} />
    </div>
  )
}

export default HomePage
