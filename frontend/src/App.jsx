import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { updateFormFields, addChatMessage, setLoading, resetForm } from './store';
import { Bot, User, Send, Calendar, Clock, Users, MessageSquare, ShieldCheck, RefreshCw } from 'lucide-react';

export default function App() {
  const dispatch = useDispatch();
  const { formState, chatHistory, loading } = useSelector((state) => state.crm);
  const [inputMessage, setInputMessage] = useState('');

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!inputMessage.trim() || loading) return;

    const userMsg = inputMessage;
    setInputMessage('');
    
    // 1. Post local user chat entry
    dispatch(addChatMessage({ role: 'user', content: userMsg }));
    dispatch(setLoading(true));

    try {
      // 2. Call our FastAPI pipeline endpoint
      const response = await fetch('http://127.0.0.1:8000/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: userMsg,
          chat_history: chatHistory,
          current_form_state: formState
        }),
      });

      const data = await response.json();

      if (response.ok) {
        // 3. Dispatch AI response and structure mutations to Redux store
        dispatch(addChatMessage({ role: 'assistant', content: data.response }));
        if (data.form_state) {
          dispatch(updateFormFields(data.form_state));
        }
      } else {
        dispatch(addChatMessage({ role: 'assistant', content: `Error: ${data.detail || 'Failed process request'}` }));
      }
    } catch (err) {
      dispatch(addChatMessage({ role: 'assistant', content: 'Connection error. Check that backend API server is running.' }));
    } finally {
      dispatch(setLoading(false));
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100vh', backgroundColor: '#f1f5f9' }}>
      {/* Header bar */}
      <header style={{ padding: '16px 24px', backgroundColor: '#ffffff', borderBottom: '1px solid #e2e8f0', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h1 style={{ fontSize: '20px', fontWeight: 600, color: '#0f172a' }}>Log HCP Interaction</h1>
        <button onClick={() => dispatch(resetForm())} style={{ padding: '8px 12px', borderRadius: '6px', border: '1px solid #cbd5e1', backgroundColor: '#fff', display: 'flex', alignItems: 'center', gap: '6px', cursor: 'pointer', fontSize: '14px', color: '#64748b' }}>
          <RefreshCw size={16} /> Reset Dashboard
        </button>
      </header>

      {/* Main Workspace Split Layout */}
      <div style={{ display: 'flex', flex: 1, overflow: 'hidden', padding: '20px', gap: '20px' }}>
        
        {/* Left Side: Interaction Details Form View */}
        <div style={{ flex: 1.4, backgroundColor: '#ffffff', borderRadius: '12px', border: '1px solid #e2e8f0', padding: '24px', overflowY: 'auto', boxShadow: '0 1px 3px rgba(0,0,0,0.05)' }}>
          <h2 style={{ fontSize: '16px', fontWeight: 600, marginBottom: '20px', color: '#334155', borderBottom: '1px solid #f1f5f9', paddingBottom: '10px' }}>Interaction Details</h2>
          
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '16px' }}>
            <div>
              <label style={{ display: 'block', fontSize: '13px', fontWeight: 500, color: '#64748b', marginBottom: '6px' }}>HCP Name</label>
              <input type="text" value={formState.hcp_name} readOnly placeholder="Populated via AI Assistant..." style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #cbd5e1', backgroundColor: '#f8fafc', color: '#334155' }} />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '13px', fontWeight: 500, color: '#64748b', marginBottom: '6px' }}>Interaction Type</label>
              <input type="text" value={formState.interaction_type} readOnly style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #cbd5e1', backgroundColor: '#f8fafc' }} />
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '16px' }}>
            <div>
              <label style={{ display: 'block', fontSize: '13px', fontWeight: 500, color: '#64748b', marginBottom: '6px' }}><Calendar size={14} inline /> Date</label>
              <input type="text" value={formState.date} readOnly style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #cbd5e1', backgroundColor: '#f8fafc' }} />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '13px', fontWeight: 500, color: '#64748b', marginBottom: '6px' }}><Clock size={14} inline /> Time</label>
              <input type="text" value={formState.time} readOnly style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #cbd5e1', backgroundColor: '#f8fafc' }} />
            </div>
          </div>

          <div style={{ marginBottom: '16px' }}>
            <label style={{ display: 'block', fontSize: '13px', fontWeight: 500, color: '#64748b', marginBottom: '6px' }}><Users size={14} inline /> Attendees</label>
            <input type="text" value={formState.attendees} readOnly placeholder="No additional attendees..." style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #cbd5e1', backgroundColor: '#f8fafc' }} />
          </div>

          <div style={{ marginBottom: '16px' }}>
            <label style={{ display: 'block', fontSize: '13px', fontWeight: 500, color: '#64748b', marginBottom: '6px' }}><MessageSquare size={14} inline /> Topics Discussed</label>
            <textarea value={formState.topics_discussed} readOnly rows={3} placeholder="Key discussion metrics will appear here..." style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #cbd5e1', backgroundColor: '#f8fafc', resize: 'none' }} />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '20px' }}>
            <div>
              <label style={{ display: 'block', fontSize: '13px', fontWeight: 500, color: '#64748b', marginBottom: '6px' }}>Materials Shared</label>
              <input type="text" value={formState.materials_shared} readOnly placeholder="None" style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #cbd5e1', backgroundColor: '#f8fafc' }} />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '13px', fontWeight: 500, color: '#64748b', marginBottom: '6px' }}>Samples Distributed</label>
              <input type="text" value={formState.samples_distributed} readOnly placeholder="None" style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #cbd5e1', backgroundColor: '#f8fafc' }} />
            </div>
          </div>

          <div style={{ marginBottom: '20px' }}>
            <label style={{ display: 'block', fontSize: '13px', fontWeight: 500, color: '#64748b', marginBottom: '8px' }}>Observed/Inferred HCP Sentiment</label>
            <div style={{ display: 'flex', gap: '20px' }}>
              {['Positive', 'Neutral', 'Negative'].map((sent) => (
                <label key={sent} style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '14px', color: '#334155' }}>
                  <input type="radio" checked={formState.sentiment === sent} readOnly style={{ accentColor: '#2563eb' }} />
                  {sent}
                </label>
              ))}
            </div>
          </div>

          <div style={{ marginBottom: '16px' }}>
            <label style={{ display: 'block', fontSize: '13px', fontWeight: 500, color: '#64748b', marginBottom: '6px' }}>Outcomes</label>
            <textarea value={formState.outcomes} readOnly rows={2} placeholder="Agreements or answers reached..." style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #cbd5e1', backgroundColor: '#f8fafc', resize: 'none' }} />
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '13px', fontWeight: 500, color: '#64748b', marginBottom: '6px' }}>Follow-up Actions</label>
            <textarea value={formState.follow_up_actions} readOnly rows={2} placeholder="Automated tasks or scheduled events..." style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #cbd5e1', backgroundColor: '#f8fafc', resize: 'none' }} />
          </div>
        </div>

        {/* Right Side: Copilot AI Assistant Thread Interface */}
        <div style={{ flex: 1, backgroundColor: '#ffffff', borderRadius: '12px', border: '1px solid #e2e8f0', display: 'flex', flexDirection: 'column', overflow: 'hidden', boxShadow: '0 1px 3px rgba(0,0,0,0.05)' }}>
          <div style={{ padding: '16px 20px', backgroundColor: '#f8fafc', borderBottom: '1px solid #e2e8f0', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Bot size={18} style={{ color: '#2563eb' }} />
            <div>
              <div style={{ fontSize: '14px', fontWeight: 600, color: '#0f172a' }}>AI Assistant</div>
              <div style={{ fontSize: '11px', color: '#64748b' }}>Log interaction via chat</div>
            </div>
          </div>

          {/* Message History Feed */}
          <div style={{ flex: 1, padding: '20px', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '14px' }}>
            {chatHistory.map((msg, index) => (
              <div key={index} style={{ display: 'flex', justifyContent: msg.role === 'user' ? 'flex-end' : 'flex-start', alignItems: 'flex-start', gap: '8px' }}>
                {msg.role !== 'user' && <div style={{ width: '28px', height: '28px', borderRadius: '50%', backgroundColor: '#e0f2fe', display: 'flex', alignItems: 'center', justifySelf: 'center', justifyContent: 'center', color: '#0369a1' }}><Bot size={14} /></div>}
                <div style={{ maxWidth: '80%', padding: '12px 16px', borderRadius: '12px', fontSize: '14px', lineHeight: '1.5', backgroundColor: msg.role === 'user' ? '#2563eb' : '#f1f5f9', color: msg.role === 'user' ? '#ffffff' : '#334155' }}>
                  {msg.content}
                </div>
              </div>
            ))}
            {loading && (
              <div style={{ display: 'flex', gap: '8px', alignItems: 'center', color: '#64748b', fontSize: '13px', paddingLeft: '36px' }}>
                <ShieldCheck size={16} className="animate-spin" /> Processing context stream...
              </div>
            )}
          </div>

          {/* Form Message input wrapper */}
          <form onSubmit={handleSendMessage} style={{ padding: '16px', borderTop: '1px solid #e2e8f0', display: 'flex', gap: '10px', backgroundColor: '#f8fafc' }}>
            <input type="text" value={inputMessage} onChange={(e) => setInputMessage(e.target.value)} placeholder="Describe interaction..." disabled={loading} style={{ flex: 1, padding: '12px', borderRadius: '8px', border: '1px solid #cbd5e1', backgroundColor: '#ffffff', fontSize: '14px', outline: 'none' }} />
            <button type="submit" disabled={loading} style={{ padding: '12px 20px', backgroundColor: '#2563eb', color: '#fff', border: 'none', borderRadius: '8px', fontWeight: 500, display: 'flex', alignItems: 'center', gap: '6px', cursor: loading ? 'not-allowed' : 'pointer', fontSize: '14px' }}>
              <Send size={14} /> Log
            </button>
          </form>
        </div>

      </div>
    </div>
  );
}