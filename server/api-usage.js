
const axios = require('axios');

const API_URL = 'http://localhost:5001/api';

// Replace with a valid Clerk JWT
const token = 'your_clerk_jwt';

const headers = {
  Authorization: `Bearer ${token}`,
};

const createAgent = async () => {
  try {
    const response = await axios.post(
      `${API_URL}/agents/create-agent`,
      {
        name: 'Test Agent',
        knowledgeBase: 'This is a test knowledge base.',
        systemPrompt: 'You are a helpful assistant.',
        userId: 'user_2a4OqYSY1Z5d2g3h4j5k6l7m8n',
      },
      { headers }
    );
    console.log('Create Agent:', response.data);
  } catch (error) {
    console.log(error);
  }
};

const createTicket = async () => {
  try {
    const response = await axios.post(
      `${API_URL}/tickets/create-ticket`,
      {
        title: 'Test Ticket',
        description: 'This is a test ticket.',
        agentId: '60d5f1b5e7b3c1b4e8f3b3a5', // Replace with a valid agent ID
        userId: 'user_2a4OqYSY1Z5d2g3h4j5k6l7m8n',
      },
      { headers }
    );
    console.log('Create Ticket:', response.data);
  } catch (error) {
    console.error('Create Ticket Error:', error.response.data);
  }
};

const getAllTickets = async () => {
  try {
    const response = await axios.get(`${API_URL}/tickets/get-all-tickets`, { headers });
    console.log('Get All Tickets:', response.data);
  } catch (error) {
    console.error('Get All Tickets Error:', error.response.data);
  }
};

const getTicketById = async (id) => {
  try {
    const response = await axios.get(`${API_URL}/tickets/get-ticket-by-id/${id}`, { headers });
    console.log('Get Ticket By Id:', response.data);
  } catch (error) {
    console.error('Get Ticket By Id Error:', error.response.data);
  }
};

const replyToTicket = async (id) => {
  try {
    const response = await axios.post(
      `${API_URL}/tickets/reply-ticket/${id}`,
      {
        sender: 'user',
        message: 'This is a reply.',
      },
      { headers }
    );
    console.log('Reply To Ticket:', response.data);
  } catch (error) {
    console.error('Reply To Ticket Error:', error.response.data);
  }
};

const getTicketsByStatus = async (status) => {
  try {
    const response = await axios.get(`${API_URL}/tickets/get-ticket-by-status/${status}`, { headers });
    console.log('Get Tickets By Status:', response.data);
  } catch (error) {
    console.error('Get Tickets By Status Error:', error.response.data);
  }
};

const getTicketsByPriority = async (priority) => {
  try {
    const response = await axios.get(`${API_URL}/tickets/get-ticket-by-priority/${priority}`, { headers });
    console.log('Get Tickets By Priority:', response.data);
  } catch (error) {
    console.error('Get Tickets By Priority Error:', error.response.data);
  }
};

const getTicketsByAgent = async (agentId) => {
  try {
    const response = await axios.get(`${API_URL}/tickets/get-ticket-by-agent/${agentId}`, { headers });
    console.log('Get Tickets By Agent:', response.data);
  } catch (error) {
    console.error('Get Tickets By Agent Error:', error.response.data);
  }
};

// Example Usage
createAgent();
// createTicket();
// getAllTickets();
// getTicketById('60d5f1b5e7b3c1b4e8f3b3a6'); // Replace with a valid ticket ID
// replyToTicket('60d5f1b5e7b3c1b4e8f3b3a6'); // Replace with a valid ticket ID
// getTicketsByStatus('open');
// getTicketsByPriority('medium');
// getTicketsByAgent('60d5f1b5e7b3c1b4e8f3b3a5'); // Replace with a valid agent ID
