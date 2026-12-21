var defaultLineItems = require("./defaultLineItems");

module.exports = function() {
    var categories = {
        "Alimentaire": "Alimentaire",
        "Café": "Café",
        "Don": "Don",
        "Colis alimentaires + lait": "Alimentaire",
        "Epicerie": "Alimentaire",
        "Frais": "Alimentaire",
        "Légumes": "Alimentaire",
        "Viande": "Alimentaire",
        "Fruits et légumes": "Alimentaire",
        "Viennoiseries": "Alimentaire",
        "Légumes + frais": "Alimentaire",
        "Frais, viennoiseries, fruits": "Alimentaire",
        "Frais, légumes, viennoiseries": "Alimentaire",
        "Lait": "Alimentaire",
        "Frais + lait": "Alimentaire",
        "Viennoiseries + fruits": "Alimentaire",
        "Légumes + chocolat": "Alimentaire",
        "Fruits": "Alimentaire",
        "Fruits, légumes": "Alimentaire",
        "Pain": "Alimentaire",
        "Vêtements": "Vêtements",
        "Vêtements bébé et matériel puériculture": "Vêtements",
        "Pacome": "Vêtements",
        "Cosmétique": "Vêtements",
        "Lit parapluie bébé": "Vêtements",
        "Dessus de lit": "Meubles",
        "Matelas": "Meubles",
        "Tabouret": "Meubles",
        "Déco": "Meubles",
        "Différence": "Différence",
        "Autoroute + essence": "Achats",
        "Autoroute": "Achats"
    };
    defaultLineItems.forEach(function(item) {
        categories[item] = item;
    });
    return categories;
};
