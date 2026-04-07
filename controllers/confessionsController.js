const confessionService = require('../services/confessionService')

function createConfession(req, res) {
  // Validate incoming payload, then delegate creation to the service layer.
  const validation = confessionService.validateConfession(req.body)
  if (!validation.valid) {
    if (validation.useJson) {
      return res.status(validation.status).json(validation.body)
    }
    return res.status(validation.status).send(validation.body)
  }

  const created = confessionService.createConfession(req.body)
  return res.status(201).json(created)
}

function getAllConfessions(req, res) {
  const allConfessions = confessionService.getAllConfessions()
  return res.json({ data: allConfessions, count: allConfessions.length })
}

function getConfessionById(req, res) {
  const foundConfession = confessionService.getConfessionById(req.params.id)
  if (!foundConfession) {
    return res.status(404).json({ msg: 'not found' })
  }
  if (!foundConfession.text) {
    return res.status(500).send('broken')
  }
  return res.json(foundConfession)
}

function getConfessionsByCategory(req, res) {
  const categoryResult = confessionService.getConfessionsByCategory(req.params.category)
  if (categoryResult === null) {
    return res.status(400).json({ msg: 'invalid category' })
  }
  return res.json(categoryResult)
}

function deleteConfession(req, res) {
  const result = confessionService.deleteConfession(req.params.id, req.headers['x-delete-token'])
  if (!result.success) {
    if (result.useJson) {
      return res.status(result.status).json(result.body)
    }
    return res.status(result.status).send(result.body)
  }
  return res.json(result.data)
}

module.exports = {
  createConfession,
  getAllConfessions,
  getConfessionById,
  getConfessionsByCategory,
  deleteConfession
}
