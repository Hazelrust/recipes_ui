import RecipeCarousel from "./RecipeCarousel"
import './App.css'

function App() {

  return (
      <div className=' min-h-screen text-white bg-amber-100'>
        <div className='max-w-6xl container m-auto px-4 py-12'>
          <h1 className=' text-center font-bold text-4xl mb-2 text-red-700 poppins-semibold'>Recommended</h1>
          <p className='text-red-800 text-center mb-12 mr-48 poppins-light'>Recipes</p>
        </div>

        <RecipeCarousel
          cardWidth={220}
          cardHeight={300}
          showControls={true}
        />
      </div>
  )
}

export default App