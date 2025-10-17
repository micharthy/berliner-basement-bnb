import { mockListings, mockConversations, mockMessages, mockUsers } from '@/data/mockData';

// Mock API implementations for frontend-only demo
// No backend required!

const simulateNetworkDelay = () =>
  new Promise(resolve => setTimeout(resolve, 300 + Math.random() * 500));

export const api = {
  // Listings
  getListings: async () => {
    await simulateNetworkDelay();
    return mockListings;
  },

  createListing: async (listing: any) => {
    await simulateNetworkDelay();
    const newListing = {
      ...listing,
      id: mockListings.length + 1,
      rating: 0,
      reviews: 0,
      owner_id: 100, // Current user
    };
    mockListings.push(newListing);
    return { success: true, listing: newListing };
  },

  // Conversations
  getConversations: async (userId: number) => {
    await simulateNetworkDelay();
    return mockConversations;
  },

  getMessages: async (conversationId: number) => {
    await simulateNetworkDelay();
    return mockMessages[conversationId] || [];
  },

  sendMessage: async (data: {
    conversationId: number;
    senderId: number;
    recipientId: number;
    content: string;
  }) => {
    await simulateNetworkDelay();
    const newMessage = {
      id: Date.now(),
      conversation_id: data.conversationId,
      sender_id: data.senderId,
      sender_name: 'You',
      content: data.content,
      created_at: new Date().toISOString(),
      read_at: null,
    };

    if (!mockMessages[data.conversationId]) {
      mockMessages[data.conversationId] = [];
    }
    mockMessages[data.conversationId].push(newMessage);

    // Update conversation last message
    const conversation = mockConversations.find(c => c.id === data.conversationId);
    if (conversation) {
      conversation.last_message = data.content;
      conversation.last_message_time = new Date().toISOString();
    }

    return { success: true, message: newMessage };
  },

  markAsRead: async (conversationId: number, userId: number) => {
    await simulateNetworkDelay();
    const conversation = mockConversations.find(c => c.id === conversationId);
    if (conversation) {
      conversation.unread_count = 0;
    }
    return { success: true };
  },

  // Users
  getUser: async (userId: number) => {
    await simulateNetworkDelay();
    return mockUsers.find(u => u.id === userId) || null;
  },
};