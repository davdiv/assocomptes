var v = require("../utils/validators");
var cardPaymentTypes = require("../../cardPaymentTypes");

var coinsOrBanknotes = [ v.mandatory, v.array([ v.mandatory, v.object({
    unitValue : [ v.mandatory, v.number ],
    number : [ v.mandatory, v.number ],
    total : v.number
}) ]) ];

var checks = v.array([ v.mandatory, v.object({
    checkBank : v.string,
    checkNumber : v.string,
    checkDate : [ v.date, v.pastDate ],
    total : v.number
}) ]);

var cardPayments = v.array([ v.mandatory, v.object({
    type : [ v.mandatory, v.enumValue(cardPaymentTypes) ],
    date : [ v.date, v.pastDate ],
    total : v.number
}) ]);

var totalFields = v.object({
    number : [ v.mandatory, v.number ],
    total : [ v.mandatory, v.number ]
});

var total = [ v.mandatory, totalFields ];

module.exports = v.object({
    coins : coinsOrBanknotes,
    banknotes : coinsOrBanknotes,
    checks : checks,
    cardPayments : cardPayments,
    total : v.object({
        coins : total,
        banknotes : total,
        checks : total,
        cardPayments : totalFields,
        general : total
    })
});
