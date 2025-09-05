const TetrisScore = require("../model/tetrisScore")

exports.saveScore = async (req, res) => {
    try {
        const {score} = req.body;

        const newScore = new TetrisScore({
            user:req.user.id,
            score
        })

        await newScore.save()
        res.status(201).json({message:"Score Saved", score: newScore})
    } catch (err) {
        res.status(500).json({ message: "Erroe saving score", error})
    }
}


exports.getScores = async (req, res) => {
    try {
        const scores = await TetrisScore.find().populate('user', 'username')
            .sort({score: -1})
            .limit(10);

        res.json(scores)
    } catch (err) {
        res.status(500).json({message:"Error fetching leaderboard", error})
    }
}