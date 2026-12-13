const talkbackStart = require("./talkback-start")

module.exports = async function setup() {
  globalThis.talkbackServer = await talkbackStart()
}
