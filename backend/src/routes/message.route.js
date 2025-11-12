import express from 'express';

const router = express.Router();

router.get("/send", (req, res) => {
    res.send("Send message to endpoint");
})

export default router;