import montagne from '../../assets/montagne.png';

export const LandingBody = () => {
  return (
    <div>
      <section
        className="relative h-screen flex justify-center items-center bg-fixed bg-center bg-cover"
        style={{ backgroundImage: `url(${montagne})` }}
      >
        {/* Overlay sombre */}
        <div className="absolute inset-0 bg-black opacity-50"></div>

        {/* Texte */}
        <div className="relative text-center p-6">
          <h1 className="text-4xl md:text-6xl text-white font-bold mb-4">
            Découvrez le monde avec Nous
          </h1>
          <p className='text-lg md:text-2xl mb-8 text-white'>
            Voyagez vers des destinations de rêve, explorez de nouvelles cultures et créez des souvenirs inoubliables.
          </p>
          <button className='bg-red-500 text-white px-6 py-3 rounded-full hover:bg-red-600 transition duration-300'>
            Commencez votre aventure
          </button>
        </div>
      </section>
      {/* Gallery */}
      <section className='text-center py-8'>
        <h2 className='text-4xl text-red-600 uppercase font-black mb-2'>
            Nos Destinations
        </h2>
        <p className='text-lg text-gray-600'>
            Explorez nos destinations les plus populaires et trouvez l'inspiration pour votre prochain voyage.
        </p>
      </section>

      <section className='w-full max-w-[1200px] m-auto p-4'>
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'>
          {/* cardre 1 */}
            <div className='relative bg-white rounded-lg shadow-md overflow-hidden cursor-pointer hover:translate-y-[-10px] transition-all'> 
                <img src="https://i.pinimg.com/736x/b0/18/13/b01813e0e62bb7ed80ab2e8599614f4d.jpg" alt="" className='w-full h-48 object-cover'/>
                <div className='p-4'>
                 <h2 className='text-xl font-bold mb-2'>Title</h2>
                 <p className='text-gray-700 mb-4'>Description</p>
                 <button className='bg-blue-500 text-white px-4 py-2 rounded-md
                 hover:bg-blue-600'>Action</button>
                </div>
            <div className='absolute top-2 right-2 bg-red-500 text-white px-2 py-1 rounded-md'>100€</div>
            </div>

             {/* cardre 2 */}
            <div className='relative bg-white rounded-lg shadow-md overflow-hidden cursor-pointer hover:translate-y-[-10px] transition-all'> 
                <img src="https://i.pinimg.com/736x/b0/18/13/b01813e0e62bb7ed80ab2e8599614f4d.jpg" alt="" className='w-full h-48 object-cover'/>
                <div className='p-4'>
                 <h2 className='text-xl font-bold mb-2'>Title</h2>
                 <p className='text-gray-700 mb-4'>Description</p>
                 <button className='bg-blue-500 text-white px-4 py-2 rounded-md
                 hover:bg-blue-600'>Action</button>
                </div>
            <div className='absolute top-2 right-2 bg-red-500 text-white px-2 py-1 rounded-md'>100€</div>
            </div> 

             {/* cardre 3 */}
            <div className='relative bg-white rounded-lg shadow-md overflow-hidden cursor-pointer hover:translate-y-[-10px] transition-all'> 
                <img src="https://i.pinimg.com/736x/b0/18/13/b01813e0e62bb7ed80ab2e8599614f4d.jpg" alt="" className='w-full h-48 object-cover'/>
                <div className='p-4'>
                 <h2 className='text-xl font-bold mb-2'>Title</h2>
                 <p className='text-gray-700 mb-4'>Description</p>
                 <button className='bg-blue-500 text-white px-4 py-2 rounded-md
                 hover:bg-blue-600'>Action</button>
                </div>
            <div className='absolute top-2 right-2 bg-red-500 text-white px-2 py-1 rounded-md'>100€</div>
            </div> 

             {/* cardre 4 */}
            <div className='relative bg-white rounded-lg shadow-md overflow-hidden cursor-pointer hover:translate-y-[-10px] transition-all'> 
                <img src="https://i.pinimg.com/736x/b0/18/13/b01813e0e62bb7ed80ab2e8599614f4d.jpg" alt="" className='w-full h-48 object-cover'/>
                <div className='p-4'>
                 <h2 className='text-xl font-bold mb-2'>Title</h2>
                 <p className='text-gray-700 mb-4'>Description</p>
                 <button className='bg-blue-500 text-white px-4 py-2 rounded-md
                 hover:bg-blue-600'>Action</button>
                </div>
            <div className='absolute top-2 right-2 bg-red-500 text-white px-2 py-1 rounded-md'>100€</div>
            </div> 

             {/* cardre 5 */}
            <div className='relative bg-white rounded-lg shadow-md overflow-hidden cursor-pointer hover:translate-y-[-10px] transition-all'> 
                <img src="https://i.pinimg.com/736x/b0/18/13/b01813e0e62bb7ed80ab2e8599614f4d.jpg" alt="" className='w-full h-48 object-cover'/>
                <div className='p-4'>
                 <h2 className='text-xl font-bold mb-2'>Title</h2>
                 <p className='text-gray-700 mb-4'>Description</p>
                 <button className='bg-blue-500 text-white px-4 py-2 rounded-md
                 hover:bg-blue-600'>Action</button>
                </div>
            <div className='absolute top-2 right-2 bg-red-500 text-white px-2 py-1 rounded-md'>100€</div>
            </div> 
            
             {/* cardre 6 */}
            <div className='relative bg-white rounded-lg shadow-md overflow-hidden cursor-pointer hover:translate-y-[-10px] transition-all'> 
                <img src="https://i.pinimg.com/736x/b0/18/13/b01813e0e62bb7ed80ab2e8599614f4d.jpg" alt="" className='w-full h-48 object-cover'/>
                <div className='p-4'>
                 <h2 className='text-xl font-bold mb-2'>Title</h2>
                 <p className='text-gray-700 mb-4'>Description</p>
                 <button className='bg-blue-500 text-white px-4 py-2 rounded-md
                 hover:bg-blue-600'>Action</button>
                </div>
            <div className='absolute top-2 right-2 bg-red-500 text-white px-2 py-1 rounded-md'>100€</div>
            </div>
        </div>
      </section>
    </div>
  );
        
};
export default LandingBody ;