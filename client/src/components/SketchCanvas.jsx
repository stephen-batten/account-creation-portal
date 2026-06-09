import { ReactSketchCanvas } from "react-sketch-canvas"
import { ChangeEvent, useRef, useState } from "react"
import { Button, Col, Row } from 'react-bootstrap'

import { FaPaintBrush } from "react-icons/fa"
import { IoIosColorPalette } from "react-icons/io"
import { BsEraserFill } from "react-icons/bs"

export default function SketchCanvas() {
  const [eraseMode, setEraseMode] = useState(false)
  const [strokeWidth, setStrokeWidth] = useState(5)
  const [eraserWidth, setEraserWidth] = useState(10)
  const [strokeColor, setStrokeColor] = useState("#000000")

  const handleEraserClick = () => {
    setEraseMode(true)
    ReactSketchCanvas.current?.eraseMode(true)
  };

  const handleBrushClick = () => {
    setEraseMode(false)
    ReactSketchCanvas.current?.eraseMode(false)
  };

  const handleStrokeWidthChange = (e) => {
    setStrokeWidth(+event.target.value)
  };

  const handleEraserWidthChange = (e) => {
    setEraserWidth(+event.target.value)
  };

  const handleStrokeColorChange = (e) => {
    setStrokeColor(event.target.value)
  };

  return (
    <div className="d-flex col justify-content-center p-2">
      <div className="me-5">
        <ReactSketchCanvas
        width="75vh"
        height="50vh"
        ref={ReactSketchCanvas}
        strokeWidth={strokeWidth}
        eraserWidth={eraserWidth}
        strokeColor={strokeColor}
      />
      </div>
      <div className="text-center col-2" style={{textDecoration:'none'}}>
        <Col>
            <Button
            type="button"
            variant='outline-dark'
            disabled={!eraseMode}
            onClick={handleBrushClick}
        >
          <FaPaintBrush />
        </Button>
        </Col>

        <Col className="mt-3">
          <input
            type="color"
            value={strokeColor}
            onChange={handleStrokeColorChange}
          />
        </Col>

        <Col>
          <label htmlFor="strokeWidth" className="form-label">
            Brush Size
          </label>
          <input
            type="range"
            className="form-range"
            min="1"
            max="50"
            step="1"
            id="strokeWidth"
            value={strokeWidth}
            onChange={handleStrokeWidthChange}
          />
        </Col>
        <div className="border-bottom mt-5 mb-5">

        </div>

        <Col>
          <Button
            type="button"
            variant='outline-dark'
            disabled={eraseMode}
            onClick={handleEraserClick}
          >
            <BsEraserFill />
          </Button>
        </Col>

        <Col>
          <label htmlFor="eraserWidth" className="form-label">
            Eraser Size
          </label>
          <input
            type="range"
            className="form-range"
            min="1"
            max="100"
            step="1"
            id="eraserWidth"
            value={eraserWidth}
            onChange={handleEraserWidthChange}
          />
        </Col>
      </div>
    </div>
  );
}