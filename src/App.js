import { useRef, useState } from 'react';
import './App.css';
import TopBar from './components/TopBar/TopBar';
import LeftMenu from './components/LeftMenu/LeftMenu';
import Canvas from './components/Canvas/Canvas';
import PopupManager from './components/Popups/PopupManager';
import LayerPanel from './components/LayerPanel/LayerPanel';

function App() {
  const canvasRef = useRef(null);
  const [activePopup, setActivePopup] = useState(null);
  const [popupMode, setPopupMode] = useState('add'); // 'add' | 'edit'
  const [layers, setLayers] = useState([]);


  const openPopup = (popupType, mode = 'add') => {
    setActivePopup(popupType);
    setPopupMode(mode);
  };

  const closePopup = () => {
    setActivePopup(null);
  };

  const handleLayersChange = (newLayers) => {
    setLayers(newLayers);
  };

 
   // request to edit an object on canvas
  const handleEditRequest = (type) => {
    if (type) openPopup(type, 'edit');
  };


  // delete layer by id
  const deleteLayer = (layerId) => {
    canvasRef.current?.deleteById(layerId);
  };

  // move layer up/down
  const moveLayerUp = (layerId) => {
    canvasRef.current?.bringForwardById(layerId);
  };

  // move layer down
  const moveLayerDown = (layerId) => {
    canvasRef.current?.sendBackwardById(layerId);
  };

  // toggle lock/unlock layer
  const toggleLockLayer = (layerId) => {
    const target = layers.find(l => l.id === layerId);
    if (!target) return;
    if (target.locked) {
      canvasRef.current?.unlockById(layerId);
    } else {
      canvasRef.current?.selectById(layerId);
      canvasRef.current?.lockActive();
    }
  };

   // toggle show/hide layer
  const toggleLayerVisibility = (layerId) => {
    const target = layers.find(l => l.id === layerId);
    if (!target) return;
    canvasRef.current?.setVisibilityById(layerId, !target.visible);
  };
 
  // select layer on canvas
  const selectLayer = (layerId) => {
    
    canvasRef.current?.selectById(layerId);
  };

  return (
    <div className="App">
      <TopBar />
      <div className="main-container">
        <LeftMenu openPopup={openPopup} />
        <Canvas
          ref={canvasRef}
          onLayersChange={handleLayersChange}
          onObjectEditRequest={handleEditRequest}
        />
        <LayerPanel
          layers={layers}
          onDeleteLayer={deleteLayer}
          onMoveLayerUp={moveLayerUp}
          onMoveLayerDown={moveLayerDown}
          onToggleLock={toggleLockLayer}
          onToggleVisibility={toggleLayerVisibility}
          onSelectLayer={selectLayer}
        />
      </div>
      <PopupManager activePopup={activePopup} closePopup={closePopup} canvasRef={canvasRef} mode={popupMode} />
    </div>
  );
}

export default App;
