import { Server } from 'socket.io'
import connectDB from './db.js'
import Document from './models/Document.js'

connectDB()

const PORT = 9000

const io = new Server(PORT, {
  cors: {
    origin: 'http://localhost:3000',
    methods: ['GET', 'POST']
  }
})

io.on('connection', socket => {

  socket.on('get-document', async documentId => {
    const document = await findOrCreateDocument(documentId)
    socket.join(documentId)
    socket.emit('load-document', document.data)
  })

  socket.on('send-changes', (documentId, delta) => {
    socket.to(documentId).emit('receive-changes', delta)
  })

  socket.on('save-document', async (documentId, data) => {
    await Document.findByIdAndUpdate(documentId, { data })
  })
})

async function findOrCreateDocument(id) {
  if (!id) return
  const document = await Document.findById(id)
  if (document) return document
  return await Document.create({ _id: id, data: {} })
}

console.log(`Socket server running on port ${PORT}`)
