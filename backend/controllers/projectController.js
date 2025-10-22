const Project = require('../models/Project');

async function saveProject(req, res) {
  try {
    const { projectId, title, files } = req.body;

    if (projectId) {
      // update existing
      const proj = await Project.findById(projectId);
      if (!proj) return res.status(404).json({ error: 'Project not found' });
      proj.title = title || proj.title;
      proj.files = files;
      await proj.save();
      return res.json({ projectId: proj._id.toString(), saved: true });
    }

    // create new
    const newProj = new Project({ title, files });
    await newProj.save();
    res.json({ projectId: newProj._id.toString(), saved: true });
  } catch (err) {
    console.error('saveProject error', err);
    res.status(500).json({ error: 'Server error' });
  }
}

async function loadProject(req, res) {
  try {
    const { id } = req.params;
    const proj = await Project.findById(id);
    if (!proj) return res.status(404).json({ error: 'Project not found' });
    res.json({ projectId: proj._id.toString(), title: proj.title, files: proj.files });
  } catch (err) {
    console.error('loadProject error', err);
    res.status(500).json({ error: 'Server error' });
  }
}

module.exports = {
  saveProject,
  loadProject
};
