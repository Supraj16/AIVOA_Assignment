import { configureStore, createSlice } from '@reduxjs/toolkit';

const initialState = {
  formState: {
    hcp_name: '',
    interaction_type: 'Meeting',
    date: new Date().toISOString().split('T')[0],
    time: new Date().toTimeString().split(' ')[0].substring(0, 5),
    attendees: '',
    topics_discussed: '',
    materials_shared: '',
    samples_distributed: '',
    sentiment: 'Neutral',
    outcomes: '',
    follow_up_actions: ''
  },
  chatHistory: [
    { role: 'assistant', content: 'Log interaction details here (e.g., "Met Dr. Smith, discussed Product X efficacy, positive sentiment, shared brochure") or ask for help.' }
  ],
  loading: false
};

const crmSlice = createSlice({
  name: 'crm',
  initialState,
  reducers: {
    updateFormFields: (state, action) => {
      state.formState = { ...state.formState, ...action.payload };
    },
    addChatMessage: (state, action) => {
      state.chatHistory.push(action.payload);
    },
    setLoading: (state, action) => {
      state.loading = action.payload;
    },
    resetForm: (state) => {
      state.formState = initialState.formState;
    }
  }
});

export const { updateFormFields, addChatMessage, setLoading, resetForm } = crmSlice.actions;

export const store = configureStore({
  reducer: {
    crm: crmSlice.reducer
  }
});