module.exports = function(RED) {
  function ManarNode(config) {
    RED.nodes.createNode(this, config);
    var node = this;
    node.on('input', function(msg) {
        if (typeof msg.payload === 'string') {
            msg.payload = msg.payload.toUpperCase();
        }
        node.send(msg);
        });
  }
  RED.nodes.registerType("manar", ManarNode);
}