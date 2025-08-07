
const express = require('express');
const router = express.Router();
const {
  createTicket,
  getTickets,
  getTicketById,
  replyToTicket,
  getTicketsByStatus,
  getTicketsByPriority,
  getTicketsByAgent,
} = require('../controllers/ticketController');
const { ClerkExpressRequireAuth } = require('@clerk/clerk-sdk-node');

router.post('/create-ticket', ClerkExpressRequireAuth(), createTicket);
router.get('/get-all-tickets', ClerkExpressRequireAuth(), getTickets);
router.get('/get-ticket-by-id/:id', ClerkExpressRequireAuth(), getTicketById);
router.post('/reply-ticket/:id', ClerkExpressRequireAuth(), replyToTicket);
router.get('/get-ticket-by-status/:status', ClerkExpressRequireAuth(), getTicketsByStatus);
router.get('/get-ticket-by-priority/:priority', ClerkExpressRequireAuth(), getTicketsByPriority);
router.get('/get-ticket-by-agent/:agentId', ClerkExpressRequireAuth(), getTicketsByAgent);

module.exports = router;
