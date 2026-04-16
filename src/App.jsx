import { useState } from 'react'
import './App.css'

function App() {
  const [win, setWin] = useState(false);
  const [bottles, setBottles] = useState([{ id: 1, colors: ['red', 'blue', 'orange', 'red'], }, { id: 2, colors: ['orange', 'red', 'blue', 'orange'], }, { id: 3, colors: ['blue', 'orange', 'red', 'blue'] }, { id: 4, colors: [] }, { id: 5, colors: [] }])

  const [selectedBottle, setSelectedBottle] = useState(null);
  const handleSelectedBottle = (bottleId) => {
    if (selectedBottle === null) {
      setSelectedBottle(bottleId)
    } else if (selectedBottle === bottleId) {
      setSelectedBottle(null)
    } else {
      handleMove(bottleId)
      setSelectedBottle(null)
    }
  }

  const bottleCapacity = 4
  const handleMove = (bottleId) => {
    if (win) return;

    const sourceBottle = bottles.find((item) => item.id === selectedBottle);
    const destinationBottle = bottles.find((item) => item.id === bottleId);
    const sourceCount = sourceBottle.colors.length;
    const destinationCount = destinationBottle.colors.length;


    if (sourceCount === 0) return;
    if (destinationCount === bottleCapacity) return;
    if (destinationCount !== 0) {
      if (sourceBottle.colors[sourceCount - 1] !== destinationBottle.colors[destinationCount - 1]) return
    }

    const movingColor = sourceBottle.colors[sourceBottle.colors.length - 1];
    let count = 0;
    let index = sourceCount - 1;
    while (index >= 0 && sourceBottle.colors[index] === movingColor) {
      count++;
      index--;
    }

    const space = bottleCapacity - destinationCount;
    const moveCount = Math.min(count, space)

    const newBottles = bottles.map((item) => {
      if (item.id === destinationBottle.id) {

        return { ...item, colors: [...item.colors, ...Array(moveCount).fill(movingColor)] }
      } else if (item.id === sourceBottle.id) {
        return { ...item, colors: item.colors.slice(0, -moveCount) }
      }
      return item
    })

    setBottles(newBottles)
    checkWinCondition(newBottles);
  }

  const checkWinCondition = (updateBottles) => {
    const allBottlesWin = updateBottles.every((item) => {
      if (item.colors.length === 0) return true;

      if (item.colors.length === bottleCapacity) {
        return item.colors.every((color) => color === item.colors[0])
      }
      return false
    })

    const hasAnyColor = updateBottles.some((item) => item.colors.length > 0)

    setWin(allBottlesWin && hasAnyColor)
  }

  const colorMap = {
    red: ["#ff3b3b", "#b30000"],
    blue: ["#4dabf7", "#1c7ed6"],
    lime: ["#38d9a9", "#099268"],
    yellow: ["#ffd43b", "#e0a800"],
    orange: ["#ff922b", "#d9480f"],
    pink: ["#ff6bcb", "#c2255c"],
  };
  return (
    <>
      <div className='bottles-container'>
        {bottles.map((item) => (
          <div key={item.id} className={`bottle-container ${selectedBottle === item.id ? "selected-bottle-container" : "unselected-bottle-container"}`} onClick={() => handleSelectedBottle(item.id)}>

            {item.colors.map((color, index) => {
              const [light, dark] = colorMap[color] || ["#ccc", "#999"];
              return (
                <div
                  key={index}
                  style={{
                    background: `linear-gradient(90deg, ${light}, ${dark})`,
                    width: '100px',
                    height: '50px'
                  }}
                  className={`${index === 0 ? "last-color-container" : ""} `}
                />
              );
            })}
          </div>
        ))}
      </div >
    </>
  )
}

export default App
