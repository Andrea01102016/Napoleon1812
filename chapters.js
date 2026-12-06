// ==================================================
// NAPOLEON 1812
// CAMPAIGN CHAPTERS
// ==================================================

export const chapters = [

// ==================================================
// KAPITOLA 2 – VSTUP DO RUSKA
// ==================================================

{
    id: "niemen",

    number: 2,

    name: "Vstup do Ruska",

    location: "Němen",

    date: "Červen–červenec 1812",

    scene: "niemen",

    weather: "summer",

    temperature: "Teplé letní počasí",

    mapLocations: ["niemen", "vilnius", "vitebsk"],

    events: [

        {
            id: "summer_heat",

            title: "Vyčerpávající pochod",

            description:
                "Překročili jste řeku Němen a vstoupili na území Ruského impéria. Po několika dnech pochodu začíná být velké horko. Muži jsou unavení a žádají více vody. Armáda však musí pokračovat.",

            weather: "summer",

            baseEffects: {
                food: -10,
                water: -15,
                health: -5
            },

            options: [

                {
                    text: "Rozdat vojákům další vodu.",

                    result:
                        "Muži dostali více vody. Cítí se lépe, ale zásoby se rychle tenčí.",

                    effects: {
                        water: -15,
                        health: 5,
                        morale: 5
                    },

                    consume: {
                        water: 2
                    }
                },

                {
                    text: "Šetřit vodou na další cestu.",

                    result:
                        "Zásoby vody vydrží déle. Někteří muži si však začínají stěžovat na žízeň a slabost.",

                    effects: {
                        health: -10,
                        morale: -8
                    }
                },

                {
                    text: "Dopřát jednotce krátký odpočinek.",

                    result:
                        "Odpočinek pomohl vyčerpaným mužům, ale spotřebovali jste část potravin.",

                    effects: {
                        health: 5,
                        morale: 8,
                        food: -10
                    }
                }

            ]
        },

        {
            id: "broken_wagon",

            title: "Poškozený zásobovací vůz",

            description:
                "Jeden ze zásobovacích vozů se poškodil na špatné cestě. Část vybavení již není možné bezpečně přepravovat. Musíš rozhodnout, co uděláš.",

            weather: "dust",

            baseEffects: {
                food: -5,
                water: -5
            },

            options: [

                {
                    text: "Pokusit se vůz opravit.",

                    result:
                        "Muži se pustili do opravy vozu. Výsledek závisí na dostupnosti náhradních součástí.",

                    consume: {
                        parts: 1
                    },

                    effects: {
                        morale: 3
                    },

                    missingEffects: {
                        food: -8,
                        morale: -8
                    }
                },

                {
                    text: "Přerozdělit náklad mezi ostatní vozy.",

                    result:
                        "Zásoby jste zachránili, ale koně nyní táhnou těžší náklad.",

                    effects: {
                        horses: -5,
                        health: -4
                    }
                },

                {
                    text: "Opustit část nákladu.",

                    result:
                        "Jednotka může pokračovat rychleji. Část vybavení však zůstala na cestě.",

                    effects: {
                        morale: -3
                    },

                    loseSupplies: 3
                }

            ]
        }

    ]
},


// ==================================================
// KAPITOLA 3 – SMOLENSK
// ==================================================

{
    id: "smolensk",

    number: 3,

    name: "Smolensk",

    location: "Smolensk",

    date: "Srpen 1812",

    scene: "smolensk",

    weather: "dust",

    temperature: "Sucho a prašný vzduch",

    mapLocations: ["smolensk"],

    events: [

        {
            id: "empty_villages",

            title: "Prázdné vesnice",

            description:
                "Ruská armáda ustupuje stále hlouběji do země. Vesnice, kterými procházíte, jsou často opuštěné nebo poničené. Potraviny, které jste zde očekávali, nenacházíte.",

            baseEffects: {
                food: -15,
                water: -8,
                morale: -5
            },

            options: [

                {
                    text: "Zachovat dosavadní příděly potravin.",

                    result:
                        "Vojáci mají dostatek jídla, ale zásoby ubývají rychleji.",

                    effects: {
                        food: -18,
                        health: 5,
                        morale: 5
                    },

                    consume: {
                        food: 2
                    }
                },

                {
                    text: "Zmenšit denní příděly.",

                    result:
                        "Zásoby vydrží déle. Vojáci však mají hlad a jsou nespokojení.",

                    effects: {
                        health: -8,
                        morale: -10
                    }
                },

                {
                    text: "Vyslat muže hledat potraviny.",

                    result:
                        "Podařilo se najít malé množství potravin, ale hledání stálo muže mnoho sil.",

                    effects: {
                        food: 10,
                        health: -7,
                        morale: -3
                    }
                }

            ]
        },

        {
            id: "illness",

            title: "Nemoci v jednotce",

            description:
                "Stále více mužů trpí horečkami a zažívacími obtížemi. Dlouhé pochody, špatná hygiena a nedostatek kvalitní vody situaci zhoršují.",

            baseEffects: {
                health: -10,
                morale: -4
            },

            losses: {
                illness: 35
            },

            options: [

                {
                    text: "Použít zdravotnické zásoby.",

                    result:
                        "Nemocní dostali dostupnou péči. Množství vybavení rozhoduje o tom, kolika mužům lze pomoci.",

                    consume: {
                        medicine: 2
                    },

                    effects: {
                        health: 12,
                        morale: 5
                    },

                    missingEffects: {
                        health: -12
                    }
                },

                {
                    text: "Dopřát nemocným odpočinek.",

                    result:
                        "Část mužů se zotavila. Odpočinek však znamenal další spotřebu zásob.",

                    effects: {
                        health: 6,
                        food: -8,
                        water: -6
                    }
                },

                {
                    text: "Pokračovat společně s armádou.",

                    result:
                        "Jednotka pokračuje, ale zdravotní stav nemocných se zhoršil.",

                    effects: {
                        health: -12,
                        morale: -8
                    },

                    losses: {
                        illness: 25
                    }
                }

            ]
        }

    ]
},


// ==================================================
// KAPITOLA 4 – BORODINO
// ==================================================

{
    id: "borodino",

    number: 4,

    name: "Borodino",

    location: "Borodino",

    date: "7. září 1812",

    scene: "borodino",

    weather: "smoke",

    temperature: "Podzimní počasí",

    mapLocations: ["borodino"],

    events: [

        {
            id: "wounded_soldiers",

            title: "Po bitvě",

            description:
                "U Borodina došlo k rozsáhlé bitvě. Mnoho mužů potřebuje ošetření a jednotka je vyčerpaná. Cesta k Moskvě se otevřela, ale ruská armáda nebyla zničena.",

            baseEffects: {
                health: -12,
                morale: -12,
                food: -8
            },

            losses: {
                battle: 90
            },

            options: [

                {
                    text: "Použít léky a obvazy.",

                    result:
                        "Ranění dostali dostupnou zdravotnickou péči.",

                    consume: {
                        medicine: 2
                    },

                    effects: {
                        health: 10,
                        morale: 7
                    },

                    missingEffects: {
                        health: -10,
                        morale: -5
                    }
                },

                {
                    text: "Uvolnit místo ve vozech pro raněné.",

                    result:
                        "Ranění mohou být přepravováni. Museli jste však uvolnit část prostoru pro zásoby.",

                    effects: {
                        morale: 8,
                        health: 5
                    },

                    loseSupplies: 2
                },

                {
                    text: "Vyhledat polní ošetřovnu.",

                    result:
                        "Část mužů získala pomoc. Čekání však znamenalo další spotřebu potravin a vody.",

                    effects: {
                        health: 7,
                        food: -10,
                        water: -6
                    }
                }

            ]
        },

        {
            id: "after_battle",

            title: "Další rozkaz k pochodu",

            description:
                "Napoleon rozhodl, že armáda bude pokračovat směrem k Moskvě. Tvoji muži jsou unavení a potřebují nabrat síly.",

            options: [

                {
                    text: "Rozdat větší příděly jídla.",

                    result:
                        "Muži získali energii a zlepšila se jejich nálada.",

                    effects: {
                        food: -15,
                        health: 8,
                        morale: 8
                    }
                },

                {
                    text: "Dopřát mužům odpočinek.",

                    result:
                        "Krátký odpočinek pomohl zmírnit vyčerpání.",

                    effects: {
                        health: 8,
                        food: -5,
                        water: -5
                    }
                },

                {
                    text: "Šetřit zbývající zásoby.",

                    result:
                        "Potraviny zůstaly v rezervě, ale jednotka pokračuje unavená.",

                    effects: {
                        health: -8,
                        morale: -5
                    }
                }

            ]
        }

    ]
},


// ==================================================
// KAPITOLA 5 – MOSKVA
// ==================================================

{
    id: "moscow",

    number: 5,

    name: "Moskva",

    location: "Moskva",

    date: "Září–říjen 1812",

    scene: "moscow",

    weather: "smoke",

    temperature: "Podzimní ochlazování",

    mapLocations: ["moscow"],

    events: [

        {
            id: "moscow_fire",

            title: "Město v plamenech",

            description:
                "Konečně jste dorazili do Moskvy. Místo očekávaného vítězného přivítání však nacházíte z velké části opuštěné město. Na několika místech vypukly rozsáhlé požáry.",

            weather: "smoke",

            baseEffects: {
                morale: -10,
                food: -8
            },

            options: [

                {
                    text: "Přesunout zásoby na bezpečné místo.",

                    result:
                        "Většinu zásob se podařilo ochránit před požárem.",

                    effects: {
                        health: -4,
                        morale: 3
                    }
                },

                {
                    text: "Pomáhat při hašení požáru.",

                    result:
                        "Muži pomohli omezit škody v okolí, ale spotřebovali část vody a jsou vyčerpaní.",

                    effects: {
                        water: -15,
                        health: -8,
                        morale: 5
                    }
                },

                {
                    text: "Soustředit se na bezpečí jednotky.",

                    result:
                        "Muži se dostali mimo bezprostřední nebezpečí. Část zásob však nebylo možné zachránit.",

                    effects: {
                        health: 4,
                        morale: 5,
                        food: -12
                    },

                    loseSupplies: 1
                }

            ]
        },

        {
            id: "waiting_for_peace",

            title: "Čekání na odpověď",

            description:
                "Napoleon očekává, že ruský car Alexandr I. požádá o mír. Dny však ubíhají a žádná dohoda nepřichází. Jednotka musí zůstat v Moskvě.",

            weather: "cold",

            baseEffects: {
                food: -15,
                water: -10,
                morale: -8
            },

            options: [

                {
                    text: "Pokusit se doplnit vybavení.",

                    result:
                        "V opuštěných částech města se podařilo získat malé množství využitelného vybavení.",

                    gainSupplies: {
                        boots: 1,
                        clothes: 1
                    },

                    effects: {
                        health: -4
                    }
                },

                {
                    text: "Šetřit zásobami.",

                    result:
                        "Podařilo se zachovat část zásob, ale dlouhé čekání zhoršuje náladu mužů.",

                    effects: {
                        food: 5,
                        morale: -5
                    }
                },

                {
                    text: "Věnovat čas odpočinku.",

                    result:
                        "Muži využili čekání k zotavení. Spotřeba zásob však pokračuje.",

                    effects: {
                        health: 10,
                        morale: 5,
                        food: -8
                    }
                }

            ]
        },

        {
            id: "moscow_cold",

            title: "Počasí se mění",

            description:
                "Uplynulo několik týdnů. Teploty klesají a objevují se první sněhové vločky. Mírová dohoda stále nepřichází.",

            weather: "snow",

            scene: "moscow",

            date: "Říjen 1812",

            temperature: "První sněžení",

            baseEffects: {
                health: -5,
                morale: -5
            },

            options: [

                {
                    text: "Rozdat teplé oblečení.",

                    result:
                        "Dostupné teplé oblečení pomáhá chránit muže před chladem.",

                    consume: {
                        clothes: 2
                    },

                    effects: {
                        health: 8,
                        morale: 5
                    },

                    flags: {
                        warmClothingDistributed: true
                    },

                    missingEffects: {
                        health: -8
                    }
                },

                {
                    text: "Vyhledat vhodné ubytování.",

                    result:
                        "Část jednotky našla přístřeší před chladem.",

                    effects: {
                        health: 5,
                        morale: 3
                    }
                },

                {
                    text: "Ponechat vybavení na další cestu.",

                    result:
                        "Vybavení zůstalo v rezervě. Muži však již začínají pociťovat chlad.",

                    effects: {
                        health: -7,
                        morale: -5
                    }
                }

            ]
        }

    ]
},


// ==================================================
// KAPITOLA 6 – ÚSTUP
// ==================================================

{
    id: "retreat",

    number: 6,

    name: "Cesta zpět",

    location: "Ústup z Moskvy",

    date: "Říjen–listopad 1812",

    scene: "retreat",

    weather: "snow",

    temperature: "Mráz a sněžení",

    mapLocations: [
        "maloyaroslavets",
        "smolensk_return"
    ],

    events: [

        {
            id: "retreat_hunger",

            title: "Rozkaz k návratu",

            description:
                "Napoleon se nedočkal míru. Armáda opustila Moskvu a vrací se krajinou, kterou již dříve prošla. Zásob je stále méně a muži začínají trpět hladem.",

            baseEffects: {
                food: -20,
                water: -8,
                morale: -12,
                health: -8
            },

            losses: {
                exhaustion: 35
            },

            options: [

                {
                    text: "Snížit denní příděly.",

                    result:
                        "Zásoby vydrží déle, ale hlad oslabuje vojáky.",

                    effects: {
                        health: -10,
                        morale: -10
                    }
                },

                {
                    text: "Rozdat rezervní potraviny.",

                    result:
                        "Dostupné rezervy pomohly mužům nabrat sílu.",

                    consume: {
                        food: 3
                    },

                    effects: {
                        health: 10,
                        morale: 8
                    },

                    missingEffects: {
                        health: -12,
                        morale: -8
                    }
                },

                {
                    text: "Pokusit se najít další potraviny.",

                    result:
                        "Ve zpustošené krajině se podařilo najít pouze malé množství jídla.",

                    effects: {
                        food: 5,
                        health: -8,
                        morale: -5
                    }
                }

            ]
        },

        {
            id: "exhausted_horses",

            title: "Vyčerpaní koně",

            description:
                "Koně jsou zesláblí a obtížně táhnou zásobovací vozy. Někteří již nejsou schopni pokračovat.",

            baseEffects: {
                horses: -15,
                health: -5
            },

            options: [

                {
                    text: "Použít zbývající krmivo.",

                    result:
                        "Dostupné krmivo pomohlo části koní pokračovat v cestě.",

                    consume: {
                        fodder: 2
                    },

                    effects: {
                        morale: 3
                    },

                    missingEffects: {
                        horses: -10
                    }
                },

                {
                    text: "Ulehčit zásobovacím vozům.",

                    result:
                        "Koně táhnou lehčí náklad, ale část vybavení musela zůstat na cestě.",

                    loseSupplies: 3,

                    effects: {
                        morale: -5
                    }
                },

                {
                    text: "Dopřát koním odpočinek.",

                    result:
                        "Odpočinek zmírnil vyčerpání. Jednotka však strávila více času v chladu.",

                    effects: {
                        food: -8,
                        health: -5
                    }
                }

            ]
        }

    ]
},


// ==================================================
// KAPITOLA 7 – BEREZINA
// ==================================================

{
    id: "berezina",

    number: 7,

    name: "Berezina",

    location: "Řeka Berezina",

    date: "26.–29. listopadu 1812",

    scene: "berezina",

    weather: "blizzard",

    temperature: "Mokrý sníh a ledová voda",

    mapLocations: ["berezina"],

    events: [

        {
            id: "severe_cold",

            title: "Noc v chladu",

            description:
                "Vítr, mokrý sníh a chlad komplikují každý další krok. Muži jsou promrzlí a mnozí již nemají vhodnou obuv.",

            baseEffects: {
                health: -15,
                morale: -10,
                horses: -10,
                food: -10
            },

            losses: {
                cold: 50
            },

            options: [

                {
                    text: "Rozdat zbývající teplé oblečení a obuv.",

                    result:
                        "Dostupné vybavení pomohlo ochránit část jednotky před chladem.",

                    consume: {
                        clothes: 2,
                        boots: 1
                    },

                    effects: {
                        health: 12,
                        morale: 5
                    },

                    missingEffects: {
                        health: -10
                    }
                },

                {
                    text: "Využít stany a přikrývky.",

                    result:
                        "Dostupné přístřešky poskytly mužům alespoň částečnou ochranu.",

                    consume: {
                        tents: 2
                    },

                    effects: {
                        health: 8
                    },

                    missingEffects: {
                        health: -10
                    }
                },

                {
                    text: "Pokusit se najít přístřeší v okolí.",

                    result:
                        "Někteří muži našli úkryt, jiní zůstali vystaveni nepříznivému počasí.",

                    effects: {
                        health: -4,
                        morale: -5
                    }
                }

            ]
        },

        {
            id: "river_crossing",

            title: "Řeka Berezina",

            description:
                "Před vámi je řeka plná ledové vody. Není dostatečně zamrzlá, aby ji bylo možné bezpečně přejít po ledě. Armáda využívá provizorní mosty a situace je chaotická.",

            baseEffects: {
                morale: -15,
                health: -10,
                horses: -10
            },

            losses: {
                other: 45
            },

            options: [

                {
                    text: "Pomáhat především raněným a nemocným.",

                    result:
                        "Muži se snažili dostat nejslabší členy jednotky do bezpečí. Část vybavení zůstala opuštěná.",

                    effects: {
                        morale: 10,
                        health: 5
                    },

                    loseSupplies: 2
                },

                {
                    text: "Soustředit se na zachování zásob.",

                    result:
                        "Podařilo se zachránit část zásob. Vyčerpaní muži však měli méně dostupné pomoci.",

                    effects: {
                        health: -8,
                        morale: -8
                    }
                },

                {
                    text: "Vzájemně si pomáhat při přechodu.",

                    result:
                        "Spolupráce pomohla jednotce překonat obtížnou situaci, ale muži jsou velmi vyčerpaní.",

                    effects: {
                        morale: 8,
                        health: -5
                    }
                }

            ]
        },

        {
            id: "last_supplies",

            title: "Poslední zásoby",

            description:
                "Řeku jste překonali, ale cesta stále nekončí. Muži jsou hladoví, promrzlí a vyčerpaní. Zbývající potraviny je nutné rozdělit.",

            options: [

                {
                    text: "Rozdělit potraviny rovnoměrně.",

                    result:
                        "Každý muž dostal svůj díl dostupných zásob.",

                    effects: {
                        food: -12,
                        morale: 8,
                        health: 3
                    }
                },

                {
                    text: "Přednostně pomoci nemocným a zesláblým.",

                    result:
                        "Nejslabší členové jednotky dostali více jídla.",

                    effects: {
                        food: -10,
                        health: 7,
                        morale: 3
                    }
                },

                {
                    text: "Ponechat část potravin v rezervě.",

                    result:
                        "Část zásob zůstala na poslední úsek cesty, ale hlad mezi muži pokračuje.",

                    effects: {
                        morale: -7,
                        health: -5
                    }
                }

            ]
        }

    ]
},


// ==================================================
// KAPITOLA 8 – NÁVRAT
// ==================================================

{
    id: "return",

    number: 8,

    name: "Návrat",

    location: "Němen",

    date: "Prosinec 1812",

    scene: "return",

    weather: "blizzard",

    temperature: "Silný mráz",

    mapLocations: ["niemen_return"],

    events: [

        {
            id: "final_march",

            title: "Poslední úsek cesty",

            description:
                "Po několika měsících se znovu blížíš k místu, kde tvá výprava začala. Krajina je pokrytá sněhem. Jednotka je vyčerpaná a čeká ji poslední část návratu.",

            baseEffects: {
                health: -12,
                morale: -8,
                food: -10,
                horses: -8
            },

            losses: {
                cold: 60,
                exhaustion: 25
            },

            options: [

                {
                    text: "Rozdat všechny dostupné rezervy.",

                    result:
                        "Poslední dostupné zásoby byly využity k dokončení cesty.",

                    consume: {
                        food: 1,
                        clothes: 1
                    },

                    effects: {
                        health: 8,
                        morale: 8
                    },

                    missingEffects: {
                        health: -5
                    }
                },

                {
                    text: "Postupovat pomalu a pomáhat slabším.",

                    result:
                        "Muži si vzájemně pomáhali během posledního úseku výpravy.",

                    effects: {
                        morale: 10,
                        health: 5,
                        food: -5
                    }
                },

                {
                    text: "Pokračovat bez dalšího zastavení.",

                    result:
                        "Jednotka dokončila poslední úsek bez odpočinku. Vyčerpání však bylo značné.",

                    effects: {
                        health: -10,
                        morale: -5
                    }
                }

            ]
        }

    ]
}

];


