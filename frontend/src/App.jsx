import React, { useState, useEffect, useRef } from 'react'
import socket from './socket'

export default function App() {
  const [name, setName] = useState('')
  const [joined, setJoined] = useState(false)
  const [message, setMessage] = useState('')
  const [messages, setMessages] = useState([])
  const boxRef = useRef()

  useEffect(() => {
    socket.on('message', (m) => {
      setMessages(prev => [...prev, { type: 'msg', ...m }])
    })
    socket.on('systemMessage', (m) => {
      setMessages(prev => [...prev, { type: 'sys', ...m }])
    })
    return () => {
      socket.off('message')
      socket.off('systemMessage')
    }
  }, [])

  useEffect(() => {
    // scroll to bottom on new message
    if (boxRef.current) {
      boxRef.current.scrollTop = boxRef.current.scrollHeight
    }
  }, [messages])

  function handleJoin(e) {
    e.preventDefault()
    if (!name) return
    socket.emit('join', name)
    setJoined(true)
  }

  function sendMessage(e) {
    e.preventDefault()
    if (!message.trim()) return
    const msg = { name, text: message.trim(), time: new Date().toLocaleTimeString() }
    socket.emit('message', msg)
    setMessages(prev => [...prev, { type: 'msg', ...msg }])
    setMessage('')
  }

  return (
    <div className="container">
      <h1>Real-Time Chat</h1>
      {!joined ? (
        <form onSubmit={handleJoin} className="joinForm">
          <input placeholder="Enter your name..." value={name} onChange={e => setName(e.target.value)} />
          <button type="submit">Join</button>
        </form>
      ) : (
        <div className="chatArea">
          <div className="messages" ref={boxRef}>
            {messages.map((m, idx) => (
              <div key={idx} className={m.type === 'sys' ? 'sys' : 'msg'}>
                {m.type === 'msg' ? <><strong>{m.name}</strong> [{m.time}]: {m.text}</> : <em>{m.text}</em>}
              </div>
            ))}
          </div>
          <form onSubmit={sendMessage} className="sendForm">
            <input placeholder="Type your message..." value={message} onChange={e => setMessage(e.target.value)} />
            <button type="submit">Send</button>
          </form>
        </div>
      )}
    </div>
  )
}
