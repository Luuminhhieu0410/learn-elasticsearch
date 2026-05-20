import express from 'express';
import multer from 'multer';
import path from "path";
import {event} from './utils/event.js'
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, "./uploads")

    },

    filename: (req, file, cb) => {
        const ext = path.extname(file.originalname)

        cb(null, Date.now() + ext)
    }
})

const upload = multer({ storage })
const app = express();
app.post('/file', upload.single('file'), (req, res) => {
    event.emit('sendfile', req.file)
    res.status(200).send('File uploaded successfully');
})
app.listen(9000);
