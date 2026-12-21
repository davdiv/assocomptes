module.exports = function() {
    return {
        changeableCategories: [
            "Alimentaire",
            "Vêtements",
            "Meubles",
            "Café",
            "Alimentation Vallauris",
            "Habillement Vallauris",
            "Ameublement Vallauris",
            "Café Livres Vallauris",
            "Alimentation Grasse",
            "Vêtements Grasse"
        ],
        groupableCategories: [
            "Alimentaire",
            "Vêtements",
            "Meubles",
            "Café",
            "Alimentation Vallauris",
            "Habillement Vallauris",
            "Ameublement Vallauris",
            "Café Livres Vallauris",
            "Alimentation Grasse",
            "Vêtements Grasse"
        ],
        relevantTags: [ "Grasse", "Vallauris", "Vallauris Ameublement", "Vallauris café/librairie" ],
        groupLabel: "${category} ${tags} ${mm}/${yyyy}",
        cashboxAccount: "53000000",
        categoriesAccounts: {
            "Alimentaire": "75880100",
            "Vêtements": "75880200",
            "Meubles": "75880300",
            "Achats": "60000000",
            "Don": "75400000",
            "Alimentation Vallauris": "75880100",
            "Habillement Vallauris": "75880200",
            "Ameublement Vallauris": "75880300",
            "Café Livres Vallauris": "75880400",
            "Alimentation Grasse": "75880100",
            "Vêtements Grasse": "75880200",
            "Dons financiers": "75400000"
        },
        categoriesAnalyticAccounts: {
            "Alimentation Vallauris": "1",
            "Habillement Vallauris": "1",
            "Alimentation Grasse": "2",
            "Vêtements Grasse": "2",
            "Ameublement Vallauris": "3",
            "Café Livres Vallauris": "4"
        },
        tagsAnalyticAccounts: {
            "Vallauris": "1",
            "Grasse": "2",
            "Vallauris Ameublement": "3",
            "Vallauris café/librairie": "4"
        },
        accountingYear: (new Date().getFullYear() - 1),
        journal: "OD"
    };
};
