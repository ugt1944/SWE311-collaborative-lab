function validateName(name) {
  if (!name || name.trim() === "") {
    return false;
  }

  return true;
}

module.exports = validateName;
