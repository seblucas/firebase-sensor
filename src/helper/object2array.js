export default (obj) => {
  if (!obj || typeof obj !== 'object') {
    return []
  }

  return Object.keys(obj).map((key) => {
    return Object.assign({ id: key }, obj[key])
  })
}
