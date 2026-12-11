const path = require("node:path");

function resolveFrom(base, file) {
    return path.join(base, file);
}

module.exports = { resolveFrom };
