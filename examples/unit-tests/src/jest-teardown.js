module.exports = async function teardown() {
  await new Promise(resolve => globalThis.talkbackServer.close(resolve))
}
