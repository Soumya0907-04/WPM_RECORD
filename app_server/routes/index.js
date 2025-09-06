var express = require('express');
var router = express.Router();

/* Home page */
router.get('/', function(req, res, next) {
  res.render('index', { title: 'Express' });
});

/* Location Info page */
router.get('/location', function(req, res, next) {
  res.render('index', { title: 'Location info' });
});

/* Review page */
router.get('/location/review', function(req, res, next) {
  res.render('index', { title: 'Review' });
});

/* About page */
router.get('/about', function(req, res, next) {
  res.render('index', { title: 'About' });
});

module.exports = router;
