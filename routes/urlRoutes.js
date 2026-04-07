const express = require("express");
const {
    shortenUrl,
    redirection,
} = require('../controllers/controller');
const router = express.Router();

//cutting the url short
router.post('/shorten', shortenUrl);

//get the redirecting urls
router.get('/:shortId', redirection);

module.exports = router;

