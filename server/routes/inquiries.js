const express = require('express');
const router = express.Router();
const Inquiry = require('../models/Inquiry');

// @route   POST /api/inquiries
// @desc    Submit a new travel inquiry (custom or tour package)
router.post('/', async (req, res) => {
  try {
    const { name, email, phone, destinationInterest, tourSlug, tripDates, groupSize, specialRequests } = req.body;

    // Field validations
    if (!name || !email || !phone || !destinationInterest || !tripDates || !tripDates.from || !tripDates.to || !groupSize) {
      return res.status(400).json({ message: 'All key booking details (Name, Email, Phone, Destination, Dates, and Group Size) are required.' });
    }

    // Generate custom reference ID: NP-YYYYMMDD-XXXX
    const today = new Date();
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, '0');
    const dd = String(today.getDate()).padStart(2, '0');
    const dateString = `${yyyy}${mm}${dd}`;
    const rand = Math.random().toString(36).substring(2, 6).toUpperCase().padEnd(4, 'X');
    const referenceId = `NP-${dateString}-${rand}`;

    // Create inquiry record
    const inquiry = await Inquiry.create({
      referenceId,
      name,
      email,
      phone,
      destinationInterest,
      tourSlug: tourSlug || null,
      tripDates: {
        from: new Date(tripDates.from),
        to: new Date(tripDates.to)
      },
      groupSize: parseInt(groupSize),
      specialRequests: specialRequests || '',
      status: 'new'
    });

    // Simulate Automated Email Notification Log
    console.log(`
======================================================================
📧 NODÍPATH AUTOMATED BOOKING NOTIFICATION
======================================================================
To: ${email}
Subject: Your NodíPath Travel Reference: ${referenceId}

Dear ${name},

Thank you for planning your Bangladesh expedition with NodíPath (নদীপথ)! We have received your booking inquiry and our delta travel experts are already preparing your customized itinerary.

----------------------------------------------------------------------
📋 YOUR TRAVEL DOSSIER
----------------------------------------------------------------------
Reference ID:         ${referenceId}
Destination Interest: ${destinationInterest}
Group Size:           ${groupSize} Explorer(s)
Expedition Dates:     From ${new Date(tripDates.from).toDateString()} to ${new Date(tripDates.to).toDateString()}
Special Notes:        ${specialRequests || 'None'}
Primary Liaison:      WhatsApp +8801783842785

----------------------------------------------------------------------
💳 BOOKING STATUS & NEXT STEPS
----------------------------------------------------------------------
Your reservation status is currently: PENDING DIRECT CONFIRMATION.
One of our local travel specialists will reach out via email or phone
within 12 hours to confirm seasonal availability, coordinate regional
transfers, and supply official BDT bank/mobile wallet (bKash) payment structures.

Should you wish to expedite your confirmation, please send your Reference ID
directly to our WhatsApp Hotline: https://wa.me/8801783842785

Warm regards,
The NodíPath Delta Team
======================================================================
    `);

    res.status(201).json({
      success: true,
      message: 'Inquiry submitted successfully! A confirmation dossier has been sent to your email.',
      referenceId
    });
  } catch (error) {
    res.status(500).json({ message: 'Error submitting travel inquiry.', error: error.message });
  }
});

module.exports = router;
