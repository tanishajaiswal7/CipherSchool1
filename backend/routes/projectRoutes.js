const express = require('express');
const router = express.Router();
const { saveProject, loadProject } = require('../controllers/projectController');

router.post('/save', saveProject);
router.get('/load/:id', loadProject);

module.exports = router;