// ==================================================
// HISTORICKÉ VYHODNOCENÍ
// ==================================================

export const historicalExplanation = {

    title: "Co se skutečně stalo v roce 1812?",

    introduction:
        "Napoleonovo tažení do Ruska skončilo těžkou porážkou. Původní plán přimět Rusko k míru nevyšel.",

    factors: [

        {
            title: "Obrovské vzdálenosti",

            text:
                "Armáda se vzdalovala od svých zásobovacích základen. Doprava potravin a dalšího vybavení byla stále obtížnější."
        },

        {
            title: "Taktika spálené země",

            text:
                "Ustupující ruská armáda ničila nebo odvážela část zásob, které by mohli využít Francouzi."
        },

        {
            title: "Nemoci a vyčerpání",

            text:
                "Velké množství vojáků trpělo nemocemi, hladem, žízní a vyčerpáním již během letního pochodu."
        },

        {
            title: "Borodino",

            text:
                "Bitva u Borodina otevřela Napoleonovi cestu k Moskvě, ale ruská armáda nebyla zničena."
        },

        {
            title: "Moskva",

            text:
                "Napoleon obsadil Moskvu, ale očekávané mírové jednání s carem Alexandrem I. nepřišlo."
        },

        {
            title: "Ústup",

            text:
                "Napoleonova armáda byla nucena opustit Moskvu a vracet se krajinou s omezenými možnostmi zásobování."
        },

        {
            title: "Zima",

            text:
                "Mráz, sníh a nedostatek vhodného vybavení dále zhoršily situaci již oslabené armády."
        },

        {
            title: "Berezina",

            text:
                "Překonání řeky Bereziny bylo jednou z nejobtížnějších událostí celého ústupu."
        }

    ],

    conclusion:
        "Napoleonovu porážku nezpůsobila pouze ruská zima. Byla výsledkem kombinace problémů se zásobováním, nemocí, bojových ztrát, dlouhých pochodů, ruské strategie a nepříznivého počasí."

};


