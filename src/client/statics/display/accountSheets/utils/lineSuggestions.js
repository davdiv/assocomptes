var SimpleSuggestions = require("../../../utils/simpleSuggestions");
var defaultLineItems = require("../../../defaultLineItems");

var instance = new SimpleSuggestions(defaultLineItems);

module.exports = instance.onComputeSuggestions;
