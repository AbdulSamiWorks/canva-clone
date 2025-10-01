import React, { useEffect, useState } from "react";
import "./Popups.css";

const ShapePropertiesPopup = ({ isOpen, onClose, canvasRef, mode = "add" }) => {
  const [shape, setShape] = useState("rectangle");
  const [width, setWidth] = useState(100);
  const [height, setHeight] = useState(100);
  const [fill, setFill] = useState("#ffffff");
  const [outlineWidth, setOutlineWidth] = useState(1);
  const [outlineColor, setOutlineColor] = useState("#000000");
  const [cornerRadius, setCornerRadius] = useState(0);

  useEffect(() => {
    if (isOpen && mode === "edit" && canvasRef?.current) {
      const props = canvasRef.current.getActiveProps?.();
      if (props && props.type === "shape") {
        setShape(props.shape || "rectangle");
        setWidth(Math.round(props.width || 100));
        setHeight(Math.round(props.height || 100));
        setFill(props.fill || "#ffffff");
        setOutlineColor(props.stroke || "#000000");
        setOutlineWidth(props.strokeWidth || 0);
        setCornerRadius(props.cornerRadius || 0);
      }
    }
  }, [isOpen, mode, canvasRef]);

  if (!isOpen) return null;

  // Handler for applying changes to the active shape
  const handleApply = () => {
    const api = canvasRef?.current;
    if (!api) return;

    const shapeData = {
      fill,
      stroke: outlineColor,
      strokeWidth: Number(outlineWidth),
      width: Number(width),
      height: Number(height),
      cornerRadius: Number(cornerRadius),
    };

    api.updateActiveShape(shapeData);
    onClose();
  };

  // Handler for adding a new shape
  const handleAdd = () => {
    const api = canvasRef?.current;
    if (!api) return;

    const shapeData = {
      shape,
      fill,
      stroke: outlineColor,
      strokeWidth: Number(outlineWidth),
      width: Number(width),
      height: Number(height),
      ...(shape === "rectangle" && {
        rx: Number(cornerRadius),
        ry: Number(cornerRadius),
        cornerRadius: Number(cornerRadius),
      }),
    };

    console.log("ShapePropertiesPopup handleAdd called with:", shapeData);
    api.addShape(shapeData);

    // Fallback to force corner radius if addShape ignored it
    if (api.updateActiveShape && shape === "rectangle") {
      requestAnimationFrame(() => {
        api.updateActiveShape({
          rx: Number(cornerRadius),
          ry: Number(cornerRadius),
          cornerRadius: Number(cornerRadius),
        });
      });
    }

    onClose();
  };

  // Handler for deleting the active shape
  const handleDelete = () => {
    const api = canvasRef?.current;
    if (!api) return;
    api.deleteActive();
    onClose();
  };

  return (
    <div className="popup-overlay">
      <div className="popup-container shape-properties-popup">
        <div className="popup-header">
          <h3>Shape Properties</h3>
          <button className="close-button" onClick={onClose}>
            ×
          </button>
        </div>
        <div className="popup-content">
          <div className="property-group">
            <label>Shape Type</label>
            <select
              className="shape-type-select"
              value={shape}
              onChange={(e) => setShape(e.target.value)}
            >
              <option value="rectangle">Rectangle</option>
              <option value="circle">Circle</option>
              <option value="square">Square</option>
              <option value="triangle">Triangle</option>
              <option value="ellipse">Ellipse</option>
            </select>
          </div>

          <div className="property-row">
            <div className="property-group half-width">
              <label>Width (px)</label>
              <input
                type="number"
                className="dimension-input"
                min="10"
                value={width}
                onChange={(e) => setWidth(Number(e.target.value))}
              />
            </div>
            <div className="property-group half-width">
              <label>Height (px)</label>
              <input
                type="number"
                className="dimension-input"
                min="10"
                value={height}
                onChange={(e) => setHeight(Number(e.target.value))}
              />
            </div>
          </div>

          <div className="property-group">
            <label>Fill Color</label>
            <input
              type="color"
              className="color-picker"
              value={fill}
              onChange={(e) => setFill(e.target.value)}
            />
          </div>

          {(mode === "add" || (mode === "edit" && shape === "rectangle")) && (
            <div className="property-group">
              <label>Outline</label>
              <div className="property-row">
                <div className="property-group half-width">
                  <label>Width</label>
                  <input
                    type="number"
                    className="outline-width-input"
                    min="0"
                    max="20"
                    value={outlineWidth}
                    onChange={(e) => setOutlineWidth(Number(e.target.value))}
                  />
                </div>
                <div className="property-group half-width">
                  <label>Color</label>
                  <input
                    type="color"
                    className="outline-color-picker"
                    value={outlineColor}
                    onChange={(e) => setOutlineColor(e.target.value)}
                  />
                </div>
              </div>
            </div>
          )}

          {shape === "rectangle" && (
            <div className="property-group">
              <label>Corner Radius</label>
              <input
                type="range"
                className="corner-radius-slider"
                min="0"
                max="50"
                value={cornerRadius}
                onChange={(e) => setCornerRadius(Number(e.target.value))}
              />
            </div>
          )}
        </div>
        <div className="popup-footer">
          {mode === "edit" ? (
            <>
              <button className="apply-button" style={{ background: 'red' }} onClick={handleDelete}>
                Delete
              </button>
              <button className="apply-button" onClick={handleApply}>
                Apply
              </button>

            </>
          ) : (
            <button className="apply-button" onClick={handleAdd}>
              Add
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default ShapePropertiesPopup;
