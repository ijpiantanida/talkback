let talkbackStart = require("./talkback-start")

let talkbackInstance

exports.mochaHooks = {
  async beforeAll() {
    talkbackInstance = await talkbackStart()
  },
  afterAll(done) {
    talkbackInstance.close(done)
  }
}
