import express from 'express';
import cors from 'cors';
import { tickets, seats, foodMenu, orders, queueStatus, heatmapData } from './data.js';

const app = express();
app.use(cors());
app.use(express.json());

// API Routes

// 1. Tickets
app.get('/api/tickets/:id', (req, res) => {
  const ticket = tickets.find(t => t.id === req.params.id);
  if (ticket) res.json(ticket);
  else res.status(404).json({ message: 'Ticket not found' });
});

app.post('/api/tickets/scan', (req, res) => {
  const { id } = req.body;
  const ticket = tickets.find(t => t.id === id);
  if (ticket) {
    ticket.status = 'scanned';
    ticket.entryTime = new Date().toLocaleTimeString();
    // Update corresponding seat to occupied
    const seat = seats.find(s => s.id === ticket.seat);
    if(seat) seat.status = 'occupied';
    
    res.json({ message: 'Scanned successfully', ticket });
  } else {
    res.status(404).json({ message: 'Invalid ticket' });
  }
});

// 2. Seats
app.get('/api/seats', (req, res) => {
  res.json(seats);
});

// 3. Food Ordering
app.get('/api/food', (req, res) => {
  res.json(foodMenu);
});

app.get('/api/orders/:userId', (req, res) => {
  const userOrders = orders.filter(o => o.userId === req.params.userId);
  res.json(userOrders);
});

app.post('/api/orders', (req, res) => {
  const { userId, items, total } = req.body;
  const newOrder = {
    id: `ORD-${Math.floor(1000 + Math.random() * 9000)}`,
    userId,
    items,
    status: 'preparing',
    total,
    time: new Date().toLocaleTimeString()
  };
  orders.push(newOrder);
  
  // Simulate order ready after 10 seconds
  setTimeout(() => {
    newOrder.status = 'ready';
  }, 10000);

  res.status(201).json(newOrder);
});

app.post('/api/orders/pickup', (req, res) => {
  const { id } = req.body;
  const order = orders.find(o => o.id === id);
  if (order) {
    order.status = 'picked_up';
    res.json(order);
  } else {
    res.status(404).json({ message: 'Order not found' });
  }
});

// 4. Queue Status & Heatmap
app.get('/api/queues', (req, res) => {
  // Simulate slight random changes in wait times
  queueStatus.gates.forEach(g => { g.waitTime = Math.max(0, g.waitTime + Math.floor(Math.random() * 5 - 2)); });
  queueStatus.foodCounters.forEach(c => { c.waitTime = Math.max(0, c.waitTime + Math.floor(Math.random() * 5 - 2)); });
  res.json(queueStatus);
});

app.get('/api/heatmap', (req, res) => {
  res.json(heatmapData);
});

// 5. Admin Analytics
app.get('/api/admin/stats', (req, res) => {
  const totalSeats = seats.length;
  const occupiedSeats = seats.filter(s => s.status === 'occupied').length;
  const totalOrders = orders.length;
  const revenue = orders.reduce((sum, o) => sum + o.total, 0);

  res.json({
    totalSeats,
    occupiedSeats,
    occupancyRate: ((occupiedSeats / totalSeats) * 100).toFixed(1),
    totalOrders,
    revenue: revenue.toFixed(2),
  });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Backend server running on http://localhost:${PORT}`);
});
