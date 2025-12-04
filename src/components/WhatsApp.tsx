import { useState } from 'react';
import { MessageCircle, Send, Users, Bell, Package } from 'lucide-react';

interface Message {
  id: string;
  customer: string;
  phone: string;
  message: string;
  type: 'sent' | 'received';
  timestamp: string;
}

export function WhatsApp() {
  const [selectedCustomer, setSelectedCustomer] = useState<string | null>(null);
  const [messageText, setMessageText] = useState('');
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      customer: 'John Doe',
      phone: '+1234567890',
      message: 'When will my order arrive?',
      type: 'received',
      timestamp: '10:30 AM',
    },
    {
      id: '2',
      customer: 'John Doe',
      phone: '+1234567890',
      message: 'Your order #ORD-001 has been shipped and will arrive in 2-3 days.',
      type: 'sent',
      timestamp: '10:35 AM',
    },
    {
      id: '3',
      customer: 'Jane Smith',
      phone: '+1234567891',
      message: 'Do you have this in blue?',
      type: 'received',
      timestamp: '11:20 AM',
    },
  ]);

  const customers = [
    { name: 'John Doe', phone: '+1234567890', lastMessage: 'Your order #ORD-001 has been...', unread: 0 },
    { name: 'Jane Smith', phone: '+1234567891', lastMessage: 'Do you have this in blue?', unread: 1 },
    { name: 'Bob Johnson', phone: '+1234567892', lastMessage: 'Thank you!', unread: 0 },
    { name: 'Alice Brown', phone: '+1234567893', lastMessage: 'What are your business hours?', unread: 2 },
  ];

  const quickMessages = [
    { label: 'Order Confirmation', text: 'Thank you for your order! We have received it and will process it shortly.' },
    { label: 'Shipped', text: 'Great news! Your order has been shipped. You can track it with tracking number: TRACK123456' },
    { label: 'Delivered', text: 'Your order has been delivered! We hope you enjoy your purchase.' },
    { label: 'Low Stock Alert', text: 'Item back in stock! The product you were interested in is now available.' },
  ];

  const customerMessages = messages.filter(
    m => selectedCustomer && (m.phone === selectedCustomer)
  );

  const sendMessage = (text: string) => {
    if (!selectedCustomer || !text.trim()) return;

    const customer = customers.find(c => c.phone === selectedCustomer);
    if (!customer) return;

    const newMessage: Message = {
      id: Date.now().toString(),
      customer: customer.name,
      phone: selectedCustomer,
      message: text,
      type: 'sent',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages([...messages, newMessage]);
    setMessageText('');
    
    alert(`WhatsApp message sent to ${customer.name} (${selectedCustomer}):\n\n"${text}"`);
  };

  const sendBulkMessage = (type: string) => {
    let message = '';
    switch (type) {
      case 'promotion':
        message = '🎉 Special Offer! Get 20% off on all products this weekend. Shop now!';
        break;
      case 'newProduct':
        message = '🆕 New products just arrived! Check out our latest collection.';
        break;
      case 'reminder':
        message = '🛒 You have items in your cart. Complete your purchase today!';
        break;
    }
    
    alert(`Bulk WhatsApp message sent to all customers:\n\n"${message}"`);
  };

  return (
    <div className="p-8 h-full flex flex-col">
      <div className="mb-6">
        <h1 className="text-gray-900 mb-2">WhatsApp Integration</h1>
        <p className="text-gray-600">Communicate with customers via WhatsApp</p>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <button
          onClick={() => sendBulkMessage('promotion')}
          className="bg-white p-4 rounded-lg border border-gray-200 hover:border-green-500 hover:shadow-md transition-all text-left"
        >
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
              <Bell className="w-5 h-5 text-green-600" />
            </div>
            <p className="text-gray-900">Send Promotion</p>
          </div>
          <p className="text-gray-500 text-sm">Broadcast promotional messages to all customers</p>
        </button>

        <button
          onClick={() => sendBulkMessage('newProduct')}
          className="bg-white p-4 rounded-lg border border-gray-200 hover:border-green-500 hover:shadow-md transition-all text-left"
        >
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
              <Package className="w-5 h-5 text-blue-600" />
            </div>
            <p className="text-gray-900">New Products</p>
          </div>
          <p className="text-gray-500 text-sm">Announce new product arrivals</p>
        </button>

        <button
          onClick={() => sendBulkMessage('reminder')}
          className="bg-white p-4 rounded-lg border border-gray-200 hover:border-green-500 hover:shadow-md transition-all text-left"
        >
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
              <Users className="w-5 h-5 text-purple-600" />
            </div>
            <p className="text-gray-900">Cart Reminder</p>
          </div>
          <p className="text-gray-500 text-sm">Send cart abandonment reminders</p>
        </button>
      </div>

      {/* Chat Interface */}
      <div className="flex-1 flex gap-6 bg-white rounded-lg border border-gray-200 overflow-hidden">
        {/* Customer List */}
        <div className="w-80 border-r border-gray-200 flex flex-col">
          <div className="p-4 border-b border-gray-200">
            <h2 className="text-gray-900">Conversations</h2>
          </div>
          <div className="flex-1 overflow-y-auto">
            {customers.map((customer) => (
              <button
                key={customer.phone}
                onClick={() => setSelectedCustomer(customer.phone)}
                className={`w-full p-4 border-b border-gray-100 hover:bg-gray-50 transition-colors text-left ${
                  selectedCustomer === customer.phone ? 'bg-blue-50' : ''
                }`}
              >
                <div className="flex items-start justify-between mb-2">
                  <p className="text-gray-900">{customer.name}</p>
                  {customer.unread > 0 && (
                    <span className="bg-green-600 text-white text-xs px-2 py-1 rounded-full">
                      {customer.unread}
                    </span>
                  )}
                </div>
                <p className="text-gray-500 text-sm truncate">{customer.lastMessage}</p>
                <p className="text-gray-400 text-xs mt-1">{customer.phone}</p>
              </button>
            ))}
          </div>
        </div>

        {/* Chat Area */}
        <div className="flex-1 flex flex-col">
          {selectedCustomer ? (
            <>
              {/* Chat Header */}
              <div className="p-4 border-b border-gray-200">
                <p className="text-gray-900">
                  {customers.find(c => c.phone === selectedCustomer)?.name}
                </p>
                <p className="text-gray-500 text-sm">{selectedCustomer}</p>
              </div>

              {/* Messages */}
              <div className="flex-1 overflow-y-auto p-4 space-y-4">
                {customerMessages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`flex ${msg.type === 'sent' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`max-w-md px-4 py-2 rounded-lg ${
                        msg.type === 'sent'
                          ? 'bg-green-600 text-white'
                          : 'bg-gray-100 text-gray-900'
                      }`}
                    >
                      <p className="mb-1">{msg.message}</p>
                      <p className={`text-xs ${msg.type === 'sent' ? 'text-green-100' : 'text-gray-500'}`}>
                        {msg.timestamp}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Quick Messages */}
              <div className="p-4 border-t border-gray-200">
                <p className="text-gray-600 text-sm mb-2">Quick Messages</p>
                <div className="flex gap-2 flex-wrap mb-3">
                  {quickMessages.map((qm) => (
                    <button
                      key={qm.label}
                      onClick={() => sendMessage(qm.text)}
                      className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm hover:bg-gray-200 transition-colors"
                    >
                      {qm.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Message Input */}
              <div className="p-4 border-t border-gray-200">
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={messageText}
                    onChange={(e) => setMessageText(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && sendMessage(messageText)}
                    placeholder="Type your message..."
                    className="flex-1 px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                  />
                  <button
                    onClick={() => sendMessage(messageText)}
                    className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors flex items-center gap-2"
                  >
                    <Send className="w-5 h-5" />
                    Send
                  </button>
                </div>
              </div>
            </>
          ) : (
            <div className="flex-1 flex items-center justify-center text-gray-400">
              <div className="text-center">
                <MessageCircle className="w-16 h-16 mx-auto mb-4" />
                <p>Select a conversation to start messaging</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
