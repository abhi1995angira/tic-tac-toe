import React from 'react'

const Grid = () => {
  return (
    <>
        {/*Main Game Board */}
        <div className="relative bg-surface-container-high p-board-gap rounded-3xl shadow-lg border border-outline-variant/30">
        <div className="grid grid-cols-3 gap-board-gap w-[320px] h-[320px] md:w-[400px] md:h-[400px]">
        {/*Cell 1 */}
        <div className="bg-surface-container-low rounded-2xl board-cell-inner-shadow flex items-center justify-center cursor-pointer hover:bg-white transition-colors group">
        <span className="google-icons text-primary text-6xl md:text-7xl marker-shadow-indigo" data-icon="close">close</span>
        </div>
        {/*Cell 2 */}
        <div className="bg-surface-container-low rounded-2xl board-cell-inner-shadow flex items-center justify-center cursor-pointer hover:bg-white transition-colors group">
        {/*Empty */}
        </div>
        {/*Cell 3 */}
        <div className="bg-surface-container-low rounded-2xl board-cell-inner-shadow flex items-center justify-center cursor-pointer hover:bg-white transition-colors group">
        <span className="google-icons text-secondary-container text-5xl md:text-6xl marker-shadow-coral" data-icon="circle">circle</span>
        </div>
        {/*Cell 4 */}
        <div className="bg-surface-container-low rounded-2xl board-cell-inner-shadow flex items-center justify-center cursor-pointer hover:bg-white transition-colors group">
        {/*Empty */}
        </div>
        {/*Cell 5 */}
        <div className="bg-surface-container-low rounded-2xl board-cell-inner-shadow flex items-center justify-center cursor-pointer hover:bg-white transition-colors group">
        <span className="google-icons text-primary text-6xl md:text-7xl marker-shadow-indigo" data-icon="close">close</span>
        </div>
        {/*Cell 6 */}
        <div className="bg-surface-container-low rounded-2xl board-cell-inner-shadow flex items-center justify-center cursor-pointer hover:bg-white transition-colors group">
        {/*Empty */}
        </div>
        {/*Cell 7 */}
        <div className="bg-surface-container-low rounded-2xl board-cell-inner-shadow flex items-center justify-center cursor-pointer hover:bg-white transition-colors group">
        <span className="google-icons text-secondary-container text-5xl md:text-6xl marker-shadow-coral" data-icon="circle">circle</span>
        </div>
        {/*Cell 8 */}
        <div className="bg-surface-container-low rounded-2xl board-cell-inner-shadow flex items-center justify-center cursor-pointer hover:bg-white transition-colors group">
        {/*Empty */}
        </div>
        {/*Cell 9 */}
        <div className="bg-surface-container-low rounded-2xl board-cell-inner-shadow flex items-center justify-center cursor-pointer hover:bg-white transition-colors group">
        <span className="google-icons text-primary text-6xl md:text-7xl marker-shadow-indigo" data-icon="close">close</span>
        </div>
        </div>
        </div>
    </>
  )
}

export default Grid