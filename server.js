const express = require('express');
const bodyParser = require('body-parser');
const twilio = require('twilio');
require('dotenv').config();

const app = express();
app.use(bodyParser.urlencoded({ extended: false }));
app.use(bodyParser.json());
app.use(express.static('public'));

const AccessToken = twilio.jwt.AccessToken;
const VoiceGrant = AccessToken.VoiceGrant;

// ---- 1) Issue a token so the browser can use the Twilio Voice SDK ----
app.get('/token', (req, res) => {
  const identity = 'dialer-user'; // you can make this dynamic per agent/user

  const accessToken = new AccessToken(
    process.env.TWILIO_ACCOUNT_SID,
    process.env.TWILIO_API_KEY,
    process.env.TWILIO_API_SECRET,
    { identity }
  );

  const voiceGrant = new VoiceGrant({
    outgoingApplicationSid: process.env.TWIML_APP_SID,
    incomingAllow: false, // set true if you also want to receive calls in-browser
  });

  accessToken.addGrant(voiceGrant);

  res.json({ identity, token: accessToken.toJwt() });
});

// ---- 2) TwiML endpoint: tells Twilio what to do when the browser dials out ----
// This is the "Voice URL" you'll set on your TwiML App in the Twilio Console.
app.post('/voice', (req, res) => {
  const twiml = new twilio.twiml.VoiceResponse();
  const toNumber = req.body.To;

  if (toNumber) {
    const dial = twiml.dial({ callerId: process.env.TWILIO_CALLER_ID });
    // Basic safety: only allow dialing real phone numbers, not arbitrary SIP/client targets
    if (/^\+?[1-9]\d{6,14}$/.test(toNumber.replace(/[\s()-]/g, ''))) {
      dial.number(toNumber);
    } else {
      twiml.say('Invalid number.');
    }
  } else {
    twiml.say('Thanks for calling. No destination number was provided.');
  }

  res.type('text/xml');
  res.send(twiml.toString());
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Dialer server running on port ${PORT}`));
