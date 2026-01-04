import { useEffect, useRef } from 'react'
import { Box } from '@mui/material'
import Quill from 'quill'
import 'quill/dist/quill.snow.css'
import { styled } from '@mui/material/styles'
import './Editor.css'
import { io } from 'socket.io-client'
import { useParams } from 'react-router-dom'

const toolbarOptions = [
  ['bold', 'italic', 'underline', 'strike'],
  ['blockquote', 'code-block'],
  [{ header: [1, 2, 3, 4, 5, 6, false] }],
  [{ list: 'ordered', }, { list: 'bullet' }],
  [{ script: 'sub' }, { script: 'super' }],
  [{ indent: '-1' }, { indent: '+1' }],
  [{ direction: 'rtl' }],
  [{ size: ['small', false, 'large', 'huge'] }],
  [{ color: [] }, { background: [] }],
  [{ font: [] }],
  [{ align: [] }],
  ['clean']
]

const Component = styled(Box)({
  minHeight: '100vh',
  backgroundColor: 'white'
})

const Editor = () => {
  const containerRef = useRef(null)
  const quillRef = useRef(null)
  const socketRef = useRef(null)
  const { id: documentId } = useParams()

  // Init Quill
  useEffect(() => {
    if (!containerRef.current) return

    quillRef.current = new Quill(containerRef.current, {
      theme: 'snow',
      modules: { toolbar: toolbarOptions }
    })

    quillRef.current.disable()
    quillRef.current.setText('Loading...')
  }, [])

  // Init Socket
  useEffect(() => {
    socketRef.current = io('http://localhost:9000')
    return () => socketRef.current.disconnect()
  }, [])

  // Load document
  useEffect(() => {
    if (!socketRef.current || !quillRef.current) return

    const socket = socketRef.current
    const quill = quillRef.current

    socket.emit('get-document', documentId)

    socket.on('load-document', document => {
      quill.setContents(document)
      quill.enable()
    })

    return () => socket.off('load-document')
  }, [documentId])

  // Send changes
  useEffect(() => {
    if (!socketRef.current || !quillRef.current) return

    const socket = socketRef.current
    const quill = quillRef.current

    const handler = (delta, oldDelta, source) => {
      if (source !== 'user') return
      socket.emit('send-changes', documentId, delta)
    }

    quill.on('text-change', handler)
    return () => quill.off('text-change', handler)
  }, [documentId])

  // Receive changes
  useEffect(() => {
    if (!socketRef.current || !quillRef.current) return

    const socket = socketRef.current
    const quill = quillRef.current

    socket.on('receive-changes', delta => {
      quill.updateContents(delta)
    })

    return () => socket.off('receive-changes')
  }, [])

  // Autosave
  useEffect(() => {
    if (!socketRef.current || !quillRef.current) return

    const interval = setInterval(() => {
      socketRef.current.emit(
        'save-document',
        documentId,
        quillRef.current.getContents()
      )
    }, 2000)

    return () => clearInterval(interval)
  }, [documentId])

  return (
    <Component>
      <Box ref={containerRef} className="container" />
    </Component>
  )
}

export default Editor
