const express = require('express');
const router = express.Router();
const SubscribersController = require('../controllers/subscribersController');
const subscribersController = new SubscribersController();

// Route to get all subscribers
router.get('/', subscribersController.getSubscribers);

// Route to add a new subscriber
router.post('/add', subscribersController.addSubscriber);

// Route to edit an existing subscriber
router.put('/edit/:id', subscribersController.editSubscriber);

// Route to delete a subscriber
router.delete('/delete/:id', subscribersController.deleteSubscriber);

module.exports = router;