// ==================================================
// END OF CHAPTERS
// ==================================================
// ==================================================
// ROZŠÍŘENÉ PŘÍBĚHY A ROZHODNUTÍ
// ==================================================

const extendedStories = {

    // ==============================================
    // NĚMEN
    // ==============================================

    summer_heat: {

        description:
            "Je konec června roku 1812 a tvoje jednotka překročila řeku Němen. Společně s Napoleonovou armádou postupujete stále hlouběji na území Ruského impéria. Dlouhé pochody v letním horku jsou mnohem náročnější, než muži očekávali. Některé studny podél cesty jsou vyčerpané a další zdroje vody se nacházejí daleko od hlavní trasy. Důstojníci tě upozorňují, že budeš muset rozhodnout o hospodaření s vodou.",

        options: [

            {
                text:
                    "Zvýšit příděly vody. Muži potřebují dostatek tekutin, aby zvládli další pochod. Využiješ proto dodatečné zásoby vody, přestože nevíš, kdy se je podaří znovu doplnit.",

                result:
                    "Rozdělení dostupné vody pomohlo zmírnit vyčerpání mužů. Jednotka může pokračovat, ale její rezervy jsou nyní menší."
            },

            {
                text:
                    "Zavést přísné hospodaření s vodou. Každý voják dostane pouze omezený příděl, aby zásoby vydržely co nejdéle. Počítáš však s tím, že žízeň může oslabit výkonnost mužů.",

                result:
                    "Podařilo se omezit spotřebu vody. Někteří vojáci však začínají trpět slabostí a mezi muži narůstá nespokojenost."
            },

            {
                text:
                    "Nařídit krátký odpočinek. Jednotka se zastaví na vhodném místě, kde si muži budou moci odpočinout ve stínu. Odpočinek však prodlouží cestu a zvýší celkovou spotřebu potravin.",

                result:
                    "Muži dostali příležitost nabrat nové síly. Odpočinek jim prospěl, ale během zastávky jste spotřebovali další potraviny."
            }

        ]

    },


    broken_wagon: {

        description:
            "Cesty, po kterých se armáda pohybuje, jsou prašné, nerovné a místy obtížně sjízdné. Jeden z tvých zásobovacích vozů se během pochodu poškodil. Vozka tvrdí, že bez opravy nebude možné pokračovat s plným nákladem. Hlavní část armády se mezitím vzdaluje a ty nemáš mnoho času. Musíš rozhodnout, jak naložíš s poškozeným vozem a jeho zásobami.",

        options: [

            {
                text:
                    "Pokusit se vůz opravit. Vyčleníš několik zkušených mužů, kteří se pokusí poškození odstranit. Úspěch opravy bude záviset na tom, zda máš k dispozici potřebné náhradní součásti.",

                result:
                    "Muži se pustili do opravy. Dostupnost náhradních součástí ovlivnila, zda bylo možné vůz a jeho náklad zachránit."
            },

            {
                text:
                    "Přerozdělit náklad mezi ostatní vozy. Poškozený vůz opustíš, ale pokusíš se zachránit jeho obsah. Ostatní koně však budou muset táhnout těžší náklad.",

                result:
                    "Zásoby se podařilo přemístit. Vyšší zatížení ostatních vozů ale způsobilo další vyčerpání koní i mužů."
            },

            {
                text:
                    "Opustit část nákladu. Nařídíš ponechat na cestě některé zásoby, aby jednotka mohla pokračovat bez většího zdržení. Nevíš však, zda opuštěné vybavení nebude později chybět.",

                result:
                    "Jednotka pokračuje s menším nákladem. Část vybavení však zůstala na cestě a nebude již možné ji využít."
            }

        ]

    },


    // ==============================================
    // SMOLENSK
    // ==============================================

    empty_villages: {

        description:
            "Po několika týdnech pochodu se tvoje jednotka blíží ke Smolensku. Ruská armáda před vámi neustále ustupuje a odváží nebo ničí zásoby, které byste mohli využít. V okolních vesnicích nacházíte prázdné stodoly a opuštěné domy. Tvoji důstojníci tě upozorňují, že při současné spotřebě vám potraviny dlouho nevydrží. Mezi vojáky se začíná šířit nespokojenost a obavy z dalšího pochodu.",

        options: [

            {
                text:
                    "Zachovat současné příděly. Muži potřebují dostatek energie, aby byli schopni bojovat. Nařídíš proto zachovat současné příděly a budeš doufat, že se v dalších městech podaří zásoby doplnit.",

                result:
                    "Vojáci mohou využít dostupné potraviny k doplnění sil. Zachování přídělů však znamená rychlejší úbytek zásob."
            },

            {
                text:
                    "Zavést přísné hospodaření. Nařídíš okamžitě snížit denní příděly všem vojákům bez rozdílu hodnosti. Zásoby tak vydrží déle, přestože riskuješ nespokojenost a postupné oslabení mužů.",

                result:
                    "Potraviny vydrží déle, ale hlad začíná ovlivňovat zdravotní stav a náladu jednotky."
            },

            {
                text:
                    "Vyslat zásobovací oddíly. Vybereš několik skupin vojáků, které prohledají okolní vesnice a statky. Mohou získat další potraviny, ale také zbytečně ztratit síly.",

                result:
                    "Vojáci nalezli malé množství potravin. Prohledávání okolí je však stálo mnoho času a energie."
            }

        ]

    },


    illness: {

        description:
            "Dlouhé pochody, letní horko a nedostatečná hygiena si začínají vybírat svou daň. Stále více mužů trpí horečkami, bolestmi břicha a zažívacími obtížemi. Někteří vojáci již nejsou schopni držet tempo s ostatními. Vojenský lékař tě upozorňuje, že bez odpočinku a dostupné péče se může situace ještě zhoršit. Hlavní armáda však pokračuje v pochodu směrem na východ.",

        options: [

            {
                text:
                    "Využít zdravotnické zásoby. Pověříš vojenského lékaře, aby poskytl nemocným dostupnou péči. Spotřebuješ část zdravotnického vybavení, které by mohlo být potřeba i později.",

                result:
                    "Nemocní dostali péči podle množství dostupného vybavení. Část mužů mohla pokračovat v lepším zdravotním stavu."
            },

            {
                text:
                    "Dopřát nemocným odpočinek. Nařídíš zastávku, během které budou moci zesláblí vojáci nabrat síly. Jednotka však během čekání spotřebuje další potraviny a vodu.",

                result:
                    "Odpočinek pomohl části nemocných mužů. Zásoby se však během zastávky dále zmenšily."
            },

            {
                text:
                    "Pokračovat bez delšího zastavení. Dodržení rozkazu k pochodu považuješ za nejdůležitější. Nemocní se budou muset pokusit držet krok s ostatními.",

                result:
                    "Jednotka pokračovala podle rozkazu. Zdravotní stav mnoha nemocných se však zhoršil a část mužů již nebyla schopna dalšího pochodu."
            }

        ]

    },


    // ==============================================
    // BORODINO
    // ==============================================

    wounded_soldiers: {

        description:
            "Dne 7. září 1812 se u vesnice Borodino střetla Napoleonova armáda s hlavními silami ruského vojska. Boje byly mimořádně tvrdé a obě strany utrpěly těžké ztráty. Po skončení bitvy zůstává ruská armáda schopná dalšího odporu, přestože ustupuje směrem k Moskvě. Ve tvé jednotce je mnoho raněných, kteří potřebují pomoc. Musíš rozhodnout, jak jim pomůžeš, aniž bys ohrozil další postup jednotky.",

        options: [

            {
                text:
                    "Použít léky a obvazy. Nařídíš okamžité ošetření raněných pomocí dostupného zdravotnického vybavení. Část rezerv tím spotřebuješ, ale ranění mohou získat potřebnou pomoc.",

                result:
                    "Ranění dostali dostupnou zdravotnickou péči. Rozsah pomoci závisel na množství vybavení, které sis připravil."
            },

            {
                text:
                    "Uvolnit místo v zásobovacích vozech. Ranění, kteří nejsou schopni samostatného pochodu, budou přepravováni společně s jednotkou. Kvůli omezené kapacitě však bude nutné opustit část zásob.",

                result:
                    "Část raněných získala místo ve vozech. Jejich přeprava však znamenala ztrátu části převáženého vybavení."
            },

            {
                text:
                    "Vyhledat polní ošetřovnu. Pokusíš se získat pomoc od vojenských lékařů mimo vlastní jednotku. Čekání na ošetření však může být dlouhé a spotřebujete další zásoby.",

                result:
                    "Část mužů získala pomoc v polní ošetřovně. Během čekání však jednotka spotřebovala další potraviny a vodu."
            }

        ]

    },


    after_battle: {

        description:
            "Bitva u Borodina skončila a Napoleon vydal rozkaz pokračovat směrem k Moskvě. Mnozí vojáci jsou po náročném střetnutí fyzicky i psychicky vyčerpaní. Důstojníci se snaží obnovit pořádek a připravit muže na další pochod. Někteří vojáci věří, že dobytím Moskvy válka brzy skončí. Ty však musíš rozhodnout, jak připravíš oslabenou jednotku na další cestu.",

        options: [

            {
                text:
                    "Zvýšit příděly potravin. Dopřeješ mužům vydatnější jídlo, aby získali energii a znovu důvěřovali svému velení. Budeš však muset využít větší část zbývajících zásob.",

                result:
                    "Dostupné jídlo pomohlo mužům nabrat síly. Zásoby potravin se však dále zmenšily."
            },

            {
                text:
                    "Nařídit odpočinek. Jednotka se před dalším pochodem krátce zastaví, aby si muži mohli odpočinout a připravit výstroj. Během zastávky bude pokračovat spotřeba zásob.",

                result:
                    "Muži získali příležitost zotavit se po náročné bitvě. Odpočinek však nebyl bez nákladů."
            },

            {
                text:
                    "Uchovat zásoby na později. Jednotka bude pokračovat bez zvýšených přídělů a delšího odpočinku. Předpokládáš, že rezervy budou důležitější během dalších etap výpravy.",

                result:
                    "Podařilo se uchovat zásoby, ale muži pokračovali v pochodu vyčerpaní a oslabení."
            }

        ]

    },


    // ==============================================
    // MOSKVA
    // ==============================================

    moscow_fire: {

        description:
            "Po dlouhém a vyčerpávajícím pochodu vstupujete 14. září 1812 do Moskvy. Místo očekávaného vítězného přivítání však nacházíte z velké části opuštěné město. V několika částech Moskvy vypukly rozsáhlé požáry a vítr roznáší kouř mezi jednotlivými ulicemi. Některé vaše zásobovací vozy se nacházejí nebezpečně blízko hořících budov. Důstojníci čekají na tvůj rozkaz, zatímco se situace každou chvílí zhoršuje.",

        options: [

            {
                text:
                    "Zachránit zásobovací vozy. Vyčleníš část mužů k přesunu dostupného vybavení do bezpečné oblasti. Zásoby jsou pro další fungování jednotky nezbytné, ale přesun bude vyžadovat značné úsilí.",

                result:
                    "Muži se soustředili na ochranu zásobovacích vozů. Náročný přesun je však stál další síly."
            },

            {
                text:
                    "Pokusit se zastavit šíření požáru. Nařídíš mužům pomáhat při hašení budov v okolí stanoviště. Riskuješ však vyčerpání vojáků a spotřebu vody.",

                result:
                    "Jednotka pomáhala omezovat požár ve svém okolí. Muži jsou však vyčerpaní a při hašení spotřebovali část vody."
            },

            {
                text:
                    "Okamžitě evakuovat jednotku. Bezpečnost vojáků má přednost před materiálním vybavením. Nařídíš přesun mimo ohroženou oblast, i kdyby to znamenalo zanechat část zásob ve městě.",

                result:
                    "Muži se dostali mimo bezprostřední nebezpečí. Část zásob však zůstala v ohrožené oblasti."
            }

        ]

    },


    waiting_for_peace: {

        description:
            "Napoleon obsadil Moskvu a očekává, že ruský car Alexandr I. bude ochoten uzavřít mír. Dny však ubíhají a žádná dohoda nepřichází. Velká část města je poničená a možnosti zásobování jsou omezené. Mezi vojáky se šíří nejistota, protože nikdo neví, jak dlouho zde armáda zůstane. Jako velitel musíš rozhodnout, jak tvoje jednotka využije dobu čekání.",

        options: [

            {
                text:
                    "Prohledat dostupné části města. Vyšleš muže hledat využitelné oblečení, obuv a další vybavení. Získané předměty mohou být užitečné, ale hledání bude fyzicky náročné.",

                result:
                    "V dostupných částech města se podařilo najít některé použitelné předměty. Hledání však muže dále vyčerpalo."
            },

            {
                text:
                    "Zavést úsporný režim. Omezíš spotřebu potravin a budeš se snažit uchovat rezervy do chvíle, než Napoleon vydá další rozkaz. Dlouhé čekání však může zhoršit náladu mužů.",

                result:
                    "Jednotce se podařilo uchovat část zásob. Nejistota a omezené příděly však ovlivnily morálku."
            },

            {
                text:
                    "Využít čekání k zotavení. Mužům poskytneš co nejvíce odpočinku a dostupnou péči. Zdravotní stav jednotky se může zlepšit, ale zásoby budou nadále ubývat.",

                result:
                    "Odpočinek pomohl vyčerpaným vojákům. Pobyt ve městě však znamenal další spotřebu potravin."
            }

        ]

    },


    moscow_cold: {

        description:
            "Od příchodu do Moskvy uplynulo několik týdnů a nastal říjen. Dny se zkracují, noci jsou chladnější a objevují se první sněhové vločky. Mnozí vojáci mají stále stejné oblečení, ve kterém vyrazili na výpravu během léta. Důstojníci tě upozorňují, že další ochlazování může znamenat vážný problém. Musíš rozhodnout, zda využiješ zimní vybavení již nyní, nebo si ho ponecháš v rezervě.",

        options: [

            {
                text:
                    "Rozdat teplé oblečení. Využiješ dostupné kabáty, rukavice a přikrývky, aby byli muži lépe chráněni před chladem. Vydané vybavení již nebude součástí zásobovacích rezerv.",

                result:
                    "Dostupné zimní vybavení bylo rozděleno mezi vojáky. Muži, kteří jej získali, budou lépe chráněni také v dalších etapách výpravy."
            },

            {
                text:
                    "Vyhledat chráněné ubytování. Pokusíš se přesunout muže do zachovalých budov, kde budou méně vystaveni chladu. Zimní vybavení zatím ponecháš v zásobovacích vozech.",

                result:
                    "Část mužů našla vhodný přístřešek. Ochrana je však pouze dočasná a bude záviset na dalším vývoji situace."
            },

            {
                text:
                    "Ponechat zimní vybavení v rezervě. Současné ochlazení považuješ za zvládnutelné a chceš zásoby uchovat pro případ silnějších mrazů. Muži se zatím budou muset spokojit se stávajícím oblečením.",

                result:
                    "Zimní vybavení zůstalo v rezervě. Chlad však již začíná ovlivňovat zdraví a náladu vojáků."
            }

        ]

    },


    // ==============================================
    // ÚSTUP Z MOSKVY
    // ==============================================

    retreat_hunger: {

        description:
            "Dne 19. října 1812 Napoleonova armáda opustila Moskvu, protože se nepodařilo uzavřít očekávaný mír. Pokus o návrat jižnější cestou nevyšel a armáda se musela vrátit na trasu vedoucí zpustošenou krajinou. Vesnice, kterými jste již dříve procházeli, nabízejí jen velmi omezené zásoby. Hladoví vojáci mají stále méně sil a počasí se postupně zhoršuje. Musíš rozhodnout, jak naložíš se zbývajícími potravinami.",

        options: [

            {
                text:
                    "Výrazně snížit příděly. Každému muži přidělíš pouze omezené množství jídla, aby zásoby vydržely co nejdéle. Riskuješ však další oslabení hladových a vyčerpaných vojáků.",

                result:
                    "Spotřeba potravin se snížila. Hlad však dále ovlivňuje zdraví, sílu a morálku jednotky."
            },

            {
                text:
                    "Využít rezervní potraviny. Rozdáš dodatečné zásoby, které sis připravil pro mimořádné situace. Muži mohou získat potřebnou energii, ale rezervy budou menší.",

                result:
                    "Dostupné rezervy pomohly mužům doplnit síly. Rozsah pomoci závisel na množství potravin v zásobovacích vozech."
            },

            {
                text:
                    "Hledat potraviny v okolí. Vyšleš část jednotky prozkoumat opuštěné vesnice a statky. Existuje možnost získat další jídlo, ale hledání bude stát muže cennou energii.",

                result:
                    "V okolí se podařilo najít pouze malé množství potravin. Hledání znamenalo další vyčerpání mužů."
            }

        ]

    },


    exhausted_horses: {

        description:
            "Zásobovací vozy se stále obtížněji pohybují po rozbahněných a později namrzajících cestách. Koně nemají dostatek kvalitního krmiva a dlouhé pochody je vyčerpávají. Některá zvířata již nejsou schopna táhnout těžký náklad. Bez koní však nebude možné přepravovat veškeré zbývající vybavení. Důstojníci čekají, jakým způsobem se pokusíš situaci vyřešit.",

        options: [

            {
                text:
                    "Využít zásoby krmiva. Rozdělíš dostupné krmivo mezi zesláblé koně, aby mohli pokračovat v cestě. Spotřebuješ však část rezerv určených pro další pochod.",

                result:
                    "Dostupné krmivo pomohlo části koní. Výsledek závisel na množství krmiva, které jednotce zbývalo."
            },

            {
                text:
                    "Snížit hmotnost zásobovacích vozů. Nařídíš opustit část převáženého vybavení, aby koně nemuseli táhnout tak těžký náklad. Opuštěné zásoby již nebude možné později využít.",

                result:
                    "Koně mohou pokračovat s menším nákladem. Jednotka však přišla o část zbývajícího vybavení."
            },

            {
                text:
                    "Dopřát koním odpočinek. Zastavíš jednotku na vhodném místě, aby si zesláblá zvířata mohla odpočinout. Muži však během čekání zůstanou vystaveni chladu a spotřebují další zásoby.",

                result:
                    "Odpočinek pomohl zmírnit vyčerpání zvířat. Delší pobyt v nepříznivém počasí však oslabil muže."
            }

        ]

    },


    // ==============================================
    // BEREZINA
    // ==============================================

    severe_cold: {

        description:
            "Blížíte se k řece Berezině a podmínky jsou stále obtížnější. Vlhké oblečení, studený vítr a sníh připravují vojáky o poslední zbytky energie. Mnozí muži mají po několika měsících pochodu poškozené boty a nedostatečnou ochranu před chladem. Najít vhodné místo k přenocování je stále obtížnější. Musíš rozhodnout, jak ochráníš zbývající jednotku během další chladné noci.",

        options: [

            {
                text:
                    "Rozdat zbývající oblečení a obuv. Dostupné kabáty, přikrývky a náhradní boty přidělíš vojákům, kteří je potřebují. Zmenšíš tím rezervy, ale získáš dlouhodobější ochranu mužů.",

                result:
                    "Dostupné oblečení a obuv byly rozděleny mezi vojáky. Úroveň ochrany závisí na množství zbývajícího vybavení."
            },

            {
                text:
                    "Využít stany a přikrývky. Pokusíš se vytvořit chráněná místa, kde budou moci promrzlí muži přenocovat. Možnosti přístřeší budou záviset na tom, kolik vybavení jednotka stále převáží.",

                result:
                    "Dostupné přístřešky poskytly části jednotky ochranu před nepříznivým počasím."
            },

            {
                text:
                    "Hledat přirozený úkryt v okolí. Pokusíš se využít opuštěné budovy nebo místa chráněná před větrem. Vlastní vybavení tak zůstane v rezervě, ale vhodný úkryt nemusí najít všichni.",

                result:
                    "Někteří muži nalezli přístřeší. Ostatní však museli zůstat vystaveni chladu a nepříznivému počasí."
            }

        ]

    },


    river_crossing: {

        description:
            "Na konci listopadu dorazila Napoleonova armáda k řece Berezině. Řeka není dostatečně zamrzlá, aby po ní mohly bezpečně přejít tisíce lidí a zásobovací vozy. Francouzští ženisté vybudovali provizorní mosty, přes které se armáda snaží dostat na druhý břeh. V okolí panuje chaos a vyčerpaní lidé se snaží zachránit sebe i svůj majetek. Tvá jednotka musí překonat řeku a ty musíš určit její hlavní prioritu.",

        options: [

            {
                text:
                    "Přednostně pomoci raněným a nemocným. Schopnější vojáci budou pomáhat těm, kteří nedokážou přejít samostatně. Pokud to bude nutné, obětuješ část materiálního vybavení.",

                result:
                    "Muži se pokusili dostat nejslabší členy jednotky do bezpečí. Při náročném přechodu však část zásob zůstala opuštěná."
            },

            {
                text:
                    "Soustředit se na zachování zásob. Pověříš dostupné muže ochranou zásobovacích vozů a vybavení potřebného pro další cestu. Vyčerpaným vojákům však bude možné poskytnout méně pomoci.",

                result:
                    "Jednotka upřednostnila ochranu materiálu. Někteří zesláblí muži však během přechodu neměli dostatečnou podporu."
            },

            {
                text:
                    "Překonat řeku společnými silami. Nařídíš mužům držet pohromadě a vzájemně si pomáhat. Společný postup může posílit soudržnost jednotky, přestože bude fyzicky velmi náročný.",

                result:
                    "Vzájemná pomoc podpořila soudržnost jednotky. Náročný přechod však stál muže mnoho zbývajících sil."
            }

        ]

    },


    last_supplies: {

        description:
            "Překonali jste Berezinu, ale stále vás čeká dlouhá cesta směrem na západ. Mnoho mužů je promrzlých, hladových a na pokraji úplného vyčerpání. Důstojníci kontrolují zásobovací vozy a zjišťují, že potravin je stále méně. Někteří vojáci žádají, aby zbývající jídlo dostali především ti nejslabší. Jako velitel musíš rozhodnout, jak se zbývajícími potravinami naložíš.",

        options: [

            {
                text:
                    "Rozdělit dostupné potraviny rovnoměrně. Každý voják obdrží stejný příděl bez ohledu na svůj zdravotní stav nebo hodnost. Spravedlivé rozdělení může pomoci udržet jednotku pohromadě.",

                result:
                    "Dostupné potraviny byly rozděleny mezi muže rovnoměrně. Společný přístup pomohl podpořit soudržnost jednotky."
            },

            {
                text:
                    "Upřednostnit nemocné a zesláblé. Největší část dostupného jídla dostanou vojáci, kteří jsou v nejhorším zdravotním stavu. Ostatní muži se však budou muset spokojit s menšími příděly.",

                result:
                    "Nejslabší členové jednotky dostali přednost při rozdělování dostupných potravin."
            },

            {
                text:
                    "Uchovat rezervu na poslední úsek cesty. Omezíš současné příděly, aby jednotka měla ještě nějaké potraviny během závěrečného pochodu. Muži však budou muset nadále snášet hlad.",

                result:
                    "Část potravin zůstala v rezervě. Nedostatečné příděly však dále ovlivňují zdraví a morálku jednotky."
            }

        ]

    },


    // ==============================================
    // NÁVRAT
    // ==============================================

    final_march: {

        description:
            "Je prosinec roku 1812 a tvoje jednotka se pomalu blíží k řece Němen, kterou před několika měsíci překročila. Krajinu nyní pokrývá sníh a muži čelí silnému mrazu. Napoleonova armáda již zdaleka nepřipomíná mohutné vojsko, které v červnu zahájilo výpravu. Zbývající vojáci jsou vyčerpaní a každý další úsek cesty je pro ně nesmírně obtížný. Čeká tě poslední rozhodnutí, které může ovlivnit osud tvých mužů.",

        options: [

            {
                text:
                    "Využít poslední rezervy. Rozdáš dostupné rezervní potraviny a část zbývajícího zimního oblečení. Chceš dát vojákům co největší šanci zvládnout poslední úsek výpravy.",

                result:
                    "Dostupné rezervy byly využity k dokončení cesty. Jejich množství ovlivnilo, jakou pomoc mohli muži získat."
            },

            {
                text:
                    "Postupovat pomalu a pomáhat slabším. Nařídíš, aby schopnější muži podporovali své vyčerpané spolubojovníky. Pomalejší postup však prodlouží pobyt jednotky v nepříznivých podmínkách.",

                result:
                    "Muži si během posledního pochodu vzájemně pomáhali. Cesta byla náročnější, ale jednotka si zachovala větší soudržnost."
            },

            {
                text:
                    "Pokračovat bez dalšího zastavení. Chceš co nejrychleji dokončit výpravu a dostat jednotku z nepříznivých podmínek. Zesláblí muži však mohou mít problém udržet požadované tempo.",

                result:
                    "Jednotka pokračovala bez delšího odpočinku. Poslední pochod znamenal značné vyčerpání zbývajících vojáků."
            }

        ]

    }

};


// ==================================================
// AUTOMATICKÉ NAHRAZENÍ PŮVODNÍCH TEXTŮ
// ==================================================

chapters.forEach(chapter => {

    chapter.events.forEach(event => {

        const extended = extendedStories[event.id];

        if (!extended) return;

        event.description = extended.description;

        event.options.forEach((option, index) => {

            const newOption = extended.options[index];

            if (!newOption) return;

            option.text = newOption.text;

            option.result = newOption.result;

        });

    });

});


// ==================================================
// END OF EXTENDED STORIES
// ==================================================