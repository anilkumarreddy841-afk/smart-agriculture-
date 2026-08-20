import { motion } from 'framer-motion'
import { useState } from 'react'
import { MessageCircle, Send } from 'lucide-react'

export default function ChatWidget() {
    const [isOpen, setIsOpen] = useState(false)
    const [messages, setMessages] = useState([
        { id: 1, text: 'Hi! How can we help you today?', sender: 'bot' },
    ])
    const [input, setInput] = useState('')

    const handleSend = () => {
        if (input.trim()) {
            setMessages([...messages, { id: messages.length + 1, text: input, sender: 'user' }])
            setInput('')
            // Simulate bot response
            setTimeout(() => {
                setMessages(prev => [...prev, { id: prev.length + 1, text: 'Thanks for your message! Our team will get back to you soon.', sender: 'bot' }])
            }, 1000)
        }
    }

    return (
        <div className="fixed bottom-4 right-4 z-40">
            {/* Chat Window */}
            {isOpen && (
                <motion.div
                    className="mb-4 w-80 bg-white rounded-lg shadow-2xl overflow-hidden flex flex-col h-96"
                    initial={{ opacity: 0, scale: 0.8, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.8, y: 20 }}
                >
                    {/* Header */}
                    <div className="bg-gradient-to-r from-primary to-secondary text-white p-4 flex items-center justify-between">
                        <h3 className="font-bold">Chat Support</h3>
                        <button onClick={() => setIsOpen(false)} className="text-white hover:text-gray-200">✕</button>
                    </div>

                    {/* Messages */}
                    <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50">
                        {messages.map((msg) => (
                            <motion.div
                                key={msg.id}
                                className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                            >
                                <div className={`max-w-xs px-4 py-2 rounded-lg ${msg.sender === 'user'
                                        ? 'bg-primary text-white rounded-br-none'
                                        : 'bg-white text-gray-900 rounded-bl-none border border-gray-200'
                                    }`}>
                                    {msg.text}
                                </div>
                            </motion.div>
                        ))}
                    </div>

                    {/* Input */}
                    <div className="p-4 border-t flex gap-2">
                        <input
                            type="text"
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                            placeholder="Type message..."
                            className="flex-1 border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:border-primary"
                        />
                        <button
                            onClick={handleSend}
                            className="bg-primary text-white p-2 rounded-lg hover:bg-primary/90 transition-colors"
                        >
                            <Send size={20} />
                        </button>
                    </div>
                </motion.div>
            )}

            {/* Chat Button */}
            <motion.button
                onClick={() => setIsOpen(!isOpen)}
                className="bg-gradient-to-r from-primary to-secondary text-white rounded-full p-4 shadow-lg hover:shadow-xl transition-all"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
            >
                <MessageCircle size={24} />
            </motion.button>
        </div>
    )
}
