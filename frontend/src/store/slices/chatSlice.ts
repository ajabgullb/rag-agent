import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

interface ChatMessage {
  id: string;
  content: string;
  timestamp: number;
  userId: string;
  type?: 'text' | 'image' | 'file';
}

interface ChatState {
  responseMessage: string;
  chatHistory: ChatMessage[];
}

const initialState: ChatState = {
  responseMessage: "",
  chatHistory: [],
};

const chatSlice = createSlice({
  name: "chat",
  initialState,
  reducers: {
    addMessage: (state, action: PayloadAction<ChatMessage>) => {
      state.chatHistory.push(action.payload);
    },
    addResponseMessage: (state, action: PayloadAction<string>) => {
      state.responseMessage = action.payload;
    },
  }
});

export const { addMessage, addResponseMessage } = chatSlice.actions;
export default chatSlice.reducer;