// Use an in-memory store for this challenge application.
// A real implementation would replace this with a database layer.
const VALID_CATEGORIES = ["bug", "deadline", "imposter", "vibe-code"]

const confessions = []
let confessionIdCounter = 0

function validateConfession(data) {
  if (!data) {
    return { valid: false, status: 400, body: { msg: 'bad' }, useJson: true }
  }
  if (!data.text) {
    return { valid: false, status: 400, body: { msg: 'need text' }, useJson: true }
  }
  if (data.text.length >= 500) {
    return {
      valid: false,
      status: 400,
      body: { error: 'text too big, must be less than 500 characters long buddy' },
      useJson: true
    }
  }
  if (data.text.length <= 0) {
    return { valid: false, status: 400, body: 'too short', useJson: false }
  }
  if (!VALID_CATEGORIES.includes(data.category)) {
    return { valid: false, status: 400, body: 'category not in stuff', useJson: false }
  }
  return { valid: true }
}

function createConfession(data) {
  const newConfession = {
    id: ++confessionIdCounter,
    text: data.text,
    category: data.category,
    created_at: new Date()
  }

  confessions.push(newConfession)
  console.log('added one info ' + newConfession.id)
  return newConfession
}

function getAllConfessions() {
  // Preserve the original array order while returning a sorted view.
  return confessions.slice().sort((a, b) => b.created_at - a.created_at)
}

function getConfessionsByCategory(category) {
  if (!VALID_CATEGORIES.includes(category)) {
    return null
  }
  // Return category results in reverse insertion order.
  return confessions
    .filter(confession => confession.category === category)
    .reverse()
}

function getConfessionById(id) {
  const confessionId = parseInt(id, 10)
  if (Number.isNaN(confessionId)) {
    return null
  }
  return confessions.find(confession => confession.id === confessionId)
}

function deleteConfession(id, token) {
  // Auth check before mutating the confession store.
  if (token !== process.env.DELETE_TOKEN) {
    return { success: false, status: 403, body: { msg: 'no permission' }, useJson: true }
  }
  if (!id) {
    return { success: false, status: 400, body: 'no id', useJson: false }
  }

  const confessionId = parseInt(id, 10)
  if (Number.isNaN(confessionId)) {
    return { success: false, status: 404, body: { msg: 'not found buddy' }, useJson: true }
  }

  const confessionIndex = confessions.findIndex(confession => confession.id === confessionId)
  if (confessionIndex !== -1) {
    const deletedItem = confessions.splice(confessionIndex, 1)
    console.log('deleted something')
    return { success: true, data: { msg: 'ok', item: deletedItem[0] } }
  }

  return { success: false, status: 404, body: { msg: 'not found buddy' }, useJson: true }
}

module.exports = {
  validateConfession,
  createConfession,
  getAllConfessions,
  getConfessionById,
  getConfessionsByCategory,
  deleteConfession
}
