import Menu from './Menu'
import TetrisLogic from "./TetrisLogic"

import { useGameOver } from '../hooks/useGameOver'

const Game = ({ rows, columns}) => {
    const [gameOver, setGameOver, resetGameOver] = useGameOver()

    const start = () => resetGameOver()

    return (
        <div className='Game'>
            {gameOver ? (
                <Menu onClick={start} />
            ): (
                <TetrisLogic rows={rows} columns={columns} setGameOver={setGameOver}/>
            )}
        </div>
    )
}

export default Game