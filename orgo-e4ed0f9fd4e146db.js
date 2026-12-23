;
/* mechanism-bank.js */
const MECHANISM_BANK = {
  "easy": [
    {
      "id": "classify-easy-5",
      "graph": {
        "name": "Alcohol",
        "atoms": [
          {
            "id": "a0",
            "e": "C",
            "x": 100,
            "y": 220,
            "h": 3,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a1",
            "e": "O",
            "x": 160.6217782649107,
            "y": 185,
            "h": 1,
            "lp": 2,
            "charge": 0
          }
        ],
        "bonds": [
          {
            "id": "b0",
            "a": "a0",
            "b": "a1",
            "order": 1
          }
        ],
        "sites": {
          "a1": "Nucleophilic"
        }
      },
      "marked": "a1",
      "answer": "Nucleophilic",
      "prompt": "Classify the marked site.",
      "hint": "Ask whether this site can donate an electron pair, accept one, or neither.",
      "explanation": "Oxygen can donate a lone pair to an electrophile.",
      "kind": "classify"
    },
    {
      "id": "classify-easy-8",
      "graph": {
        "name": "Ether",
        "atoms": [
          {
            "id": "a0",
            "e": "C",
            "x": 100,
            "y": 220,
            "h": 3,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a1",
            "e": "C",
            "x": 160.6217782649107,
            "y": 185,
            "h": 2,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a2",
            "e": "O",
            "x": 221.24355652982138,
            "y": 220,
            "h": 0,
            "lp": 2,
            "charge": 0
          },
          {
            "id": "a3",
            "e": "C",
            "x": 281.86533479473206,
            "y": 185,
            "h": 3,
            "lp": 0,
            "charge": 0
          }
        ],
        "bonds": [
          {
            "id": "b0",
            "a": "a0",
            "b": "a1",
            "order": 1
          },
          {
            "id": "b1",
            "a": "a1",
            "b": "a2",
            "order": 1
          },
          {
            "id": "b2",
            "a": "a2",
            "b": "a3",
            "order": 1
          }
        ],
        "sites": {
          "a2": "Nucleophilic"
        }
      },
      "marked": "a2",
      "answer": "Nucleophilic",
      "prompt": "Classify the marked site.",
      "hint": "Ask whether this site can donate an electron pair, accept one, or neither.",
      "explanation": "Oxygen can donate a lone pair to an electrophile.",
      "kind": "classify"
    },
    {
      "id": "classify-easy-4",
      "graph": {
        "name": "Alkane",
        "atoms": [
          {
            "id": "a0",
            "e": "C",
            "x": 100,
            "y": 220,
            "h": 3,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a1",
            "e": "C",
            "x": 160.6217782649107,
            "y": 185,
            "h": 2,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a2",
            "e": "C",
            "x": 221.2435565298214,
            "y": 220,
            "h": 2,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a3",
            "e": "C",
            "x": 281.8653347947321,
            "y": 185,
            "h": 3,
            "lp": 0,
            "charge": 0
          }
        ],
        "bonds": [
          {
            "id": "b0",
            "a": "a0",
            "b": "a1",
            "order": 1
          },
          {
            "id": "b1",
            "a": "a1",
            "b": "a2",
            "order": 1
          },
          {
            "id": "b2",
            "a": "a2",
            "b": "a3",
            "order": 1
          }
        ],
        "sites": {}
      },
      "marked": "a2",
      "answer": "Neither",
      "prompt": "Classify the marked site.",
      "hint": "Ask whether this site can donate an electron pair, accept one, or neither.",
      "explanation": "This saturated carbon is neither a typical electron-pair donor nor acceptor in introductory polar mechanisms.",
      "kind": "classify"
    },
    {
      "id": "label-easy-4",
      "graph": {
        "name": "Alkane",
        "atoms": [
          {
            "id": "a0",
            "e": "C",
            "x": 100,
            "y": 220,
            "h": 3,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a1",
            "e": "C",
            "x": 160.6217782649107,
            "y": 185,
            "h": 2,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a2",
            "e": "C",
            "x": 221.2435565298214,
            "y": 220,
            "h": 2,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a3",
            "e": "C",
            "x": 281.8653347947321,
            "y": 185,
            "h": 3,
            "lp": 0,
            "charge": 0
          }
        ],
        "bonds": [
          {
            "id": "b0",
            "a": "a0",
            "b": "a1",
            "order": 1
          },
          {
            "id": "b1",
            "a": "a1",
            "b": "a2",
            "order": 1
          },
          {
            "id": "b2",
            "a": "a2",
            "b": "a3",
            "order": 1
          }
        ],
        "sites": {}
      },
      "sites": {},
      "prompt": "Label the main nucleophilic and electrophilic sites.",
      "hint": "Focus on the main heavy-atom sites and C=C \u03c0 bonds. Carbonyl and nitrile carbons, and carbons bonded to leaving groups, can accept electron pairs.",
      "explanation": "No principal nucleophilic or electrophilic site is shown in this introductory example.",
      "kind": "label"
    },
    {
      "id": "pair-easy-8",
      "graph": {
        "name": "Alkoxide",
        "atoms": [
          {
            "id": "a0",
            "e": "C",
            "x": 100,
            "y": 220,
            "h": 3,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a1",
            "e": "C",
            "x": 160.6217782649107,
            "y": 185,
            "h": 2,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a2",
            "e": "C",
            "x": 221.2435565298214,
            "y": 220,
            "h": 2,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a3",
            "e": "C",
            "x": 281.8653347947321,
            "y": 185,
            "h": 2,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a4",
            "e": "O",
            "x": 342.4871130596428,
            "y": 220,
            "h": 0,
            "lp": 3,
            "charge": -1
          }
        ],
        "bonds": [
          {
            "id": "b0",
            "a": "a0",
            "b": "a1",
            "order": 1
          },
          {
            "id": "b1",
            "a": "a1",
            "b": "a2",
            "order": 1
          },
          {
            "id": "b2",
            "a": "a2",
            "b": "a3",
            "order": 1
          },
          {
            "id": "b3",
            "a": "a3",
            "b": "a4",
            "order": 1
          }
        ],
        "sites": {
          "a4": "Nucleophilic"
        }
      },
      "secondGraph": {
        "name": "Alkyl Cl",
        "atoms": [
          {
            "id": "a0",
            "e": "C",
            "x": 100,
            "y": 220,
            "h": 3,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a1",
            "e": "C",
            "x": 160.6217782649107,
            "y": 185,
            "h": 2,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a2",
            "e": "C",
            "x": 221.2435565298214,
            "y": 220,
            "h": 2,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a3",
            "e": "Cl",
            "x": 281.8653347947321,
            "y": 185,
            "h": 0,
            "lp": 3,
            "charge": 0
          }
        ],
        "bonds": [
          {
            "id": "b0",
            "a": "a0",
            "b": "a1",
            "order": 1
          },
          {
            "id": "b1",
            "a": "a1",
            "b": "a2",
            "order": 1
          },
          {
            "id": "b2",
            "a": "a2",
            "b": "a3",
            "order": 1
          }
        ],
        "sites": {
          "a2": "Electrophilic"
        }
      },
      "sites": {
        "left:a4": "Nucleophilic",
        "right:a2": "Electrophilic"
      },
      "prompt": "Select an electron donor on the left and an acceptor on the right.",
      "hint": "The donor supplies an electron pair. The acceptor is an electron-poor atom.",
      "explanation": "The selected nucleophilic site donates an electron pair to the selected electrophilic site.",
      "kind": "pair"
    },
    {
      "id": "classify-easy-6",
      "graph": {
        "name": "Ion",
        "atoms": [
          {
            "id": "a0",
            "e": "Br",
            "x": 180,
            "y": 200,
            "h": 0,
            "lp": 4,
            "charge": -1
          }
        ],
        "bonds": [],
        "sites": {
          "a0": "Nucleophilic"
        }
      },
      "marked": "a0",
      "answer": "Nucleophilic",
      "prompt": "Classify the marked site.",
      "hint": "Ask whether this site can donate an electron pair, accept one, or neither.",
      "explanation": "The halide ion can donate a lone pair to an electrophile.",
      "kind": "classify"
    },
    {
      "id": "pair-easy-1",
      "graph": {
        "name": "Primary amine",
        "atoms": [
          {
            "id": "a0",
            "e": "C",
            "x": 100,
            "y": 220,
            "h": 3,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a1",
            "e": "N",
            "x": 160.6217782649107,
            "y": 185,
            "h": 2,
            "lp": 1,
            "charge": 0
          }
        ],
        "bonds": [
          {
            "id": "b0",
            "a": "a0",
            "b": "a1",
            "order": 1
          }
        ],
        "sites": {
          "a1": "Nucleophilic"
        }
      },
      "secondGraph": {
        "name": "Ketone",
        "atoms": [
          {
            "id": "a0",
            "e": "C",
            "x": 100,
            "y": 220,
            "h": 3,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a1",
            "e": "C",
            "x": 160.6217782649107,
            "y": 185,
            "h": 0,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a2",
            "e": "C",
            "x": 221.2435565298214,
            "y": 220,
            "h": 3,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a3",
            "e": "O",
            "x": 160.62177826491066,
            "y": 115,
            "h": 0,
            "lp": 2,
            "charge": 0
          }
        ],
        "bonds": [
          {
            "id": "b0",
            "a": "a0",
            "b": "a1",
            "order": 1
          },
          {
            "id": "b1",
            "a": "a1",
            "b": "a2",
            "order": 1
          },
          {
            "id": "b2",
            "a": "a1",
            "b": "a3",
            "order": 2
          }
        ],
        "sites": {
          "a1": "Electrophilic",
          "a3": "Nucleophilic"
        }
      },
      "sites": {
        "left:a1": "Nucleophilic",
        "right:a1": "Electrophilic"
      },
      "prompt": "Select an electron donor on the left and an acceptor on the right.",
      "hint": "The donor supplies an electron pair. The acceptor is an electron-poor atom.",
      "explanation": "The selected nucleophilic site donates an electron pair to the selected electrophilic site.",
      "kind": "pair"
    },
    {
      "id": "classify-easy-14",
      "graph": {
        "name": "Quaternary ammonium",
        "atoms": [
          {
            "id": "a0",
            "e": "N",
            "x": 220,
            "y": 200,
            "h": 0,
            "lp": 0,
            "charge": 1
          },
          {
            "id": "a1",
            "e": "C",
            "x": 220,
            "y": 130,
            "h": 3,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a2",
            "e": "C",
            "x": 290,
            "y": 200,
            "h": 3,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a3",
            "e": "C",
            "x": 220,
            "y": 270,
            "h": 3,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a4",
            "e": "C",
            "x": 150,
            "y": 200,
            "h": 3,
            "lp": 0,
            "charge": 0
          }
        ],
        "bonds": [
          {
            "id": "b0",
            "a": "a0",
            "b": "a1",
            "order": 1
          },
          {
            "id": "b1",
            "a": "a0",
            "b": "a2",
            "order": 1
          },
          {
            "id": "b2",
            "a": "a0",
            "b": "a3",
            "order": 1
          },
          {
            "id": "b3",
            "a": "a0",
            "b": "a4",
            "order": 1
          }
        ],
        "sites": {}
      },
      "marked": "a0",
      "answer": "Neither",
      "prompt": "Classify the marked site.",
      "hint": "Ask whether this site can donate an electron pair, accept one, or neither.",
      "explanation": "This nitrogen has four bonds, a full octet and no lone pair. Positive charge alone does not make the nitrogen a typical electrophilic site.",
      "kind": "classify"
    },
    {
      "id": "label-easy-15",
      "graph": {
        "name": "Aldehyde",
        "atoms": [
          {
            "id": "a0",
            "e": "C",
            "x": 100,
            "y": 220,
            "h": 3,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a1",
            "e": "C",
            "x": 160.6217782649107,
            "y": 185,
            "h": 1,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a2",
            "e": "O",
            "x": 160.6217782649107,
            "y": 115,
            "h": 0,
            "lp": 2,
            "charge": 0
          }
        ],
        "bonds": [
          {
            "id": "b0",
            "a": "a0",
            "b": "a1",
            "order": 1
          },
          {
            "id": "b1",
            "a": "a1",
            "b": "a2",
            "order": 2
          }
        ],
        "sites": {
          "a1": "Electrophilic",
          "a2": "Nucleophilic"
        }
      },
      "sites": {
        "a1": "Electrophilic",
        "a2": "Nucleophilic"
      },
      "prompt": "Label the main nucleophilic and electrophilic sites.",
      "hint": "Focus on the main heavy-atom sites and C=C \u03c0 bonds. Carbonyl and nitrile carbons, and carbons bonded to leaving groups, can accept electron pairs.",
      "explanation": "Nucleophilic sites donate electron pairs; electrophilic sites accept them. The labelled sites match these roles.",
      "kind": "label"
    },
    {
      "id": "pair-easy-18",
      "graph": {
        "name": "Alkoxide",
        "atoms": [
          {
            "id": "a0",
            "e": "C",
            "x": 100,
            "y": 220,
            "h": 3,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a1",
            "e": "C",
            "x": 160.6217782649107,
            "y": 185,
            "h": 2,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a2",
            "e": "C",
            "x": 221.2435565298214,
            "y": 220,
            "h": 2,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a3",
            "e": "O",
            "x": 281.8653347947321,
            "y": 185,
            "h": 0,
            "lp": 3,
            "charge": -1
          }
        ],
        "bonds": [
          {
            "id": "b0",
            "a": "a0",
            "b": "a1",
            "order": 1
          },
          {
            "id": "b1",
            "a": "a1",
            "b": "a2",
            "order": 1
          },
          {
            "id": "b2",
            "a": "a2",
            "b": "a3",
            "order": 1
          }
        ],
        "sites": {
          "a3": "Nucleophilic"
        }
      },
      "secondGraph": {
        "name": "Aldehyde",
        "atoms": [
          {
            "id": "a0",
            "e": "C",
            "x": 100,
            "y": 220,
            "h": 3,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a1",
            "e": "C",
            "x": 160.6217782649107,
            "y": 185,
            "h": 2,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a2",
            "e": "C",
            "x": 221.2435565298214,
            "y": 220,
            "h": 2,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a3",
            "e": "C",
            "x": 281.8653347947321,
            "y": 185,
            "h": 1,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a4",
            "e": "O",
            "x": 281.8653347947321,
            "y": 115,
            "h": 0,
            "lp": 2,
            "charge": 0
          }
        ],
        "bonds": [
          {
            "id": "b0",
            "a": "a0",
            "b": "a1",
            "order": 1
          },
          {
            "id": "b1",
            "a": "a1",
            "b": "a2",
            "order": 1
          },
          {
            "id": "b2",
            "a": "a2",
            "b": "a3",
            "order": 1
          },
          {
            "id": "b3",
            "a": "a3",
            "b": "a4",
            "order": 2
          }
        ],
        "sites": {
          "a3": "Electrophilic",
          "a4": "Nucleophilic"
        }
      },
      "sites": {
        "left:a3": "Nucleophilic",
        "right:a3": "Electrophilic"
      },
      "prompt": "Select an electron donor on the left and an acceptor on the right.",
      "hint": "The donor supplies an electron pair. The acceptor is an electron-poor atom.",
      "explanation": "The alkoxide oxygen donates a lone pair to the electrophilic carbonyl carbon. The question identifies the donor and acceptor for the initial nucleophilic addition.",
      "kind": "pair"
    },
    {
      "id": "classify-easy-3",
      "graph": {
        "name": "Primary amine",
        "atoms": [
          {
            "id": "a0",
            "e": "C",
            "x": 100,
            "y": 220,
            "h": 3,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a1",
            "e": "N",
            "x": 160.6217782649107,
            "y": 185,
            "h": 2,
            "lp": 1,
            "charge": 0
          }
        ],
        "bonds": [
          {
            "id": "b0",
            "a": "a0",
            "b": "a1",
            "order": 1
          }
        ],
        "sites": {
          "a1": "Nucleophilic"
        }
      },
      "marked": "a1",
      "answer": "Nucleophilic",
      "prompt": "Classify the marked site.",
      "hint": "Ask whether this site can donate an electron pair, accept one, or neither.",
      "explanation": "Nitrogen can donate a lone pair to an electrophile.",
      "kind": "classify"
    },
    {
      "id": "pair-easy-4",
      "graph": {
        "name": "Primary amine",
        "atoms": [
          {
            "id": "a0",
            "e": "C",
            "x": 100,
            "y": 220,
            "h": 3,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a1",
            "e": "C",
            "x": 160.6217782649107,
            "y": 185,
            "h": 2,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a2",
            "e": "C",
            "x": 221.2435565298214,
            "y": 220,
            "h": 2,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a3",
            "e": "C",
            "x": 281.8653347947321,
            "y": 185,
            "h": 2,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a4",
            "e": "N",
            "x": 342.4871130596428,
            "y": 220,
            "h": 2,
            "lp": 1,
            "charge": 0
          }
        ],
        "bonds": [
          {
            "id": "b0",
            "a": "a0",
            "b": "a1",
            "order": 1
          },
          {
            "id": "b1",
            "a": "a1",
            "b": "a2",
            "order": 1
          },
          {
            "id": "b2",
            "a": "a2",
            "b": "a3",
            "order": 1
          },
          {
            "id": "b3",
            "a": "a3",
            "b": "a4",
            "order": 1
          }
        ],
        "sites": {
          "a4": "Nucleophilic"
        }
      },
      "secondGraph": {
        "name": "Ketone",
        "atoms": [
          {
            "id": "a0",
            "e": "C",
            "x": 100,
            "y": 220,
            "h": 3,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a1",
            "e": "C",
            "x": 160.6217782649107,
            "y": 185,
            "h": 0,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a2",
            "e": "C",
            "x": 221.2435565298214,
            "y": 220,
            "h": 3,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a3",
            "e": "O",
            "x": 160.62177826491066,
            "y": 115,
            "h": 0,
            "lp": 2,
            "charge": 0
          }
        ],
        "bonds": [
          {
            "id": "b0",
            "a": "a0",
            "b": "a1",
            "order": 1
          },
          {
            "id": "b1",
            "a": "a1",
            "b": "a2",
            "order": 1
          },
          {
            "id": "b2",
            "a": "a1",
            "b": "a3",
            "order": 2
          }
        ],
        "sites": {
          "a1": "Electrophilic",
          "a3": "Nucleophilic"
        }
      },
      "sites": {
        "left:a4": "Nucleophilic",
        "right:a1": "Electrophilic"
      },
      "prompt": "Select an electron donor on the left and an acceptor on the right.",
      "hint": "The donor supplies an electron pair. The acceptor is an electron-poor atom.",
      "explanation": "The selected nucleophilic site donates an electron pair to the selected electrophilic site.",
      "kind": "pair"
    },
    {
      "id": "label-easy-5",
      "graph": {
        "name": "Alcohol",
        "atoms": [
          {
            "id": "a0",
            "e": "C",
            "x": 100,
            "y": 220,
            "h": 3,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a1",
            "e": "O",
            "x": 160.6217782649107,
            "y": 185,
            "h": 1,
            "lp": 2,
            "charge": 0
          }
        ],
        "bonds": [
          {
            "id": "b0",
            "a": "a0",
            "b": "a1",
            "order": 1
          }
        ],
        "sites": {
          "a1": "Nucleophilic"
        }
      },
      "sites": {
        "a1": "Nucleophilic"
      },
      "prompt": "Label the main nucleophilic and electrophilic sites.",
      "hint": "Focus on the main heavy-atom sites and C=C \u03c0 bonds. Carbonyl and nitrile carbons, and carbons bonded to leaving groups, can accept electron pairs.",
      "explanation": "Nucleophilic sites donate electron pairs; electrophilic sites accept them. The labelled sites match these roles.",
      "kind": "label"
    },
    {
      "id": "pair-easy-5",
      "graph": {
        "name": "Alkoxide",
        "atoms": [
          {
            "id": "a0",
            "e": "C",
            "x": 100,
            "y": 220,
            "h": 3,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a1",
            "e": "O",
            "x": 160.6217782649107,
            "y": 185,
            "h": 0,
            "lp": 3,
            "charge": -1
          }
        ],
        "bonds": [
          {
            "id": "b0",
            "a": "a0",
            "b": "a1",
            "order": 1
          }
        ],
        "sites": {
          "a1": "Nucleophilic"
        }
      },
      "secondGraph": {
        "name": "Alkyl Cl",
        "atoms": [
          {
            "id": "a0",
            "e": "C",
            "x": 100,
            "y": 220,
            "h": 3,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a1",
            "e": "C",
            "x": 160.6217782649107,
            "y": 185,
            "h": 2,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a2",
            "e": "C",
            "x": 221.2435565298214,
            "y": 220,
            "h": 2,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a3",
            "e": "Cl",
            "x": 281.8653347947321,
            "y": 185,
            "h": 0,
            "lp": 3,
            "charge": 0
          }
        ],
        "bonds": [
          {
            "id": "b0",
            "a": "a0",
            "b": "a1",
            "order": 1
          },
          {
            "id": "b1",
            "a": "a1",
            "b": "a2",
            "order": 1
          },
          {
            "id": "b2",
            "a": "a2",
            "b": "a3",
            "order": 1
          }
        ],
        "sites": {
          "a2": "Electrophilic"
        }
      },
      "sites": {
        "left:a1": "Nucleophilic",
        "right:a2": "Electrophilic"
      },
      "prompt": "Select an electron donor on the left and an acceptor on the right.",
      "hint": "The donor supplies an electron pair. The acceptor is an electron-poor atom.",
      "explanation": "The selected nucleophilic site donates an electron pair to the selected electrophilic site.",
      "kind": "pair"
    },
    {
      "id": "label-easy-19",
      "graph": {
        "name": "Alcohol",
        "atoms": [
          {
            "id": "a0",
            "e": "C",
            "x": 100,
            "y": 220,
            "h": 3,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a1",
            "e": "C",
            "x": 160.6217782649107,
            "y": 185,
            "h": 2,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a2",
            "e": "C",
            "x": 221.2435565298214,
            "y": 220,
            "h": 2,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a3",
            "e": "O",
            "x": 281.8653347947321,
            "y": 185,
            "h": 1,
            "lp": 2,
            "charge": 0
          }
        ],
        "bonds": [
          {
            "id": "b0",
            "a": "a0",
            "b": "a1",
            "order": 1
          },
          {
            "id": "b1",
            "a": "a1",
            "b": "a2",
            "order": 1
          },
          {
            "id": "b2",
            "a": "a2",
            "b": "a3",
            "order": 1
          }
        ],
        "sites": {
          "a3": "Nucleophilic"
        }
      },
      "sites": {
        "a3": "Nucleophilic"
      },
      "prompt": "Label the main nucleophilic and electrophilic sites.",
      "hint": "Focus on the main heavy-atom sites and C=C \u03c0 bonds. Carbonyl and nitrile carbons, and carbons bonded to leaving groups, can accept electron pairs.",
      "explanation": "Nucleophilic sites donate electron pairs; electrophilic sites accept them. The labelled sites match these roles.",
      "kind": "label"
    },
    {
      "id": "classify-easy-15",
      "graph": {
        "name": "Aldehyde",
        "atoms": [
          {
            "id": "a0",
            "e": "C",
            "x": 100,
            "y": 220,
            "h": 3,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a1",
            "e": "C",
            "x": 160.6217782649107,
            "y": 185,
            "h": 1,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a2",
            "e": "O",
            "x": 160.6217782649107,
            "y": 115,
            "h": 0,
            "lp": 2,
            "charge": 0
          }
        ],
        "bonds": [
          {
            "id": "b0",
            "a": "a0",
            "b": "a1",
            "order": 1
          },
          {
            "id": "b1",
            "a": "a1",
            "b": "a2",
            "order": 2
          }
        ],
        "sites": {
          "a1": "Electrophilic",
          "a2": "Nucleophilic"
        }
      },
      "marked": "a1",
      "answer": "Electrophilic",
      "prompt": "Classify the marked site.",
      "hint": "Ask whether this site can donate an electron pair, accept one, or neither.",
      "explanation": "The C=O bond is polarised toward oxygen, making the carbonyl carbon electrophilic.",
      "kind": "classify"
    },
    {
      "id": "label-easy-6",
      "graph": {
        "name": "Ion",
        "atoms": [
          {
            "id": "a0",
            "e": "Br",
            "x": 180,
            "y": 200,
            "h": 0,
            "lp": 4,
            "charge": -1
          }
        ],
        "bonds": [],
        "sites": {
          "a0": "Nucleophilic"
        }
      },
      "sites": {
        "a0": "Nucleophilic"
      },
      "prompt": "Label the main nucleophilic and electrophilic sites.",
      "hint": "Focus on the main heavy-atom sites and C=C \u03c0 bonds. Carbonyl and nitrile carbons, and carbons bonded to leaving groups, can accept electron pairs.",
      "explanation": "Nucleophilic sites donate electron pairs; electrophilic sites accept them. The labelled sites match these roles.",
      "kind": "label"
    },
    {
      "id": "label-easy-8",
      "graph": {
        "name": "Ether",
        "atoms": [
          {
            "id": "a0",
            "e": "C",
            "x": 100,
            "y": 220,
            "h": 3,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a1",
            "e": "C",
            "x": 160.6217782649107,
            "y": 185,
            "h": 2,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a2",
            "e": "O",
            "x": 221.24355652982138,
            "y": 220,
            "h": 0,
            "lp": 2,
            "charge": 0
          },
          {
            "id": "a3",
            "e": "C",
            "x": 281.86533479473206,
            "y": 185,
            "h": 3,
            "lp": 0,
            "charge": 0
          }
        ],
        "bonds": [
          {
            "id": "b0",
            "a": "a0",
            "b": "a1",
            "order": 1
          },
          {
            "id": "b1",
            "a": "a1",
            "b": "a2",
            "order": 1
          },
          {
            "id": "b2",
            "a": "a2",
            "b": "a3",
            "order": 1
          }
        ],
        "sites": {
          "a2": "Nucleophilic"
        }
      },
      "sites": {
        "a2": "Nucleophilic"
      },
      "prompt": "Label the main nucleophilic and electrophilic sites.",
      "hint": "Focus on the main heavy-atom sites and C=C \u03c0 bonds. Carbonyl and nitrile carbons, and carbons bonded to leaving groups, can accept electron pairs.",
      "explanation": "Nucleophilic sites donate electron pairs; electrophilic sites accept them. The labelled sites match these roles.",
      "kind": "label"
    },
    {
      "id": "label-easy-3",
      "graph": {
        "name": "Primary amine",
        "atoms": [
          {
            "id": "a0",
            "e": "C",
            "x": 100,
            "y": 220,
            "h": 3,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a1",
            "e": "N",
            "x": 160.6217782649107,
            "y": 185,
            "h": 2,
            "lp": 1,
            "charge": 0
          }
        ],
        "bonds": [
          {
            "id": "b0",
            "a": "a0",
            "b": "a1",
            "order": 1
          }
        ],
        "sites": {
          "a1": "Nucleophilic"
        }
      },
      "sites": {
        "a1": "Nucleophilic"
      },
      "prompt": "Label the main nucleophilic and electrophilic sites.",
      "hint": "Focus on the main heavy-atom sites and C=C \u03c0 bonds. Carbonyl and nitrile carbons, and carbons bonded to leaving groups, can accept electron pairs.",
      "explanation": "Nucleophilic sites donate electron pairs; electrophilic sites accept them. The labelled sites match these roles.",
      "kind": "label"
    },
    {
      "id": "label-easy-12",
      "graph": {
        "name": "Ion",
        "atoms": [
          {
            "id": "a0",
            "e": "C",
            "x": 180,
            "y": 200,
            "h": 3,
            "lp": 1,
            "charge": -1
          }
        ],
        "bonds": [],
        "sites": {
          "a0": "Nucleophilic"
        }
      },
      "sites": {
        "a0": "Nucleophilic"
      },
      "prompt": "Label the main nucleophilic and electrophilic sites.",
      "hint": "Focus on the main heavy-atom sites and C=C \u03c0 bonds. Carbonyl and nitrile carbons, and carbons bonded to leaving groups, can accept electron pairs.",
      "explanation": "Nucleophilic sites donate electron pairs; electrophilic sites accept them. The labelled sites match these roles.",
      "kind": "label"
    },
    {
      "id": "pair-easy-14",
      "graph": {
        "name": "Alkoxide",
        "atoms": [
          {
            "id": "a0",
            "e": "C",
            "x": 100,
            "y": 220,
            "h": 3,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a1",
            "e": "C",
            "x": 160.6217782649107,
            "y": 185,
            "h": 2,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a2",
            "e": "O",
            "x": 221.24355652982138,
            "y": 220,
            "h": 0,
            "lp": 3,
            "charge": -1
          }
        ],
        "bonds": [
          {
            "id": "b0",
            "a": "a0",
            "b": "a1",
            "order": 1
          },
          {
            "id": "b1",
            "a": "a1",
            "b": "a2",
            "order": 1
          }
        ],
        "sites": {
          "a2": "Nucleophilic"
        }
      },
      "secondGraph": {
        "name": "Alkyl Cl",
        "atoms": [
          {
            "id": "a0",
            "e": "C",
            "x": 100,
            "y": 220,
            "h": 3,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a1",
            "e": "C",
            "x": 160.6217782649107,
            "y": 185,
            "h": 2,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a2",
            "e": "C",
            "x": 221.2435565298214,
            "y": 220,
            "h": 2,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a3",
            "e": "Cl",
            "x": 281.8653347947321,
            "y": 185,
            "h": 0,
            "lp": 3,
            "charge": 0
          }
        ],
        "bonds": [
          {
            "id": "b0",
            "a": "a0",
            "b": "a1",
            "order": 1
          },
          {
            "id": "b1",
            "a": "a1",
            "b": "a2",
            "order": 1
          },
          {
            "id": "b2",
            "a": "a2",
            "b": "a3",
            "order": 1
          }
        ],
        "sites": {
          "a2": "Electrophilic"
        }
      },
      "sites": {
        "left:a2": "Nucleophilic",
        "right:a2": "Electrophilic"
      },
      "prompt": "Select an electron donor on the left and an acceptor on the right.",
      "hint": "The donor supplies an electron pair. The acceptor is an electron-poor atom.",
      "explanation": "The selected nucleophilic site donates an electron pair to the selected electrophilic site.",
      "kind": "pair"
    },
    {
      "id": "classify-easy-1",
      "graph": {
        "name": "Ion",
        "atoms": [
          {
            "id": "a0",
            "e": "O",
            "x": 180,
            "y": 200,
            "h": 1,
            "lp": 3,
            "charge": -1
          }
        ],
        "bonds": [],
        "sites": {
          "a0": "Nucleophilic"
        }
      },
      "marked": "a0",
      "answer": "Nucleophilic",
      "prompt": "Classify the marked site.",
      "hint": "Ask whether this site can donate an electron pair, accept one, or neither.",
      "explanation": "Oxygen can donate a lone pair to an electrophile. Its negative charge makes it electron-rich.",
      "kind": "classify"
    },
    {
      "id": "classify-easy-18",
      "graph": {
        "name": "Alkyl Cl",
        "atoms": [
          {
            "id": "a0",
            "e": "C",
            "x": 100,
            "y": 220,
            "h": 3,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a1",
            "e": "C",
            "x": 160.6217782649107,
            "y": 185,
            "h": 2,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a2",
            "e": "C",
            "x": 221.2435565298214,
            "y": 220,
            "h": 2,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a3",
            "e": "Cl",
            "x": 281.8653347947321,
            "y": 185,
            "h": 0,
            "lp": 3,
            "charge": 0
          }
        ],
        "bonds": [
          {
            "id": "b0",
            "a": "a0",
            "b": "a1",
            "order": 1
          },
          {
            "id": "b1",
            "a": "a1",
            "b": "a2",
            "order": 1
          },
          {
            "id": "b2",
            "a": "a2",
            "b": "a3",
            "order": 1
          }
        ],
        "sites": {
          "a2": "Electrophilic"
        }
      },
      "marked": "a2",
      "answer": "Electrophilic",
      "prompt": "Classify the marked site.",
      "hint": "Ask whether this site can donate an electron pair, accept one, or neither.",
      "explanation": "The carbon attached to the halogen is an electrophilic site; the halogen can leave when a nucleophile bonds to that carbon.",
      "kind": "classify"
    },
    {
      "id": "pair-easy-12",
      "graph": {
        "name": "Electron donor",
        "atoms": [
          {
            "id": "a0",
            "e": "O",
            "h": 0,
            "lp": 3,
            "charge": -1,
            "x": 316.99485,
            "y": 200.0
          },
          {
            "id": "a1",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 256.37307,
            "y": 235.0
          },
          {
            "id": "a2",
            "e": "C",
            "h": 1,
            "lp": 0,
            "charge": 0,
            "x": 195.75129,
            "y": 200.0
          },
          {
            "id": "a3",
            "e": "C",
            "h": 3,
            "lp": 0,
            "charge": 0,
            "x": 135.12951,
            "y": 235.0
          },
          {
            "id": "a4",
            "e": "C",
            "h": 3,
            "lp": 0,
            "charge": 0,
            "x": 195.75129,
            "y": 130.0
          }
        ],
        "bonds": [
          {
            "id": "b0",
            "a": "a0",
            "b": "a1",
            "order": 1
          },
          {
            "id": "b1",
            "a": "a1",
            "b": "a2",
            "order": 1
          },
          {
            "id": "b2",
            "a": "a2",
            "b": "a3",
            "order": 1
          },
          {
            "id": "b3",
            "a": "a2",
            "b": "a4",
            "order": 1
          }
        ],
        "sites": {
          "a0": "Nucleophilic"
        }
      },
      "secondGraph": {
        "name": "Electron acceptor",
        "atoms": [
          {
            "id": "a0",
            "e": "O",
            "h": 0,
            "lp": 2,
            "charge": 0,
            "x": 115.78432,
            "y": 219.33678
          },
          {
            "id": "a1",
            "e": "C",
            "h": 1,
            "lp": 0,
            "charge": 0,
            "x": 166.74305,
            "y": 171.34503
          },
          {
            "id": "a2",
            "e": "C",
            "h": 1,
            "lp": 0,
            "charge": 0,
            "x": 233.78449,
            "y": 191.48072
          },
          {
            "id": "a3",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 301.91192,
            "y": 175.39801
          },
          {
            "id": "a4",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 281.77623,
            "y": 242.43945
          }
        ],
        "bonds": [
          {
            "id": "b0",
            "a": "a0",
            "b": "a1",
            "order": 2
          },
          {
            "id": "b1",
            "a": "a1",
            "b": "a2",
            "order": 1
          },
          {
            "id": "b2",
            "a": "a2",
            "b": "a3",
            "order": 1
          },
          {
            "id": "b3",
            "a": "a3",
            "b": "a4",
            "order": 1
          },
          {
            "id": "b4",
            "a": "a4",
            "b": "a2",
            "order": 1
          }
        ],
        "sites": {
          "a1": "Electrophilic"
        }
      },
      "sites": {
        "left:a0": "Nucleophilic",
        "right:a1": "Electrophilic"
      },
      "prompt": "Select an electron donor on the left and an acceptor on the right.",
      "hint": "The donor supplies an electron pair. The acceptor is an electron-poor atom.",
      "explanation": "The donor supplies its available lone pair; the marked carbon in the other molecule can accept an electron pair.",
      "kind": "pair"
    },
    {
      "id": "label-easy-18",
      "graph": {
        "name": "Alkyl Cl",
        "atoms": [
          {
            "id": "a0",
            "e": "C",
            "x": 100,
            "y": 220,
            "h": 3,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a1",
            "e": "C",
            "x": 160.6217782649107,
            "y": 185,
            "h": 2,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a2",
            "e": "C",
            "x": 221.2435565298214,
            "y": 220,
            "h": 2,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a3",
            "e": "Cl",
            "x": 281.8653347947321,
            "y": 185,
            "h": 0,
            "lp": 3,
            "charge": 0
          }
        ],
        "bonds": [
          {
            "id": "b0",
            "a": "a0",
            "b": "a1",
            "order": 1
          },
          {
            "id": "b1",
            "a": "a1",
            "b": "a2",
            "order": 1
          },
          {
            "id": "b2",
            "a": "a2",
            "b": "a3",
            "order": 1
          }
        ],
        "sites": {
          "a2": "Electrophilic"
        }
      },
      "sites": {
        "a2": "Electrophilic"
      },
      "prompt": "Label the main nucleophilic and electrophilic sites.",
      "hint": "Focus on the main heavy-atom sites and C=C \u03c0 bonds. Carbonyl and nitrile carbons, and carbons bonded to leaving groups, can accept electron pairs.",
      "explanation": "Nucleophilic sites donate electron pairs; electrophilic sites accept them. The labelled sites match these roles.",
      "kind": "label"
    },
    {
      "id": "pair-easy-17",
      "graph": {
        "name": "Electron donor",
        "atoms": [
          {
            "id": "a0",
            "e": "O",
            "h": 0,
            "lp": 3,
            "charge": -1,
            "x": 321.0363,
            "y": 200.0
          },
          {
            "id": "a1",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 260.41452,
            "y": 235.0
          },
          {
            "id": "a2",
            "e": "C",
            "h": 0,
            "lp": 0,
            "charge": 0,
            "x": 199.79274,
            "y": 200.0
          },
          {
            "id": "a3",
            "e": "C",
            "h": 3,
            "lp": 0,
            "charge": 0,
            "x": 164.79274,
            "y": 260.62178
          },
          {
            "id": "a4",
            "e": "C",
            "h": 3,
            "lp": 0,
            "charge": 0,
            "x": 234.79274,
            "y": 139.37822
          },
          {
            "id": "a5",
            "e": "C",
            "h": 3,
            "lp": 0,
            "charge": 0,
            "x": 139.17096,
            "y": 165.0
          }
        ],
        "bonds": [
          {
            "id": "b0",
            "a": "a0",
            "b": "a1",
            "order": 1
          },
          {
            "id": "b1",
            "a": "a1",
            "b": "a2",
            "order": 1
          },
          {
            "id": "b2",
            "a": "a2",
            "b": "a3",
            "order": 1
          },
          {
            "id": "b3",
            "a": "a2",
            "b": "a4",
            "order": 1
          },
          {
            "id": "b4",
            "a": "a2",
            "b": "a5",
            "order": 1
          }
        ],
        "sites": {
          "a0": "Nucleophilic"
        }
      },
      "secondGraph": {
        "name": "Electron acceptor",
        "atoms": [
          {
            "id": "a0",
            "e": "O",
            "h": 0,
            "lp": 2,
            "charge": 0,
            "x": 298.54059,
            "y": 139.37822
          },
          {
            "id": "a1",
            "e": "C",
            "h": 0,
            "lp": 0,
            "charge": 0,
            "x": 263.54059,
            "y": 200.0
          },
          {
            "id": "a2",
            "e": "Cl",
            "h": 0,
            "lp": 3,
            "charge": 0,
            "x": 298.54059,
            "y": 260.62178
          },
          {
            "id": "a3",
            "e": "C",
            "h": 1,
            "lp": 0,
            "charge": 0,
            "x": 193.54059,
            "y": 200.0
          },
          {
            "id": "a4",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 132.91881,
            "y": 235.0
          },
          {
            "id": "a5",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 132.91881,
            "y": 165.0
          }
        ],
        "bonds": [
          {
            "id": "b0",
            "a": "a0",
            "b": "a1",
            "order": 2
          },
          {
            "id": "b1",
            "a": "a1",
            "b": "a2",
            "order": 1
          },
          {
            "id": "b2",
            "a": "a1",
            "b": "a3",
            "order": 1
          },
          {
            "id": "b3",
            "a": "a3",
            "b": "a4",
            "order": 1
          },
          {
            "id": "b4",
            "a": "a4",
            "b": "a5",
            "order": 1
          },
          {
            "id": "b5",
            "a": "a5",
            "b": "a3",
            "order": 1
          }
        ],
        "sites": {
          "a1": "Electrophilic"
        }
      },
      "sites": {
        "left:a0": "Nucleophilic",
        "right:a1": "Electrophilic"
      },
      "prompt": "Select an electron donor on the left and an acceptor on the right.",
      "hint": "The donor supplies an electron pair. The acceptor is an electron-poor atom.",
      "explanation": "The donor supplies its available lone pair; the marked carbon in the other molecule can accept an electron pair.",
      "kind": "pair"
    },
    {
      "id": "label-easy-7",
      "graph": {
        "name": "Alkyl Br",
        "atoms": [
          {
            "id": "a0",
            "e": "C",
            "x": 100,
            "y": 220,
            "h": 3,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a1",
            "e": "C",
            "x": 160.6217782649107,
            "y": 185,
            "h": 2,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a2",
            "e": "Br",
            "x": 221.24355652982138,
            "y": 220,
            "h": 0,
            "lp": 3,
            "charge": 0
          }
        ],
        "bonds": [
          {
            "id": "b0",
            "a": "a0",
            "b": "a1",
            "order": 1
          },
          {
            "id": "b1",
            "a": "a1",
            "b": "a2",
            "order": 1
          }
        ],
        "sites": {
          "a1": "Electrophilic"
        }
      },
      "sites": {
        "a1": "Electrophilic"
      },
      "prompt": "Label the main nucleophilic and electrophilic sites.",
      "hint": "Focus on the main heavy-atom sites and C=C \u03c0 bonds. Carbonyl and nitrile carbons, and carbons bonded to leaving groups, can accept electron pairs.",
      "explanation": "Nucleophilic sites donate electron pairs; electrophilic sites accept them. The labelled sites match these roles.",
      "kind": "label"
    },
    {
      "id": "classify-easy-17",
      "graph": {
        "name": "Alkane",
        "atoms": [
          {
            "id": "a0",
            "e": "C",
            "x": 100,
            "y": 220,
            "h": 3,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a1",
            "e": "C",
            "x": 160.6217782649107,
            "y": 185,
            "h": 2,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a2",
            "e": "C",
            "x": 221.2435565298214,
            "y": 220,
            "h": 3,
            "lp": 0,
            "charge": 0
          }
        ],
        "bonds": [
          {
            "id": "b0",
            "a": "a0",
            "b": "a1",
            "order": 1
          },
          {
            "id": "b1",
            "a": "a1",
            "b": "a2",
            "order": 1
          }
        ],
        "sites": {}
      },
      "marked": "a1",
      "answer": "Neither",
      "prompt": "Classify the marked site.",
      "hint": "Ask whether this site can donate an electron pair, accept one, or neither.",
      "explanation": "This saturated carbon is neither a typical electron-pair donor nor acceptor in introductory polar mechanisms.",
      "kind": "classify"
    },
    {
      "id": "classify-easy-9",
      "graph": {
        "name": "Trialkylborane",
        "atoms": [
          {
            "id": "a0",
            "e": "B",
            "x": 220,
            "y": 200,
            "h": 0,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a1",
            "e": "C",
            "x": 220,
            "y": 130,
            "h": 3,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a2",
            "e": "C",
            "x": 280.6217782649107,
            "y": 235,
            "h": 3,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a3",
            "e": "C",
            "x": 159.37822173508928,
            "y": 235,
            "h": 3,
            "lp": 0,
            "charge": 0
          }
        ],
        "bonds": [
          {
            "id": "b0",
            "a": "a0",
            "b": "a1",
            "order": 1
          },
          {
            "id": "b1",
            "a": "a0",
            "b": "a2",
            "order": 1
          },
          {
            "id": "b2",
            "a": "a0",
            "b": "a3",
            "order": 1
          }
        ],
        "sites": {
          "a0": "Electrophilic"
        }
      },
      "marked": "a0",
      "answer": "Electrophilic",
      "prompt": "Classify the marked site.",
      "hint": "Ask whether this site can donate an electron pair, accept one, or neither.",
      "explanation": "Boron has only six valence-shell electrons and an empty orbital that can accept an electron pair.",
      "kind": "classify"
    },
    {
      "id": "pair-easy-16",
      "graph": {
        "name": "Electron donor",
        "atoms": [
          {
            "id": "a0",
            "e": "O",
            "h": 0,
            "lp": 3,
            "charge": -1,
            "x": 115.78432,
            "y": 219.33678
          },
          {
            "id": "a1",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 166.74305,
            "y": 171.34503
          },
          {
            "id": "a2",
            "e": "C",
            "h": 1,
            "lp": 0,
            "charge": 0,
            "x": 233.78449,
            "y": 191.48072
          },
          {
            "id": "a3",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 301.91192,
            "y": 175.39801
          },
          {
            "id": "a4",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 281.77623,
            "y": 242.43945
          }
        ],
        "bonds": [
          {
            "id": "b0",
            "a": "a0",
            "b": "a1",
            "order": 1
          },
          {
            "id": "b1",
            "a": "a1",
            "b": "a2",
            "order": 1
          },
          {
            "id": "b2",
            "a": "a2",
            "b": "a3",
            "order": 1
          },
          {
            "id": "b3",
            "a": "a3",
            "b": "a4",
            "order": 1
          },
          {
            "id": "b4",
            "a": "a4",
            "b": "a2",
            "order": 1
          }
        ],
        "sites": {
          "a0": "Nucleophilic"
        }
      },
      "secondGraph": {
        "name": "Electron acceptor",
        "atoms": [
          {
            "id": "a0",
            "e": "O",
            "h": 0,
            "lp": 2,
            "charge": 0,
            "x": 45.51646,
            "y": 201.862
          },
          {
            "id": "a1",
            "e": "C",
            "h": 1,
            "lp": 0,
            "charge": 0,
            "x": 113.28925,
            "y": 219.37913
          },
          {
            "id": "a2",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 162.34592,
            "y": 169.44474
          },
          {
            "id": "a3",
            "e": "C",
            "h": 1,
            "lp": 0,
            "charge": 0,
            "x": 230.1187,
            "y": 186.96187
          },
          {
            "id": "a4",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 284.1262,
            "y": 142.42884
          },
          {
            "id": "a5",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 343.16886,
            "y": 180.03156
          },
          {
            "id": "a6",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 325.65173,
            "y": 247.80435
          },
          {
            "id": "a7",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 255.78289,
            "y": 252.08751
          }
        ],
        "bonds": [
          {
            "id": "b0",
            "a": "a0",
            "b": "a1",
            "order": 2
          },
          {
            "id": "b1",
            "a": "a1",
            "b": "a2",
            "order": 1
          },
          {
            "id": "b2",
            "a": "a2",
            "b": "a3",
            "order": 1
          },
          {
            "id": "b3",
            "a": "a3",
            "b": "a4",
            "order": 1
          },
          {
            "id": "b4",
            "a": "a4",
            "b": "a5",
            "order": 1
          },
          {
            "id": "b5",
            "a": "a5",
            "b": "a6",
            "order": 1
          },
          {
            "id": "b6",
            "a": "a6",
            "b": "a7",
            "order": 1
          },
          {
            "id": "b7",
            "a": "a7",
            "b": "a3",
            "order": 1
          }
        ],
        "sites": {
          "a1": "Electrophilic"
        }
      },
      "sites": {
        "left:a0": "Nucleophilic",
        "right:a1": "Electrophilic"
      },
      "prompt": "Select an electron donor on the left and an acceptor on the right.",
      "hint": "The donor supplies an electron pair. The acceptor is an electron-poor atom.",
      "explanation": "The donor supplies its available lone pair; the marked carbon in the other molecule can accept an electron pair.",
      "kind": "pair"
    },
    {
      "id": "pair-easy-2",
      "graph": {
        "name": "Electron donor",
        "atoms": [
          {
            "id": "a0",
            "e": "O",
            "h": 0,
            "lp": 3,
            "charge": -1,
            "x": 88.59979,
            "y": 221.17093
          },
          {
            "id": "a1",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 137.07387,
            "y": 170.67079
          },
          {
            "id": "a2",
            "e": "C",
            "h": 1,
            "lp": 0,
            "charge": 0,
            "x": 205.04531,
            "y": 187.40051
          },
          {
            "id": "a3",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 258.53254,
            "y": 142.24394
          },
          {
            "id": "a4",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 318.00746,
            "y": 179.15918
          },
          {
            "id": "a5",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 301.27774,
            "y": 247.13061
          },
          {
            "id": "a6",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 231.46329,
            "y": 252.22404
          }
        ],
        "bonds": [
          {
            "id": "b0",
            "a": "a0",
            "b": "a1",
            "order": 1
          },
          {
            "id": "b1",
            "a": "a1",
            "b": "a2",
            "order": 1
          },
          {
            "id": "b2",
            "a": "a2",
            "b": "a3",
            "order": 1
          },
          {
            "id": "b3",
            "a": "a3",
            "b": "a4",
            "order": 1
          },
          {
            "id": "b4",
            "a": "a4",
            "b": "a5",
            "order": 1
          },
          {
            "id": "b5",
            "a": "a5",
            "b": "a6",
            "order": 1
          },
          {
            "id": "b6",
            "a": "a6",
            "b": "a2",
            "order": 1
          }
        ],
        "sites": {
          "a0": "Nucleophilic"
        }
      },
      "secondGraph": {
        "name": "Electron acceptor",
        "atoms": [
          {
            "id": "a0",
            "e": "C",
            "h": 3,
            "lp": 0,
            "charge": 0,
            "x": 327.21597,
            "y": 139.37822
          },
          {
            "id": "a1",
            "e": "C",
            "h": 0,
            "lp": 0,
            "charge": 0,
            "x": 292.21597,
            "y": 200.0
          },
          {
            "id": "a2",
            "e": "O",
            "h": 0,
            "lp": 2,
            "charge": 0,
            "x": 327.21597,
            "y": 260.62178
          },
          {
            "id": "a3",
            "e": "C",
            "h": 1,
            "lp": 0,
            "charge": 0,
            "x": 222.21597,
            "y": 200.0
          },
          {
            "id": "a4",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 181.07101,
            "y": 256.63119
          },
          {
            "id": "a5",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 114.49705,
            "y": 235.0
          },
          {
            "id": "a6",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 114.49705,
            "y": 165.0
          },
          {
            "id": "a7",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 181.07101,
            "y": 143.36881
          }
        ],
        "bonds": [
          {
            "id": "b0",
            "a": "a0",
            "b": "a1",
            "order": 1
          },
          {
            "id": "b1",
            "a": "a1",
            "b": "a2",
            "order": 2
          },
          {
            "id": "b2",
            "a": "a1",
            "b": "a3",
            "order": 1
          },
          {
            "id": "b3",
            "a": "a3",
            "b": "a4",
            "order": 1
          },
          {
            "id": "b4",
            "a": "a4",
            "b": "a5",
            "order": 1
          },
          {
            "id": "b5",
            "a": "a5",
            "b": "a6",
            "order": 1
          },
          {
            "id": "b6",
            "a": "a6",
            "b": "a7",
            "order": 1
          },
          {
            "id": "b7",
            "a": "a7",
            "b": "a3",
            "order": 1
          }
        ],
        "sites": {
          "a1": "Electrophilic"
        }
      },
      "sites": {
        "left:a0": "Nucleophilic",
        "right:a1": "Electrophilic"
      },
      "prompt": "Select an electron donor on the left and an acceptor on the right.",
      "hint": "The donor supplies an electron pair. The acceptor is an electron-poor atom.",
      "explanation": "The donor supplies its available lone pair; the marked carbon in the other molecule can accept an electron pair.",
      "kind": "pair"
    },
    {
      "id": "label-easy-11",
      "graph": {
        "name": "Alkoxide",
        "atoms": [
          {
            "id": "a0",
            "e": "C",
            "x": 100,
            "y": 220,
            "h": 3,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a1",
            "e": "C",
            "x": 160.6217782649107,
            "y": 185,
            "h": 2,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a2",
            "e": "O",
            "x": 221.24355652982138,
            "y": 220,
            "h": 0,
            "lp": 3,
            "charge": -1
          }
        ],
        "bonds": [
          {
            "id": "b0",
            "a": "a0",
            "b": "a1",
            "order": 1
          },
          {
            "id": "b1",
            "a": "a1",
            "b": "a2",
            "order": 1
          }
        ],
        "sites": {
          "a2": "Nucleophilic"
        }
      },
      "sites": {
        "a2": "Nucleophilic"
      },
      "prompt": "Label the main nucleophilic and electrophilic sites.",
      "hint": "Focus on the main heavy-atom sites and C=C \u03c0 bonds. Carbonyl and nitrile carbons, and carbons bonded to leaving groups, can accept electron pairs.",
      "explanation": "Nucleophilic sites donate electron pairs; electrophilic sites accept them. The labelled sites match these roles.",
      "kind": "label"
    },
    {
      "id": "label-easy-14",
      "graph": {
        "name": "Alkane",
        "atoms": [
          {
            "id": "a0",
            "e": "C",
            "x": 100,
            "y": 220,
            "h": 3,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a1",
            "e": "C",
            "x": 160.6217782649107,
            "y": 185,
            "h": 2,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a2",
            "e": "C",
            "x": 221.2435565298214,
            "y": 220,
            "h": 2,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a3",
            "e": "C",
            "x": 281.8653347947321,
            "y": 185,
            "h": 2,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a4",
            "e": "C",
            "x": 342.4871130596428,
            "y": 220,
            "h": 3,
            "lp": 0,
            "charge": 0
          }
        ],
        "bonds": [
          {
            "id": "b0",
            "a": "a0",
            "b": "a1",
            "order": 1
          },
          {
            "id": "b1",
            "a": "a1",
            "b": "a2",
            "order": 1
          },
          {
            "id": "b2",
            "a": "a2",
            "b": "a3",
            "order": 1
          },
          {
            "id": "b3",
            "a": "a3",
            "b": "a4",
            "order": 1
          }
        ],
        "sites": {}
      },
      "sites": {},
      "prompt": "Label the main nucleophilic and electrophilic sites.",
      "hint": "Focus on the main heavy-atom sites and C=C \u03c0 bonds. Carbonyl and nitrile carbons, and carbons bonded to leaving groups, can accept electron pairs.",
      "explanation": "No principal nucleophilic or electrophilic site is shown in this introductory example.",
      "kind": "label"
    },
    {
      "id": "label-easy-10",
      "graph": {
        "name": "Alkene",
        "atoms": [
          {
            "id": "a0",
            "e": "C",
            "x": 100,
            "y": 220,
            "h": 2,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a1",
            "e": "C",
            "x": 160.6217782649107,
            "y": 185,
            "h": 1,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a2",
            "e": "C",
            "x": 221.2435565298214,
            "y": 220,
            "h": 3,
            "lp": 0,
            "charge": 0
          }
        ],
        "bonds": [
          {
            "id": "b0",
            "a": "a0",
            "b": "a1",
            "order": 2
          },
          {
            "id": "b1",
            "a": "a1",
            "b": "a2",
            "order": 1
          }
        ],
        "sites": {
          "b0": "Nucleophilic"
        }
      },
      "sites": {
        "b0": "Nucleophilic"
      },
      "prompt": "Label the main nucleophilic and electrophilic sites.",
      "hint": "Focus on the main heavy-atom sites and C=C \u03c0 bonds. Carbonyl and nitrile carbons, and carbons bonded to leaving groups, can accept electron pairs.",
      "explanation": "Nucleophilic sites donate electron pairs; electrophilic sites accept them. The labelled sites match these roles.",
      "kind": "label"
    },
    {
      "id": "pair-easy-20",
      "graph": {
        "name": "Electron donor",
        "atoms": [
          {
            "id": "a0",
            "e": "O",
            "h": 0,
            "lp": 3,
            "charge": -1,
            "x": 76.02865,
            "y": 221.91032
          },
          {
            "id": "a1",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 123.50674,
            "y": 170.47268
          },
          {
            "id": "a2",
            "e": "C",
            "h": 1,
            "lp": 0,
            "charge": 0,
            "x": 191.79209,
            "y": 185.87109
          },
          {
            "id": "a3",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 239.27018,
            "y": 134.43345
          },
          {
            "id": "a4",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 307.55553,
            "y": 149.83186
          },
          {
            "id": "a5",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 328.36278,
            "y": 216.66791
          },
          {
            "id": "a6",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 280.88469,
            "y": 268.10555
          },
          {
            "id": "a7",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 212.59934,
            "y": 252.70714
          }
        ],
        "bonds": [
          {
            "id": "b0",
            "a": "a0",
            "b": "a1",
            "order": 1
          },
          {
            "id": "b1",
            "a": "a1",
            "b": "a2",
            "order": 1
          },
          {
            "id": "b2",
            "a": "a2",
            "b": "a3",
            "order": 1
          },
          {
            "id": "b3",
            "a": "a3",
            "b": "a4",
            "order": 1
          },
          {
            "id": "b4",
            "a": "a4",
            "b": "a5",
            "order": 1
          },
          {
            "id": "b5",
            "a": "a5",
            "b": "a6",
            "order": 1
          },
          {
            "id": "b6",
            "a": "a6",
            "b": "a7",
            "order": 1
          },
          {
            "id": "b7",
            "a": "a7",
            "b": "a2",
            "order": 1
          }
        ],
        "sites": {
          "a0": "Nucleophilic"
        }
      },
      "secondGraph": {
        "name": "Electron acceptor",
        "atoms": [
          {
            "id": "a0",
            "e": "O",
            "h": 0,
            "lp": 2,
            "charge": 0,
            "x": 341.24356,
            "y": 240.0
          },
          {
            "id": "a1",
            "e": "C",
            "h": 0,
            "lp": 0,
            "charge": 0,
            "x": 280.62178,
            "y": 205.0
          },
          {
            "id": "a2",
            "e": "Cl",
            "h": 0,
            "lp": 3,
            "charge": 0,
            "x": 280.62178,
            "y": 135.0
          },
          {
            "id": "a3",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 220.0,
            "y": 240.0
          },
          {
            "id": "a4",
            "e": "C",
            "h": 1,
            "lp": 0,
            "charge": 0,
            "x": 159.37822,
            "y": 205.0
          },
          {
            "id": "a5",
            "e": "C",
            "h": 3,
            "lp": 0,
            "charge": 0,
            "x": 98.75644,
            "y": 240.0
          },
          {
            "id": "a6",
            "e": "C",
            "h": 3,
            "lp": 0,
            "charge": 0,
            "x": 159.37822,
            "y": 135.0
          }
        ],
        "bonds": [
          {
            "id": "b0",
            "a": "a0",
            "b": "a1",
            "order": 2
          },
          {
            "id": "b1",
            "a": "a1",
            "b": "a2",
            "order": 1
          },
          {
            "id": "b2",
            "a": "a1",
            "b": "a3",
            "order": 1
          },
          {
            "id": "b3",
            "a": "a3",
            "b": "a4",
            "order": 1
          },
          {
            "id": "b4",
            "a": "a4",
            "b": "a5",
            "order": 1
          },
          {
            "id": "b5",
            "a": "a4",
            "b": "a6",
            "order": 1
          }
        ],
        "sites": {
          "a1": "Electrophilic"
        }
      },
      "sites": {
        "left:a0": "Nucleophilic",
        "right:a1": "Electrophilic"
      },
      "prompt": "Select an electron donor on the left and an acceptor on the right.",
      "hint": "The donor supplies an electron pair. The acceptor is an electron-poor atom.",
      "explanation": "The donor supplies its available lone pair; the marked carbon in the other molecule can accept an electron pair.",
      "kind": "pair"
    },
    {
      "id": "pair-easy-7",
      "graph": {
        "name": "Primary amine",
        "atoms": [
          {
            "id": "a0",
            "e": "C",
            "x": 100,
            "y": 220,
            "h": 3,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a1",
            "e": "C",
            "x": 160.6217782649107,
            "y": 185,
            "h": 2,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a2",
            "e": "C",
            "x": 221.2435565298214,
            "y": 220,
            "h": 2,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a3",
            "e": "N",
            "x": 281.8653347947321,
            "y": 185,
            "h": 2,
            "lp": 1,
            "charge": 0
          }
        ],
        "bonds": [
          {
            "id": "b0",
            "a": "a0",
            "b": "a1",
            "order": 1
          },
          {
            "id": "b1",
            "a": "a1",
            "b": "a2",
            "order": 1
          },
          {
            "id": "b2",
            "a": "a2",
            "b": "a3",
            "order": 1
          }
        ],
        "sites": {
          "a3": "Nucleophilic"
        }
      },
      "secondGraph": {
        "name": "Ketone",
        "atoms": [
          {
            "id": "a0",
            "e": "C",
            "x": 100,
            "y": 220,
            "h": 3,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a1",
            "e": "C",
            "x": 160.6217782649107,
            "y": 185,
            "h": 0,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a2",
            "e": "C",
            "x": 221.2435565298214,
            "y": 220,
            "h": 3,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a3",
            "e": "O",
            "x": 160.62177826491066,
            "y": 115,
            "h": 0,
            "lp": 2,
            "charge": 0
          }
        ],
        "bonds": [
          {
            "id": "b0",
            "a": "a0",
            "b": "a1",
            "order": 1
          },
          {
            "id": "b1",
            "a": "a1",
            "b": "a2",
            "order": 1
          },
          {
            "id": "b2",
            "a": "a1",
            "b": "a3",
            "order": 2
          }
        ],
        "sites": {
          "a1": "Electrophilic",
          "a3": "Nucleophilic"
        }
      },
      "sites": {
        "left:a3": "Nucleophilic",
        "right:a1": "Electrophilic"
      },
      "prompt": "Select an electron donor on the left and an acceptor on the right.",
      "hint": "The donor supplies an electron pair. The acceptor is an electron-poor atom.",
      "explanation": "The selected nucleophilic site donates an electron pair to the selected electrophilic site.",
      "kind": "pair"
    },
    {
      "id": "pair-easy-9",
      "graph": {
        "name": "Electron donor",
        "atoms": [
          {
            "id": "a0",
            "e": "O",
            "h": 0,
            "lp": 3,
            "charge": -1,
            "x": 354.15546,
            "y": 210.25141
          },
          {
            "id": "a1",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 289.18411,
            "y": 184.19907
          },
          {
            "id": "a2",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 234.13645,
            "y": 227.43973
          },
          {
            "id": "a3",
            "e": "C",
            "h": 1,
            "lp": 0,
            "charge": 0,
            "x": 169.16511,
            "y": 201.38738
          },
          {
            "id": "a4",
            "e": "C",
            "h": 3,
            "lp": 0,
            "charge": 0,
            "x": 114.11744,
            "y": 244.62804
          },
          {
            "id": "a5",
            "e": "C",
            "h": 3,
            "lp": 0,
            "charge": 0,
            "x": 159.24143,
            "y": 132.09437
          }
        ],
        "bonds": [
          {
            "id": "b0",
            "a": "a0",
            "b": "a1",
            "order": 1
          },
          {
            "id": "b1",
            "a": "a1",
            "b": "a2",
            "order": 1
          },
          {
            "id": "b2",
            "a": "a2",
            "b": "a3",
            "order": 1
          },
          {
            "id": "b3",
            "a": "a3",
            "b": "a4",
            "order": 1
          },
          {
            "id": "b4",
            "a": "a3",
            "b": "a5",
            "order": 1
          }
        ],
        "sites": {
          "a0": "Nucleophilic"
        }
      },
      "secondGraph": {
        "name": "Electron acceptor",
        "atoms": [
          {
            "id": "a0",
            "e": "O",
            "h": 0,
            "lp": 2,
            "charge": 0,
            "x": 321.0363,
            "y": 200.0
          },
          {
            "id": "a1",
            "e": "C",
            "h": 1,
            "lp": 0,
            "charge": 0,
            "x": 260.41452,
            "y": 235.0
          },
          {
            "id": "a2",
            "e": "C",
            "h": 0,
            "lp": 0,
            "charge": 0,
            "x": 199.79274,
            "y": 200.0
          },
          {
            "id": "a3",
            "e": "C",
            "h": 3,
            "lp": 0,
            "charge": 0,
            "x": 164.79274,
            "y": 260.62178
          },
          {
            "id": "a4",
            "e": "C",
            "h": 3,
            "lp": 0,
            "charge": 0,
            "x": 234.79274,
            "y": 139.37822
          },
          {
            "id": "a5",
            "e": "C",
            "h": 3,
            "lp": 0,
            "charge": 0,
            "x": 139.17096,
            "y": 165.0
          }
        ],
        "bonds": [
          {
            "id": "b0",
            "a": "a0",
            "b": "a1",
            "order": 2
          },
          {
            "id": "b1",
            "a": "a1",
            "b": "a2",
            "order": 1
          },
          {
            "id": "b2",
            "a": "a2",
            "b": "a3",
            "order": 1
          },
          {
            "id": "b3",
            "a": "a2",
            "b": "a4",
            "order": 1
          },
          {
            "id": "b4",
            "a": "a2",
            "b": "a5",
            "order": 1
          }
        ],
        "sites": {
          "a1": "Electrophilic"
        }
      },
      "sites": {
        "left:a0": "Nucleophilic",
        "right:a1": "Electrophilic"
      },
      "prompt": "Select an electron donor on the left and an acceptor on the right.",
      "hint": "The donor supplies an electron pair. The acceptor is an electron-poor atom.",
      "explanation": "The donor supplies its available lone pair; the marked carbon in the other molecule can accept an electron pair.",
      "kind": "pair"
    },
    {
      "id": "classify-easy-11",
      "graph": {
        "name": "Alkoxide",
        "atoms": [
          {
            "id": "a0",
            "e": "C",
            "x": 100,
            "y": 220,
            "h": 3,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a1",
            "e": "C",
            "x": 160.6217782649107,
            "y": 185,
            "h": 2,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a2",
            "e": "O",
            "x": 221.24355652982138,
            "y": 220,
            "h": 0,
            "lp": 3,
            "charge": -1
          }
        ],
        "bonds": [
          {
            "id": "b0",
            "a": "a0",
            "b": "a1",
            "order": 1
          },
          {
            "id": "b1",
            "a": "a1",
            "b": "a2",
            "order": 1
          }
        ],
        "sites": {
          "a2": "Nucleophilic"
        }
      },
      "marked": "a2",
      "answer": "Nucleophilic",
      "prompt": "Classify the marked site.",
      "hint": "Ask whether this site can donate an electron pair, accept one, or neither.",
      "explanation": "Oxygen can donate a lone pair to an electrophile. Its negative charge makes it electron-rich.",
      "kind": "classify"
    },
    {
      "id": "pair-easy-19",
      "graph": {
        "name": "Electron donor",
        "atoms": [
          {
            "id": "a0",
            "e": "O",
            "h": 0,
            "lp": 3,
            "charge": -1,
            "x": 393.74106,
            "y": 185.53084
          },
          {
            "id": "a1",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 335.24975,
            "y": 223.98557
          },
          {
            "id": "a2",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 272.70132,
            "y": 192.55798
          },
          {
            "id": "a3",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 214.21001,
            "y": 231.01271
          },
          {
            "id": "a4",
            "e": "C",
            "h": 0,
            "lp": 0,
            "charge": 0,
            "x": 151.66157,
            "y": 199.58512
          },
          {
            "id": "a5",
            "e": "C",
            "h": 3,
            "lp": 0,
            "charge": 0,
            "x": 120.23398,
            "y": 262.13355
          },
          {
            "id": "a6",
            "e": "C",
            "h": 3,
            "lp": 0,
            "charge": 0,
            "x": 183.08917,
            "y": 137.03669
          },
          {
            "id": "a7",
            "e": "C",
            "h": 3,
            "lp": 0,
            "charge": 0,
            "x": 89.11314,
            "y": 168.15753
          }
        ],
        "bonds": [
          {
            "id": "b0",
            "a": "a0",
            "b": "a1",
            "order": 1
          },
          {
            "id": "b1",
            "a": "a1",
            "b": "a2",
            "order": 1
          },
          {
            "id": "b2",
            "a": "a2",
            "b": "a3",
            "order": 1
          },
          {
            "id": "b3",
            "a": "a3",
            "b": "a4",
            "order": 1
          },
          {
            "id": "b4",
            "a": "a4",
            "b": "a5",
            "order": 1
          },
          {
            "id": "b5",
            "a": "a4",
            "b": "a6",
            "order": 1
          },
          {
            "id": "b6",
            "a": "a4",
            "b": "a7",
            "order": 1
          }
        ],
        "sites": {
          "a0": "Nucleophilic"
        }
      },
      "secondGraph": {
        "name": "Electron acceptor",
        "atoms": [
          {
            "id": "a0",
            "e": "O",
            "h": 0,
            "lp": 2,
            "charge": 0,
            "x": 76.02865,
            "y": 221.91032
          },
          {
            "id": "a1",
            "e": "C",
            "h": 1,
            "lp": 0,
            "charge": 0,
            "x": 123.50674,
            "y": 170.47268
          },
          {
            "id": "a2",
            "e": "C",
            "h": 1,
            "lp": 0,
            "charge": 0,
            "x": 191.79209,
            "y": 185.87109
          },
          {
            "id": "a3",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 239.27018,
            "y": 134.43345
          },
          {
            "id": "a4",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 307.55553,
            "y": 149.83186
          },
          {
            "id": "a5",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 328.36278,
            "y": 216.66791
          },
          {
            "id": "a6",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 280.88469,
            "y": 268.10555
          },
          {
            "id": "a7",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 212.59934,
            "y": 252.70714
          }
        ],
        "bonds": [
          {
            "id": "b0",
            "a": "a0",
            "b": "a1",
            "order": 2
          },
          {
            "id": "b1",
            "a": "a1",
            "b": "a2",
            "order": 1
          },
          {
            "id": "b2",
            "a": "a2",
            "b": "a3",
            "order": 1
          },
          {
            "id": "b3",
            "a": "a3",
            "b": "a4",
            "order": 1
          },
          {
            "id": "b4",
            "a": "a4",
            "b": "a5",
            "order": 1
          },
          {
            "id": "b5",
            "a": "a5",
            "b": "a6",
            "order": 1
          },
          {
            "id": "b6",
            "a": "a6",
            "b": "a7",
            "order": 1
          },
          {
            "id": "b7",
            "a": "a7",
            "b": "a2",
            "order": 1
          }
        ],
        "sites": {
          "a1": "Electrophilic"
        }
      },
      "sites": {
        "left:a0": "Nucleophilic",
        "right:a1": "Electrophilic"
      },
      "prompt": "Select an electron donor on the left and an acceptor on the right.",
      "hint": "The donor supplies an electron pair. The acceptor is an electron-poor atom.",
      "explanation": "The donor supplies its available lone pair; the marked carbon in the other molecule can accept an electron pair.",
      "kind": "pair"
    },
    {
      "id": "pair-easy-3",
      "graph": {
        "name": "Electron donor",
        "atoms": [
          {
            "id": "a0",
            "e": "O",
            "h": 0,
            "lp": 3,
            "charge": -1,
            "x": 58.28767,
            "y": 230.82785
          },
          {
            "id": "a1",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 101.68523,
            "y": 175.9038
          },
          {
            "id": "a2",
            "e": "C",
            "h": 1,
            "lp": 0,
            "charge": 0,
            "x": 170.94963,
            "y": 186.02516
          },
          {
            "id": "a3",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 214.34719,
            "y": 131.1011
          },
          {
            "id": "a4",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 283.6116,
            "y": 141.22246
          },
          {
            "id": "a5",
            "e": "C",
            "h": 1,
            "lp": 0,
            "charge": 0,
            "x": 309.47845,
            "y": 206.26788
          },
          {
            "id": "a6",
            "e": "C",
            "h": 3,
            "lp": 0,
            "charge": 0,
            "x": 378.74286,
            "y": 216.38924
          },
          {
            "id": "a7",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 266.08089,
            "y": 261.19193
          },
          {
            "id": "a8",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 196.81648,
            "y": 251.07057
          }
        ],
        "bonds": [
          {
            "id": "b0",
            "a": "a0",
            "b": "a1",
            "order": 1
          },
          {
            "id": "b1",
            "a": "a1",
            "b": "a2",
            "order": 1
          },
          {
            "id": "b2",
            "a": "a2",
            "b": "a3",
            "order": 1
          },
          {
            "id": "b3",
            "a": "a3",
            "b": "a4",
            "order": 1
          },
          {
            "id": "b4",
            "a": "a4",
            "b": "a5",
            "order": 1
          },
          {
            "id": "b5",
            "a": "a5",
            "b": "a6",
            "order": 1
          },
          {
            "id": "b6",
            "a": "a5",
            "b": "a7",
            "order": 1
          },
          {
            "id": "b7",
            "a": "a7",
            "b": "a8",
            "order": 1
          },
          {
            "id": "b8",
            "a": "a8",
            "b": "a2",
            "order": 1
          }
        ],
        "sites": {
          "a0": "Nucleophilic"
        }
      },
      "secondGraph": {
        "name": "Electron acceptor",
        "atoms": [
          {
            "id": "a0",
            "e": "C",
            "h": 3,
            "lp": 0,
            "charge": 0,
            "x": 302.81089,
            "y": 200.0
          },
          {
            "id": "a1",
            "e": "C",
            "h": 1,
            "lp": 0,
            "charge": 0,
            "x": 232.81089,
            "y": 200.0
          },
          {
            "id": "a2",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 172.18911,
            "y": 235.0
          },
          {
            "id": "a3",
            "e": "O",
            "h": 0,
            "lp": 2,
            "charge": 0,
            "x": 172.18911,
            "y": 165.0
          }
        ],
        "bonds": [
          {
            "id": "b0",
            "a": "a0",
            "b": "a1",
            "order": 1
          },
          {
            "id": "b1",
            "a": "a1",
            "b": "a2",
            "order": 1
          },
          {
            "id": "b2",
            "a": "a2",
            "b": "a3",
            "order": 1
          },
          {
            "id": "b3",
            "a": "a3",
            "b": "a1",
            "order": 1
          }
        ],
        "sites": {
          "a1": "Electrophilic"
        }
      },
      "sites": {
        "left:a0": "Nucleophilic",
        "right:a1": "Electrophilic"
      },
      "prompt": "Select an electron donor on the left and an acceptor on the right.",
      "hint": "The donor supplies an electron pair. The acceptor is an electron-poor atom.",
      "explanation": "The donor supplies its available lone pair; the marked carbon in the other molecule can accept an electron pair.",
      "kind": "pair"
    },
    {
      "id": "label-easy-1",
      "graph": {
        "name": "Ion",
        "atoms": [
          {
            "id": "a0",
            "e": "O",
            "x": 180,
            "y": 200,
            "h": 1,
            "lp": 3,
            "charge": -1
          }
        ],
        "bonds": [],
        "sites": {
          "a0": "Nucleophilic"
        }
      },
      "sites": {
        "a0": "Nucleophilic"
      },
      "prompt": "Label the main nucleophilic and electrophilic sites.",
      "hint": "Focus on the main heavy-atom sites and C=C \u03c0 bonds. Carbonyl and nitrile carbons, and carbons bonded to leaving groups, can accept electron pairs.",
      "explanation": "Nucleophilic sites donate electron pairs; electrophilic sites accept them. The labelled sites match these roles.",
      "kind": "label"
    },
    {
      "id": "label-easy-20",
      "graph": {
        "name": "Ketone",
        "atoms": [
          {
            "id": "a0",
            "e": "C",
            "x": 100,
            "y": 220,
            "h": 3,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a1",
            "e": "C",
            "x": 160.6217782649107,
            "y": 185,
            "h": 0,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a2",
            "e": "C",
            "x": 221.2435565298214,
            "y": 220,
            "h": 2,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a3",
            "e": "C",
            "x": 281.8653347947321,
            "y": 185,
            "h": 3,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a4",
            "e": "O",
            "x": 160.62177826491066,
            "y": 115,
            "h": 0,
            "lp": 2,
            "charge": 0
          }
        ],
        "bonds": [
          {
            "id": "b0",
            "a": "a0",
            "b": "a1",
            "order": 1
          },
          {
            "id": "b1",
            "a": "a1",
            "b": "a2",
            "order": 1
          },
          {
            "id": "b2",
            "a": "a2",
            "b": "a3",
            "order": 1
          },
          {
            "id": "b3",
            "a": "a1",
            "b": "a4",
            "order": 2
          }
        ],
        "sites": {
          "a1": "Electrophilic",
          "a4": "Nucleophilic"
        }
      },
      "sites": {
        "a1": "Electrophilic",
        "a4": "Nucleophilic"
      },
      "prompt": "Label the main nucleophilic and electrophilic sites.",
      "hint": "Focus on the main heavy-atom sites and C=C \u03c0 bonds. Carbonyl and nitrile carbons, and carbons bonded to leaving groups, can accept electron pairs.",
      "explanation": "Nucleophilic sites donate electron pairs; electrophilic sites accept them. The labelled sites match these roles.",
      "kind": "label"
    },
    {
      "id": "label-easy-16",
      "graph": {
        "name": "Primary amine",
        "atoms": [
          {
            "id": "a0",
            "e": "C",
            "x": 100,
            "y": 220,
            "h": 3,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a1",
            "e": "C",
            "x": 160.6217782649107,
            "y": 185,
            "h": 2,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a2",
            "e": "N",
            "x": 221.24355652982138,
            "y": 220,
            "h": 2,
            "lp": 1,
            "charge": 0
          }
        ],
        "bonds": [
          {
            "id": "b0",
            "a": "a0",
            "b": "a1",
            "order": 1
          },
          {
            "id": "b1",
            "a": "a1",
            "b": "a2",
            "order": 1
          }
        ],
        "sites": {
          "a2": "Nucleophilic"
        }
      },
      "sites": {
        "a2": "Nucleophilic"
      },
      "prompt": "Label the main nucleophilic and electrophilic sites.",
      "hint": "Focus on the main heavy-atom sites and C=C \u03c0 bonds. Carbonyl and nitrile carbons, and carbons bonded to leaving groups, can accept electron pairs.",
      "explanation": "Nucleophilic sites donate electron pairs; electrophilic sites accept them. The labelled sites match these roles.",
      "kind": "label"
    },
    {
      "id": "classify-easy-13",
      "graph": {
        "name": "Ion",
        "atoms": [
          {
            "id": "a0",
            "e": "C",
            "x": 180,
            "y": 200,
            "h": 3,
            "lp": 0,
            "charge": 1
          }
        ],
        "bonds": [],
        "sites": {
          "a0": "Electrophilic"
        }
      },
      "marked": "a0",
      "answer": "Electrophilic",
      "prompt": "Classify the marked site.",
      "hint": "Ask whether this site can donate an electron pair, accept one, or neither.",
      "explanation": "The carbocation has an incomplete octet and can accept an electron pair.",
      "kind": "classify"
    },
    {
      "id": "label-easy-2",
      "graph": {
        "name": "Ketone",
        "atoms": [
          {
            "id": "a0",
            "e": "C",
            "x": 100,
            "y": 220,
            "h": 3,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a1",
            "e": "C",
            "x": 160.6217782649107,
            "y": 185,
            "h": 0,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a2",
            "e": "C",
            "x": 221.2435565298214,
            "y": 220,
            "h": 3,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a3",
            "e": "O",
            "x": 160.62177826491066,
            "y": 115,
            "h": 0,
            "lp": 2,
            "charge": 0
          }
        ],
        "bonds": [
          {
            "id": "b0",
            "a": "a0",
            "b": "a1",
            "order": 1
          },
          {
            "id": "b1",
            "a": "a1",
            "b": "a2",
            "order": 1
          },
          {
            "id": "b2",
            "a": "a1",
            "b": "a3",
            "order": 2
          }
        ],
        "sites": {
          "a1": "Electrophilic",
          "a3": "Nucleophilic"
        }
      },
      "sites": {
        "a1": "Electrophilic",
        "a3": "Nucleophilic"
      },
      "prompt": "Label the main nucleophilic and electrophilic sites.",
      "hint": "Focus on the main heavy-atom sites and C=C \u03c0 bonds. Carbonyl and nitrile carbons, and carbons bonded to leaving groups, can accept electron pairs.",
      "explanation": "Nucleophilic sites donate electron pairs; electrophilic sites accept them. The labelled sites match these roles.",
      "kind": "label"
    },
    {
      "id": "classify-easy-16",
      "graph": {
        "name": "Primary amine",
        "atoms": [
          {
            "id": "a0",
            "e": "C",
            "x": 100,
            "y": 220,
            "h": 3,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a1",
            "e": "C",
            "x": 160.6217782649107,
            "y": 185,
            "h": 2,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a2",
            "e": "N",
            "x": 221.24355652982138,
            "y": 220,
            "h": 2,
            "lp": 1,
            "charge": 0
          }
        ],
        "bonds": [
          {
            "id": "b0",
            "a": "a0",
            "b": "a1",
            "order": 1
          },
          {
            "id": "b1",
            "a": "a1",
            "b": "a2",
            "order": 1
          }
        ],
        "sites": {
          "a2": "Nucleophilic"
        }
      },
      "marked": "a2",
      "answer": "Nucleophilic",
      "prompt": "Classify the marked site.",
      "hint": "Ask whether this site can donate an electron pair, accept one, or neither.",
      "explanation": "Nitrogen can donate a lone pair to an electrophile.",
      "kind": "classify"
    },
    {
      "id": "pair-easy-10",
      "graph": {
        "name": "Primary amine",
        "atoms": [
          {
            "id": "a0",
            "e": "C",
            "x": 100,
            "y": 220,
            "h": 3,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a1",
            "e": "C",
            "x": 160.6217782649107,
            "y": 185,
            "h": 2,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a2",
            "e": "N",
            "x": 221.24355652982138,
            "y": 220,
            "h": 2,
            "lp": 1,
            "charge": 0
          }
        ],
        "bonds": [
          {
            "id": "b0",
            "a": "a0",
            "b": "a1",
            "order": 1
          },
          {
            "id": "b1",
            "a": "a1",
            "b": "a2",
            "order": 1
          }
        ],
        "sites": {
          "a2": "Nucleophilic"
        }
      },
      "secondGraph": {
        "name": "Ketone",
        "atoms": [
          {
            "id": "a0",
            "e": "C",
            "x": 100,
            "y": 220,
            "h": 3,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a1",
            "e": "C",
            "x": 160.6217782649107,
            "y": 185,
            "h": 0,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a2",
            "e": "C",
            "x": 221.2435565298214,
            "y": 220,
            "h": 3,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a3",
            "e": "O",
            "x": 160.62177826491066,
            "y": 115,
            "h": 0,
            "lp": 2,
            "charge": 0
          }
        ],
        "bonds": [
          {
            "id": "b0",
            "a": "a0",
            "b": "a1",
            "order": 1
          },
          {
            "id": "b1",
            "a": "a1",
            "b": "a2",
            "order": 1
          },
          {
            "id": "b2",
            "a": "a1",
            "b": "a3",
            "order": 2
          }
        ],
        "sites": {
          "a1": "Electrophilic",
          "a3": "Nucleophilic"
        }
      },
      "sites": {
        "left:a2": "Nucleophilic",
        "right:a1": "Electrophilic"
      },
      "prompt": "Select an electron donor on the left and an acceptor on the right.",
      "hint": "The donor supplies an electron pair. The acceptor is an electron-poor atom.",
      "explanation": "The selected nucleophilic site donates an electron pair to the selected electrophilic site.",
      "kind": "pair"
    },
    {
      "id": "pair-easy-11",
      "graph": {
        "name": "Alkoxide",
        "atoms": [
          {
            "id": "a0",
            "e": "C",
            "x": 100,
            "y": 220,
            "h": 3,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a1",
            "e": "C",
            "x": 160.6217782649107,
            "y": 185,
            "h": 2,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a2",
            "e": "C",
            "x": 221.2435565298214,
            "y": 220,
            "h": 2,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a3",
            "e": "O",
            "x": 281.8653347947321,
            "y": 185,
            "h": 0,
            "lp": 3,
            "charge": -1
          }
        ],
        "bonds": [
          {
            "id": "b0",
            "a": "a0",
            "b": "a1",
            "order": 1
          },
          {
            "id": "b1",
            "a": "a1",
            "b": "a2",
            "order": 1
          },
          {
            "id": "b2",
            "a": "a2",
            "b": "a3",
            "order": 1
          }
        ],
        "sites": {
          "a3": "Nucleophilic"
        }
      },
      "secondGraph": {
        "name": "Alkyl Cl",
        "atoms": [
          {
            "id": "a0",
            "e": "C",
            "x": 100,
            "y": 220,
            "h": 3,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a1",
            "e": "C",
            "x": 160.6217782649107,
            "y": 185,
            "h": 2,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a2",
            "e": "C",
            "x": 221.2435565298214,
            "y": 220,
            "h": 2,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a3",
            "e": "Cl",
            "x": 281.8653347947321,
            "y": 185,
            "h": 0,
            "lp": 3,
            "charge": 0
          }
        ],
        "bonds": [
          {
            "id": "b0",
            "a": "a0",
            "b": "a1",
            "order": 1
          },
          {
            "id": "b1",
            "a": "a1",
            "b": "a2",
            "order": 1
          },
          {
            "id": "b2",
            "a": "a2",
            "b": "a3",
            "order": 1
          }
        ],
        "sites": {
          "a2": "Electrophilic"
        }
      },
      "sites": {
        "left:a3": "Nucleophilic",
        "right:a2": "Electrophilic"
      },
      "prompt": "Select an electron donor on the left and an acceptor on the right.",
      "hint": "The donor supplies an electron pair. The acceptor is an electron-poor atom.",
      "explanation": "The selected nucleophilic site donates an electron pair to the selected electrophilic site.",
      "kind": "pair"
    },
    {
      "id": "label-easy-9",
      "graph": {
        "name": "Trialkylborane",
        "atoms": [
          {
            "id": "a0",
            "e": "B",
            "x": 220,
            "y": 200,
            "h": 0,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a1",
            "e": "C",
            "x": 220,
            "y": 130,
            "h": 3,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a2",
            "e": "C",
            "x": 280.6217782649107,
            "y": 235,
            "h": 3,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a3",
            "e": "C",
            "x": 159.37822173508928,
            "y": 235,
            "h": 3,
            "lp": 0,
            "charge": 0
          }
        ],
        "bonds": [
          {
            "id": "b0",
            "a": "a0",
            "b": "a1",
            "order": 1
          },
          {
            "id": "b1",
            "a": "a0",
            "b": "a2",
            "order": 1
          },
          {
            "id": "b2",
            "a": "a0",
            "b": "a3",
            "order": 1
          }
        ],
        "sites": {
          "a0": "Electrophilic"
        }
      },
      "sites": {
        "a0": "Electrophilic"
      },
      "prompt": "Label the main nucleophilic and electrophilic sites.",
      "hint": "Focus on the main heavy-atom sites and C=C \u03c0 bonds. Carbonyl and nitrile carbons, and carbons bonded to leaving groups, can accept electron pairs.",
      "explanation": "Nucleophilic sites donate electron pairs; electrophilic sites accept them. The labelled sites match these roles.",
      "kind": "label"
    },
    {
      "id": "pair-easy-13",
      "graph": {
        "name": "Electron donor",
        "atoms": [
          {
            "id": "a0",
            "e": "O",
            "h": 0,
            "lp": 3,
            "charge": -1,
            "x": 220.0,
            "y": 287.5
          },
          {
            "id": "a1",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 159.37822,
            "y": 252.5
          },
          {
            "id": "a2",
            "e": "C",
            "h": 1,
            "lp": 0,
            "charge": 0,
            "x": 159.37822,
            "y": 182.5
          },
          {
            "id": "a3",
            "e": "C",
            "h": 3,
            "lp": 0,
            "charge": 0,
            "x": 98.75644,
            "y": 147.5
          },
          {
            "id": "a4",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 220.0,
            "y": 147.5
          },
          {
            "id": "a5",
            "e": "C",
            "h": 1,
            "lp": 0,
            "charge": 0,
            "x": 280.62178,
            "y": 182.5
          },
          {
            "id": "a6",
            "e": "C",
            "h": 3,
            "lp": 0,
            "charge": 0,
            "x": 341.24356,
            "y": 147.5
          },
          {
            "id": "a7",
            "e": "C",
            "h": 3,
            "lp": 0,
            "charge": 0,
            "x": 280.62178,
            "y": 252.5
          }
        ],
        "bonds": [
          {
            "id": "b0",
            "a": "a0",
            "b": "a1",
            "order": 1
          },
          {
            "id": "b1",
            "a": "a1",
            "b": "a2",
            "order": 1
          },
          {
            "id": "b2",
            "a": "a2",
            "b": "a3",
            "order": 1
          },
          {
            "id": "b3",
            "a": "a2",
            "b": "a4",
            "order": 1
          },
          {
            "id": "b4",
            "a": "a4",
            "b": "a5",
            "order": 1
          },
          {
            "id": "b5",
            "a": "a5",
            "b": "a6",
            "order": 1
          },
          {
            "id": "b6",
            "a": "a5",
            "b": "a7",
            "order": 1
          }
        ],
        "sites": {
          "a0": "Nucleophilic"
        }
      },
      "secondGraph": {
        "name": "Electron acceptor",
        "atoms": [
          {
            "id": "a0",
            "e": "Br",
            "h": 0,
            "lp": 3,
            "charge": 0,
            "x": 321.0363,
            "y": 200.0
          },
          {
            "id": "a1",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 260.41452,
            "y": 235.0
          },
          {
            "id": "a2",
            "e": "C",
            "h": 0,
            "lp": 0,
            "charge": 0,
            "x": 199.79274,
            "y": 200.0
          },
          {
            "id": "a3",
            "e": "C",
            "h": 3,
            "lp": 0,
            "charge": 0,
            "x": 164.79274,
            "y": 260.62178
          },
          {
            "id": "a4",
            "e": "C",
            "h": 3,
            "lp": 0,
            "charge": 0,
            "x": 234.79274,
            "y": 139.37822
          },
          {
            "id": "a5",
            "e": "C",
            "h": 3,
            "lp": 0,
            "charge": 0,
            "x": 139.17096,
            "y": 165.0
          }
        ],
        "bonds": [
          {
            "id": "b0",
            "a": "a0",
            "b": "a1",
            "order": 1
          },
          {
            "id": "b1",
            "a": "a1",
            "b": "a2",
            "order": 1
          },
          {
            "id": "b2",
            "a": "a2",
            "b": "a3",
            "order": 1
          },
          {
            "id": "b3",
            "a": "a2",
            "b": "a4",
            "order": 1
          },
          {
            "id": "b4",
            "a": "a2",
            "b": "a5",
            "order": 1
          }
        ],
        "sites": {
          "a1": "Electrophilic"
        }
      },
      "sites": {
        "left:a0": "Nucleophilic",
        "right:a1": "Electrophilic"
      },
      "prompt": "Select an electron donor on the left and an acceptor on the right.",
      "hint": "The donor supplies an electron pair. The acceptor is an electron-poor atom.",
      "explanation": "The donor supplies its available lone pair; the marked carbon in the other molecule can accept an electron pair.",
      "kind": "pair"
    },
    {
      "id": "classify-easy-10",
      "graph": {
        "name": "Alkene",
        "atoms": [
          {
            "id": "a0",
            "e": "C",
            "x": 100,
            "y": 220,
            "h": 2,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a1",
            "e": "C",
            "x": 160.6217782649107,
            "y": 185,
            "h": 1,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a2",
            "e": "C",
            "x": 221.2435565298214,
            "y": 220,
            "h": 3,
            "lp": 0,
            "charge": 0
          }
        ],
        "bonds": [
          {
            "id": "b0",
            "a": "a0",
            "b": "a1",
            "order": 2
          },
          {
            "id": "b1",
            "a": "a1",
            "b": "a2",
            "order": 1
          }
        ],
        "sites": {
          "b0": "Nucleophilic"
        }
      },
      "marked": "b0",
      "answer": "Nucleophilic",
      "prompt": "Classify the marked site.",
      "hint": "Ask whether this site can donate an electron pair, accept one, or neither.",
      "explanation": "The C=C \u03c0 bond can donate an electron pair to an electrophile.",
      "kind": "classify"
    },
    {
      "id": "label-easy-13",
      "graph": {
        "name": "Ion",
        "atoms": [
          {
            "id": "a0",
            "e": "C",
            "x": 180,
            "y": 200,
            "h": 3,
            "lp": 0,
            "charge": 1
          }
        ],
        "bonds": [],
        "sites": {
          "a0": "Electrophilic"
        }
      },
      "sites": {
        "a0": "Electrophilic"
      },
      "prompt": "Label the main nucleophilic and electrophilic sites.",
      "hint": "Focus on the main heavy-atom sites and C=C \u03c0 bonds. Carbonyl and nitrile carbons, and carbons bonded to leaving groups, can accept electron pairs.",
      "explanation": "Nucleophilic sites donate electron pairs; electrophilic sites accept them. The labelled sites match these roles.",
      "kind": "label"
    },
    {
      "id": "label-easy-17",
      "graph": {
        "name": "Alkane",
        "atoms": [
          {
            "id": "a0",
            "e": "C",
            "x": 100,
            "y": 220,
            "h": 3,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a1",
            "e": "C",
            "x": 160.6217782649107,
            "y": 185,
            "h": 2,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a2",
            "e": "C",
            "x": 221.2435565298214,
            "y": 220,
            "h": 3,
            "lp": 0,
            "charge": 0
          }
        ],
        "bonds": [
          {
            "id": "b0",
            "a": "a0",
            "b": "a1",
            "order": 1
          },
          {
            "id": "b1",
            "a": "a1",
            "b": "a2",
            "order": 1
          }
        ],
        "sites": {}
      },
      "sites": {},
      "prompt": "Label the main nucleophilic and electrophilic sites.",
      "hint": "Focus on the main heavy-atom sites and C=C \u03c0 bonds. Carbonyl and nitrile carbons, and carbons bonded to leaving groups, can accept electron pairs.",
      "explanation": "No principal nucleophilic or electrophilic site is shown in this introductory example.",
      "kind": "label"
    },
    {
      "id": "classify-easy-19",
      "graph": {
        "name": "Alcohol",
        "atoms": [
          {
            "id": "a0",
            "e": "C",
            "x": 100,
            "y": 220,
            "h": 3,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a1",
            "e": "C",
            "x": 160.6217782649107,
            "y": 185,
            "h": 2,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a2",
            "e": "C",
            "x": 221.2435565298214,
            "y": 220,
            "h": 2,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a3",
            "e": "O",
            "x": 281.8653347947321,
            "y": 185,
            "h": 1,
            "lp": 2,
            "charge": 0
          }
        ],
        "bonds": [
          {
            "id": "b0",
            "a": "a0",
            "b": "a1",
            "order": 1
          },
          {
            "id": "b1",
            "a": "a1",
            "b": "a2",
            "order": 1
          },
          {
            "id": "b2",
            "a": "a2",
            "b": "a3",
            "order": 1
          }
        ],
        "sites": {
          "a3": "Nucleophilic"
        }
      },
      "marked": "a3",
      "answer": "Nucleophilic",
      "prompt": "Classify the marked site.",
      "hint": "Ask whether this site can donate an electron pair, accept one, or neither.",
      "explanation": "Oxygen can donate a lone pair to an electrophile.",
      "kind": "classify"
    },
    {
      "id": "classify-easy-20",
      "graph": {
        "name": "Ketone",
        "atoms": [
          {
            "id": "a0",
            "e": "C",
            "x": 100,
            "y": 220,
            "h": 3,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a1",
            "e": "C",
            "x": 160.6217782649107,
            "y": 185,
            "h": 0,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a2",
            "e": "C",
            "x": 221.2435565298214,
            "y": 220,
            "h": 2,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a3",
            "e": "C",
            "x": 281.8653347947321,
            "y": 185,
            "h": 3,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a4",
            "e": "O",
            "x": 160.62177826491066,
            "y": 115,
            "h": 0,
            "lp": 2,
            "charge": 0
          }
        ],
        "bonds": [
          {
            "id": "b0",
            "a": "a0",
            "b": "a1",
            "order": 1
          },
          {
            "id": "b1",
            "a": "a1",
            "b": "a2",
            "order": 1
          },
          {
            "id": "b2",
            "a": "a2",
            "b": "a3",
            "order": 1
          },
          {
            "id": "b3",
            "a": "a1",
            "b": "a4",
            "order": 2
          }
        ],
        "sites": {
          "a1": "Electrophilic",
          "a4": "Nucleophilic"
        }
      },
      "marked": "a1",
      "answer": "Electrophilic",
      "prompt": "Classify the marked site.",
      "hint": "Ask whether this site can donate an electron pair, accept one, or neither.",
      "explanation": "The C=O bond is polarised toward oxygen, making the carbonyl carbon electrophilic.",
      "kind": "classify"
    },
    {
      "id": "pair-easy-6",
      "graph": {
        "name": "Electron donor",
        "atoms": [
          {
            "id": "a0",
            "e": "O",
            "h": 0,
            "lp": 3,
            "charge": -1,
            "x": 315.59798,
            "y": 200.0
          },
          {
            "id": "a1",
            "e": "C",
            "h": 1,
            "lp": 0,
            "charge": 0,
            "x": 245.59798,
            "y": 200.0
          },
          {
            "id": "a2",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 196.10051,
            "y": 249.49747
          },
          {
            "id": "a3",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 146.60303,
            "y": 200.0
          },
          {
            "id": "a4",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 196.10051,
            "y": 150.50253
          }
        ],
        "bonds": [
          {
            "id": "b0",
            "a": "a0",
            "b": "a1",
            "order": 1
          },
          {
            "id": "b1",
            "a": "a1",
            "b": "a2",
            "order": 1
          },
          {
            "id": "b2",
            "a": "a2",
            "b": "a3",
            "order": 1
          },
          {
            "id": "b3",
            "a": "a3",
            "b": "a4",
            "order": 1
          },
          {
            "id": "b4",
            "a": "a4",
            "b": "a1",
            "order": 1
          }
        ],
        "sites": {
          "a0": "Nucleophilic"
        }
      },
      "secondGraph": {
        "name": "Electron acceptor",
        "atoms": [
          {
            "id": "a0",
            "e": "C",
            "h": 3,
            "lp": 0,
            "charge": 0,
            "x": 98.75644,
            "y": 160.0
          },
          {
            "id": "a1",
            "e": "C",
            "h": 0,
            "lp": 0,
            "charge": 0,
            "x": 159.37822,
            "y": 195.0
          },
          {
            "id": "a2",
            "e": "O",
            "h": 0,
            "lp": 2,
            "charge": 0,
            "x": 159.37822,
            "y": 265.0
          },
          {
            "id": "a3",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 220.0,
            "y": 160.0
          },
          {
            "id": "a4",
            "e": "C",
            "h": 1,
            "lp": 0,
            "charge": 0,
            "x": 280.62178,
            "y": 195.0
          },
          {
            "id": "a5",
            "e": "C",
            "h": 3,
            "lp": 0,
            "charge": 0,
            "x": 341.24356,
            "y": 160.0
          },
          {
            "id": "a6",
            "e": "C",
            "h": 3,
            "lp": 0,
            "charge": 0,
            "x": 280.62178,
            "y": 265.0
          }
        ],
        "bonds": [
          {
            "id": "b0",
            "a": "a0",
            "b": "a1",
            "order": 1
          },
          {
            "id": "b1",
            "a": "a1",
            "b": "a2",
            "order": 2
          },
          {
            "id": "b2",
            "a": "a1",
            "b": "a3",
            "order": 1
          },
          {
            "id": "b3",
            "a": "a3",
            "b": "a4",
            "order": 1
          },
          {
            "id": "b4",
            "a": "a4",
            "b": "a5",
            "order": 1
          },
          {
            "id": "b5",
            "a": "a4",
            "b": "a6",
            "order": 1
          }
        ],
        "sites": {
          "a1": "Electrophilic"
        }
      },
      "sites": {
        "left:a0": "Nucleophilic",
        "right:a1": "Electrophilic"
      },
      "prompt": "Select an electron donor on the left and an acceptor on the right.",
      "hint": "The donor supplies an electron pair. The acceptor is an electron-poor atom.",
      "explanation": "The donor supplies its available lone pair; the marked carbon in the other molecule can accept an electron pair.",
      "kind": "pair"
    },
    {
      "id": "pair-easy-15",
      "graph": {
        "name": "Electron donor",
        "atoms": [
          {
            "id": "a0",
            "e": "O",
            "h": 0,
            "lp": 3,
            "charge": -1,
            "x": 340.0,
            "y": 200.0
          },
          {
            "id": "a1",
            "e": "C",
            "h": 1,
            "lp": 0,
            "charge": 0,
            "x": 270.0,
            "y": 200.0
          },
          {
            "id": "a2",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 235.0,
            "y": 260.62178
          },
          {
            "id": "a3",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 165.0,
            "y": 260.62178
          },
          {
            "id": "a4",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 130.0,
            "y": 200.0
          },
          {
            "id": "a5",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 165.0,
            "y": 139.37822
          },
          {
            "id": "a6",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 235.0,
            "y": 139.37822
          }
        ],
        "bonds": [
          {
            "id": "b0",
            "a": "a0",
            "b": "a1",
            "order": 1
          },
          {
            "id": "b1",
            "a": "a1",
            "b": "a2",
            "order": 1
          },
          {
            "id": "b2",
            "a": "a2",
            "b": "a3",
            "order": 1
          },
          {
            "id": "b3",
            "a": "a3",
            "b": "a4",
            "order": 1
          },
          {
            "id": "b4",
            "a": "a4",
            "b": "a5",
            "order": 1
          },
          {
            "id": "b5",
            "a": "a5",
            "b": "a6",
            "order": 1
          },
          {
            "id": "b6",
            "a": "a6",
            "b": "a1",
            "order": 1
          }
        ],
        "sites": {
          "a0": "Nucleophilic"
        }
      },
      "secondGraph": {
        "name": "Electron acceptor",
        "atoms": [
          {
            "id": "a0",
            "e": "C",
            "h": 3,
            "lp": 0,
            "charge": 0,
            "x": 298.54059,
            "y": 139.37822
          },
          {
            "id": "a1",
            "e": "C",
            "h": 1,
            "lp": 0,
            "charge": 0,
            "x": 263.54059,
            "y": 200.0
          },
          {
            "id": "a2",
            "e": "C",
            "h": 3,
            "lp": 0,
            "charge": 0,
            "x": 298.54059,
            "y": 260.62178
          },
          {
            "id": "a3",
            "e": "C",
            "h": 1,
            "lp": 0,
            "charge": 0,
            "x": 193.54059,
            "y": 200.0
          },
          {
            "id": "a4",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 132.91881,
            "y": 235.0
          },
          {
            "id": "a5",
            "e": "O",
            "h": 0,
            "lp": 2,
            "charge": 0,
            "x": 132.91881,
            "y": 165.0
          }
        ],
        "bonds": [
          {
            "id": "b0",
            "a": "a0",
            "b": "a1",
            "order": 1
          },
          {
            "id": "b1",
            "a": "a1",
            "b": "a2",
            "order": 1
          },
          {
            "id": "b2",
            "a": "a1",
            "b": "a3",
            "order": 1
          },
          {
            "id": "b3",
            "a": "a3",
            "b": "a4",
            "order": 1
          },
          {
            "id": "b4",
            "a": "a4",
            "b": "a5",
            "order": 1
          },
          {
            "id": "b5",
            "a": "a5",
            "b": "a3",
            "order": 1
          }
        ],
        "sites": {
          "a3": "Electrophilic"
        }
      },
      "sites": {
        "left:a0": "Nucleophilic",
        "right:a3": "Electrophilic"
      },
      "prompt": "Select an electron donor on the left and an acceptor on the right.",
      "hint": "The donor supplies an electron pair. The acceptor is an electron-poor atom.",
      "explanation": "The donor supplies its available lone pair; the marked carbon in the other molecule can accept an electron pair.",
      "kind": "pair"
    },
    {
      "id": "classify-easy-7",
      "graph": {
        "name": "Alkyl Br",
        "atoms": [
          {
            "id": "a0",
            "e": "C",
            "x": 100,
            "y": 220,
            "h": 3,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a1",
            "e": "C",
            "x": 160.6217782649107,
            "y": 185,
            "h": 2,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a2",
            "e": "Br",
            "x": 221.24355652982138,
            "y": 220,
            "h": 0,
            "lp": 3,
            "charge": 0
          }
        ],
        "bonds": [
          {
            "id": "b0",
            "a": "a0",
            "b": "a1",
            "order": 1
          },
          {
            "id": "b1",
            "a": "a1",
            "b": "a2",
            "order": 1
          }
        ],
        "sites": {
          "a1": "Electrophilic"
        }
      },
      "marked": "a1",
      "answer": "Electrophilic",
      "prompt": "Classify the marked site.",
      "hint": "Ask whether this site can donate an electron pair, accept one, or neither.",
      "explanation": "The carbon attached to the halogen is an electrophilic site; the halogen can leave when a nucleophile bonds to that carbon.",
      "kind": "classify"
    },
    {
      "id": "classify-easy-12",
      "graph": {
        "name": "Ion",
        "atoms": [
          {
            "id": "a0",
            "e": "C",
            "x": 180,
            "y": 200,
            "h": 3,
            "lp": 1,
            "charge": -1
          }
        ],
        "bonds": [],
        "sites": {
          "a0": "Nucleophilic"
        }
      },
      "marked": "a0",
      "answer": "Nucleophilic",
      "prompt": "Classify the marked site.",
      "hint": "Ask whether this site can donate an electron pair, accept one, or neither.",
      "explanation": "The negatively charged carbon has a lone pair it can donate.",
      "kind": "classify"
    },
    {
      "id": "classify-easy-2",
      "graph": {
        "name": "Ketone",
        "atoms": [
          {
            "id": "a0",
            "e": "C",
            "x": 100,
            "y": 220,
            "h": 3,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a1",
            "e": "C",
            "x": 160.6217782649107,
            "y": 185,
            "h": 0,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a2",
            "e": "C",
            "x": 221.2435565298214,
            "y": 220,
            "h": 3,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a3",
            "e": "O",
            "x": 160.62177826491066,
            "y": 115,
            "h": 0,
            "lp": 2,
            "charge": 0
          }
        ],
        "bonds": [
          {
            "id": "b0",
            "a": "a0",
            "b": "a1",
            "order": 1
          },
          {
            "id": "b1",
            "a": "a1",
            "b": "a2",
            "order": 1
          },
          {
            "id": "b2",
            "a": "a1",
            "b": "a3",
            "order": 2
          }
        ],
        "sites": {
          "a1": "Electrophilic",
          "a3": "Nucleophilic"
        }
      },
      "marked": "a1",
      "answer": "Electrophilic",
      "prompt": "Classify the marked site.",
      "hint": "Ask whether this site can donate an electron pair, accept one, or neither.",
      "explanation": "The C=O bond is polarised toward oxygen, making the carbonyl carbon electrophilic.",
      "kind": "classify"
    }
  ],
  "moderate": [
    {
      "id": "label-moderate-16",
      "graph": {
        "name": "Electron donor",
        "atoms": [
          {
            "id": "a0",
            "e": "O",
            "h": 0,
            "lp": 3,
            "charge": -1,
            "x": 116.84194,
            "y": 233.45422
          },
          {
            "id": "a1",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 156.78763,
            "y": 175.97082
          },
          {
            "id": "a2",
            "e": "C",
            "h": 0,
            "lp": 0,
            "charge": 0,
            "x": 226.54257,
            "y": 181.82309
          },
          {
            "id": "a3",
            "e": "C",
            "h": 3,
            "lp": 0,
            "charge": 0,
            "x": 232.39484,
            "y": 112.06816
          },
          {
            "id": "a4",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 296.2975,
            "y": 187.67537
          },
          {
            "id": "a5",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 290.44522,
            "y": 257.43031
          },
          {
            "id": "a6",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 220.69029,
            "y": 251.57803
          }
        ],
        "bonds": [
          {
            "id": "b0",
            "a": "a0",
            "b": "a1",
            "order": 1
          },
          {
            "id": "b1",
            "a": "a1",
            "b": "a2",
            "order": 1
          },
          {
            "id": "b2",
            "a": "a2",
            "b": "a3",
            "order": 1
          },
          {
            "id": "b3",
            "a": "a2",
            "b": "a4",
            "order": 1
          },
          {
            "id": "b4",
            "a": "a4",
            "b": "a5",
            "order": 1
          },
          {
            "id": "b5",
            "a": "a5",
            "b": "a6",
            "order": 1
          },
          {
            "id": "b6",
            "a": "a6",
            "b": "a2",
            "order": 1
          }
        ],
        "sites": {
          "a0": "Nucleophilic"
        }
      },
      "sites": {
        "a0": "Nucleophilic"
      },
      "prompt": "Label the main nucleophilic and electrophilic sites.",
      "hint": "Focus on the main heavy-atom sites and C=C \u03c0 bonds. Carbonyl and nitrile carbons, and carbons bonded to leaving groups, can accept electron pairs.",
      "explanation": "Label the electron-pair donor or acceptor shown; a formal charge alone is not the complete test.",
      "kind": "label"
    },
    {
      "id": "pair-moderate-14",
      "graph": {
        "name": "Electron donor",
        "atoms": [
          {
            "id": "a0",
            "e": "S",
            "h": 0,
            "lp": 3,
            "charge": -1,
            "x": 255.0,
            "y": 200.0
          },
          {
            "id": "a1",
            "e": "C",
            "h": 3,
            "lp": 0,
            "charge": 0,
            "x": 185.0,
            "y": 200.0
          }
        ],
        "bonds": [
          {
            "id": "b0",
            "a": "a0",
            "b": "a1",
            "order": 1
          }
        ],
        "sites": {
          "a0": "Nucleophilic"
        }
      },
      "secondGraph": {
        "name": "Electron acceptor",
        "atoms": [
          {
            "id": "a0",
            "e": "Cl",
            "h": 0,
            "lp": 3,
            "charge": 0,
            "x": 115.78432,
            "y": 219.33678
          },
          {
            "id": "a1",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 166.74305,
            "y": 171.34503
          },
          {
            "id": "a2",
            "e": "C",
            "h": 1,
            "lp": 0,
            "charge": 0,
            "x": 233.78449,
            "y": 191.48072
          },
          {
            "id": "a3",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 301.91192,
            "y": 175.39801
          },
          {
            "id": "a4",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 281.77623,
            "y": 242.43945
          }
        ],
        "bonds": [
          {
            "id": "b0",
            "a": "a0",
            "b": "a1",
            "order": 1
          },
          {
            "id": "b1",
            "a": "a1",
            "b": "a2",
            "order": 1
          },
          {
            "id": "b2",
            "a": "a2",
            "b": "a3",
            "order": 1
          },
          {
            "id": "b3",
            "a": "a3",
            "b": "a4",
            "order": 1
          },
          {
            "id": "b4",
            "a": "a4",
            "b": "a2",
            "order": 1
          }
        ],
        "sites": {
          "a1": "Electrophilic"
        }
      },
      "sites": {
        "left:a0": "Nucleophilic",
        "right:a1": "Electrophilic"
      },
      "prompt": "Select an electron donor on the left and an acceptor on the right.",
      "hint": "The donor supplies an electron pair. The acceptor is an electron-poor atom.",
      "explanation": "The donor supplies its available lone pair; the marked carbon in the other molecule can accept an electron pair.",
      "kind": "pair"
    },
    {
      "id": "pair-moderate-1",
      "graph": {
        "name": "Primary amine",
        "atoms": [
          {
            "id": "a0",
            "e": "C",
            "x": 100,
            "y": 220,
            "h": 3,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a1",
            "e": "N",
            "x": 160.6217782649107,
            "y": 185,
            "h": 2,
            "lp": 1,
            "charge": 0
          }
        ],
        "bonds": [
          {
            "id": "b0",
            "a": "a0",
            "b": "a1",
            "order": 1
          }
        ],
        "sites": {
          "a1": "Nucleophilic"
        }
      },
      "secondGraph": {
        "name": "Ester",
        "atoms": [
          {
            "id": "a0",
            "e": "C",
            "x": 100,
            "y": 220,
            "h": 3,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a1",
            "e": "C",
            "x": 160.6217782649107,
            "y": 185,
            "h": 2,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a2",
            "e": "C",
            "x": 221.2435565298214,
            "y": 220,
            "h": 0,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a3",
            "e": "O",
            "x": 221.2435565298214,
            "y": 290,
            "h": 0,
            "lp": 2,
            "charge": 0
          },
          {
            "id": "a4",
            "e": "O",
            "x": 281.8653347947321,
            "y": 185,
            "h": 0,
            "lp": 2,
            "charge": 0
          },
          {
            "id": "a5",
            "e": "C",
            "x": 342.4871130596428,
            "y": 220,
            "h": 3,
            "lp": 0,
            "charge": 0
          }
        ],
        "bonds": [
          {
            "id": "b0",
            "a": "a0",
            "b": "a1",
            "order": 1
          },
          {
            "id": "b1",
            "a": "a1",
            "b": "a2",
            "order": 1
          },
          {
            "id": "b2",
            "a": "a2",
            "b": "a3",
            "order": 2
          },
          {
            "id": "b3",
            "a": "a2",
            "b": "a4",
            "order": 1
          },
          {
            "id": "b4",
            "a": "a4",
            "b": "a5",
            "order": 1
          }
        ],
        "sites": {
          "a2": "Electrophilic",
          "a3": "Nucleophilic",
          "a4": "Nucleophilic"
        }
      },
      "sites": {
        "left:a1": "Nucleophilic",
        "right:a2": "Electrophilic"
      },
      "prompt": "Select an electron donor on the left and an acceptor on the right.",
      "hint": "The donor supplies an electron pair. The acceptor is an electron-poor atom.",
      "explanation": "The selected nucleophilic site donates an electron pair to the selected electrophilic site.",
      "kind": "pair"
    },
    {
      "id": "label-moderate-10",
      "graph": {
        "name": "Alkane",
        "atoms": [
          {
            "id": "a0",
            "e": "C",
            "x": 100,
            "y": 220,
            "h": 3,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a1",
            "e": "C",
            "x": 160.6217782649107,
            "y": 185,
            "h": 2,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a2",
            "e": "C",
            "x": 221.2435565298214,
            "y": 220,
            "h": 2,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a3",
            "e": "C",
            "x": 281.8653347947321,
            "y": 185,
            "h": 2,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a4",
            "e": "C",
            "x": 342.4871130596428,
            "y": 220,
            "h": 2,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a5",
            "e": "C",
            "x": 403.1088913245535,
            "y": 185,
            "h": 3,
            "lp": 0,
            "charge": 0
          }
        ],
        "bonds": [
          {
            "id": "b0",
            "a": "a0",
            "b": "a1",
            "order": 1
          },
          {
            "id": "b1",
            "a": "a1",
            "b": "a2",
            "order": 1
          },
          {
            "id": "b2",
            "a": "a2",
            "b": "a3",
            "order": 1
          },
          {
            "id": "b3",
            "a": "a3",
            "b": "a4",
            "order": 1
          },
          {
            "id": "b4",
            "a": "a4",
            "b": "a5",
            "order": 1
          }
        ],
        "sites": {}
      },
      "sites": {},
      "prompt": "Label the main nucleophilic and electrophilic sites.",
      "hint": "Focus on the main heavy-atom sites and C=C \u03c0 bonds. Carbonyl and nitrile carbons, and carbons bonded to leaving groups, can accept electron pairs.",
      "explanation": "No principal nucleophilic or electrophilic site is shown in this introductory example.",
      "kind": "label"
    },
    {
      "id": "classify-moderate-6",
      "graph": {
        "name": "Cyclic ether",
        "atoms": [
          {
            "id": "a0",
            "e": "O",
            "x": 220,
            "y": 140.45444341535722,
            "h": 0,
            "lp": 2,
            "charge": 0
          },
          {
            "id": "a1",
            "e": "C",
            "x": 276.6311896062463,
            "y": 181.59941107583032,
            "h": 2,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a2",
            "e": "C",
            "x": 255,
            "y": 248.17336721649107,
            "h": 2,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a3",
            "e": "C",
            "x": 185,
            "y": 248.17336721649107,
            "h": 2,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a4",
            "e": "C",
            "x": 163.36881039375368,
            "y": 181.59941107583035,
            "h": 2,
            "lp": 0,
            "charge": 0
          }
        ],
        "bonds": [
          {
            "id": "b0",
            "a": "a0",
            "b": "a1",
            "order": 1
          },
          {
            "id": "b1",
            "a": "a1",
            "b": "a2",
            "order": 1
          },
          {
            "id": "b2",
            "a": "a2",
            "b": "a3",
            "order": 1
          },
          {
            "id": "b3",
            "a": "a3",
            "b": "a4",
            "order": 1
          },
          {
            "id": "b4",
            "a": "a4",
            "b": "a0",
            "order": 1
          }
        ],
        "sites": {
          "a0": "Nucleophilic"
        }
      },
      "marked": "a1",
      "answer": "Neither",
      "prompt": "Classify the marked site.",
      "hint": "Ask whether this site can donate an electron pair, accept one, or neither.",
      "explanation": "This saturated carbon is neither a typical electron-pair donor nor acceptor in introductory polar mechanisms.",
      "kind": "classify"
    },
    {
      "id": "pair-moderate-4",
      "graph": {
        "name": "Electron donor",
        "atoms": [
          {
            "id": "a0",
            "e": "S",
            "h": 0,
            "lp": 3,
            "charge": -1,
            "x": 280.62178,
            "y": 188.33333
          },
          {
            "id": "a1",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 220.0,
            "y": 223.33333
          },
          {
            "id": "a2",
            "e": "C",
            "h": 3,
            "lp": 0,
            "charge": 0,
            "x": 159.37822,
            "y": 188.33333
          }
        ],
        "bonds": [
          {
            "id": "b0",
            "a": "a0",
            "b": "a1",
            "order": 1
          },
          {
            "id": "b1",
            "a": "a1",
            "b": "a2",
            "order": 1
          }
        ],
        "sites": {
          "a0": "Nucleophilic"
        }
      },
      "secondGraph": {
        "name": "Electron acceptor",
        "atoms": [
          {
            "id": "a0",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 1,
            "x": 302.81089,
            "y": 200.0
          },
          {
            "id": "a1",
            "e": "C",
            "h": 1,
            "lp": 0,
            "charge": 0,
            "x": 232.81089,
            "y": 200.0
          },
          {
            "id": "a2",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 172.18911,
            "y": 235.0
          },
          {
            "id": "a3",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 172.18911,
            "y": 165.0
          }
        ],
        "bonds": [
          {
            "id": "b0",
            "a": "a0",
            "b": "a1",
            "order": 1
          },
          {
            "id": "b1",
            "a": "a1",
            "b": "a2",
            "order": 1
          },
          {
            "id": "b2",
            "a": "a2",
            "b": "a3",
            "order": 1
          },
          {
            "id": "b3",
            "a": "a3",
            "b": "a1",
            "order": 1
          }
        ],
        "sites": {
          "a0": "Electrophilic"
        }
      },
      "sites": {
        "left:a0": "Nucleophilic",
        "right:a0": "Electrophilic"
      },
      "prompt": "Select an electron donor on the left and an acceptor on the right.",
      "hint": "The donor supplies an electron pair. The acceptor is an electron-poor atom.",
      "explanation": "The donor supplies its available lone pair; the marked carbon in the other molecule can accept an electron pair.",
      "kind": "pair"
    },
    {
      "id": "classify-moderate-19",
      "graph": {
        "name": "Nitrile",
        "atoms": [
          {
            "id": "a0",
            "e": "C",
            "x": 100,
            "y": 220,
            "h": 3,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a1",
            "e": "C",
            "x": 160.6217782649107,
            "y": 185,
            "h": 2,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a2",
            "e": "C",
            "x": 221.2435565298214,
            "y": 220,
            "h": 2,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a3",
            "e": "C",
            "x": 281.8653347947321,
            "y": 185,
            "h": 0,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a4",
            "e": "N",
            "x": 342.48711305964287,
            "y": 150,
            "h": 0,
            "lp": 1,
            "charge": 0
          }
        ],
        "bonds": [
          {
            "id": "b0",
            "a": "a0",
            "b": "a1",
            "order": 1
          },
          {
            "id": "b1",
            "a": "a1",
            "b": "a2",
            "order": 1
          },
          {
            "id": "b2",
            "a": "a2",
            "b": "a3",
            "order": 1
          },
          {
            "id": "b3",
            "a": "a3",
            "b": "a4",
            "order": 3
          }
        ],
        "sites": {
          "a3": "Electrophilic",
          "a4": "Nucleophilic"
        }
      },
      "marked": "a3",
      "answer": "Electrophilic",
      "prompt": "Classify the marked site.",
      "hint": "Ask whether this site can donate an electron pair, accept one, or neither.",
      "explanation": "The C\u2261N bond is polarised toward nitrogen, making the nitrile carbon electrophilic.",
      "kind": "classify"
    },
    {
      "id": "classify-moderate-14",
      "graph": {
        "name": "Electron acceptor",
        "atoms": [
          {
            "id": "a0",
            "e": "C",
            "h": 3,
            "lp": 0,
            "charge": 0,
            "x": 84.83738,
            "y": 225.32937
          },
          {
            "id": "a1",
            "e": "O",
            "h": 0,
            "lp": 2,
            "charge": 0,
            "x": 153.41082,
            "y": 239.38936
          },
          {
            "id": "a2",
            "e": "C",
            "h": 0,
            "lp": 0,
            "charge": 0,
            "x": 199.87384,
            "y": 187.03301
          },
          {
            "id": "a3",
            "e": "O",
            "h": 0,
            "lp": 2,
            "charge": 0,
            "x": 177.76343,
            "y": 120.61667
          },
          {
            "id": "a4",
            "e": "C",
            "h": 1,
            "lp": 0,
            "charge": 0,
            "x": 268.44728,
            "y": 201.09299
          },
          {
            "id": "a5",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 334.86362,
            "y": 178.98258
          },
          {
            "id": "a6",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 320.80363,
            "y": 247.55602
          }
        ],
        "bonds": [
          {
            "id": "b0",
            "a": "a0",
            "b": "a1",
            "order": 1
          },
          {
            "id": "b1",
            "a": "a1",
            "b": "a2",
            "order": 1
          },
          {
            "id": "b2",
            "a": "a2",
            "b": "a3",
            "order": 2
          },
          {
            "id": "b3",
            "a": "a2",
            "b": "a4",
            "order": 1
          },
          {
            "id": "b4",
            "a": "a4",
            "b": "a5",
            "order": 1
          },
          {
            "id": "b5",
            "a": "a5",
            "b": "a6",
            "order": 1
          },
          {
            "id": "b6",
            "a": "a6",
            "b": "a4",
            "order": 1
          }
        ],
        "sites": {
          "a2": "Electrophilic"
        }
      },
      "marked": "a2",
      "answer": "Electrophilic",
      "prompt": "Classify the marked site.",
      "hint": "Ask whether this site can donate an electron pair, accept one, or neither.",
      "explanation": "This site is electron-poor and can accept an electron pair.",
      "kind": "classify"
    },
    {
      "id": "classify-moderate-9",
      "graph": {
        "name": "Ketone",
        "atoms": [
          {
            "id": "a0",
            "e": "C",
            "x": 100,
            "y": 220,
            "h": 3,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a1",
            "e": "C",
            "x": 160.6217782649107,
            "y": 185,
            "h": 0,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a2",
            "e": "C",
            "x": 221.2435565298214,
            "y": 220,
            "h": 2,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a3",
            "e": "C",
            "x": 281.8653347947321,
            "y": 185,
            "h": 2,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a4",
            "e": "C",
            "x": 342.4871130596428,
            "y": 220,
            "h": 3,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a5",
            "e": "O",
            "x": 160.62177826491066,
            "y": 115,
            "h": 0,
            "lp": 2,
            "charge": 0
          }
        ],
        "bonds": [
          {
            "id": "b0",
            "a": "a0",
            "b": "a1",
            "order": 1
          },
          {
            "id": "b1",
            "a": "a1",
            "b": "a2",
            "order": 1
          },
          {
            "id": "b2",
            "a": "a2",
            "b": "a3",
            "order": 1
          },
          {
            "id": "b3",
            "a": "a3",
            "b": "a4",
            "order": 1
          },
          {
            "id": "b4",
            "a": "a1",
            "b": "a5",
            "order": 2
          }
        ],
        "sites": {
          "a1": "Electrophilic",
          "a5": "Nucleophilic"
        }
      },
      "marked": "a1",
      "answer": "Electrophilic",
      "prompt": "Classify the marked site.",
      "hint": "Ask whether this site can donate an electron pair, accept one, or neither.",
      "explanation": "The C=O bond is polarised toward oxygen, making the carbonyl carbon electrophilic.",
      "kind": "classify"
    },
    {
      "id": "pair-moderate-8",
      "graph": {
        "name": "Electron donor",
        "atoms": [
          {
            "id": "a0",
            "e": "N",
            "h": 1,
            "lp": 2,
            "charge": -1,
            "x": 255.0,
            "y": 200.0
          },
          {
            "id": "a1",
            "e": "C",
            "h": 3,
            "lp": 0,
            "charge": 0,
            "x": 185.0,
            "y": 200.0
          }
        ],
        "bonds": [
          {
            "id": "b0",
            "a": "a0",
            "b": "a1",
            "order": 1
          }
        ],
        "sites": {
          "a0": "Nucleophilic"
        }
      },
      "secondGraph": {
        "name": "Electron acceptor",
        "atoms": [
          {
            "id": "a0",
            "e": "Br",
            "h": 0,
            "lp": 3,
            "charge": 0,
            "x": 76.02865,
            "y": 221.91032
          },
          {
            "id": "a1",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 123.50674,
            "y": 170.47268
          },
          {
            "id": "a2",
            "e": "C",
            "h": 1,
            "lp": 0,
            "charge": 0,
            "x": 191.79209,
            "y": 185.87109
          },
          {
            "id": "a3",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 239.27018,
            "y": 134.43345
          },
          {
            "id": "a4",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 307.55553,
            "y": 149.83186
          },
          {
            "id": "a5",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 328.36278,
            "y": 216.66791
          },
          {
            "id": "a6",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 280.88469,
            "y": 268.10555
          },
          {
            "id": "a7",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 212.59934,
            "y": 252.70714
          }
        ],
        "bonds": [
          {
            "id": "b0",
            "a": "a0",
            "b": "a1",
            "order": 1
          },
          {
            "id": "b1",
            "a": "a1",
            "b": "a2",
            "order": 1
          },
          {
            "id": "b2",
            "a": "a2",
            "b": "a3",
            "order": 1
          },
          {
            "id": "b3",
            "a": "a3",
            "b": "a4",
            "order": 1
          },
          {
            "id": "b4",
            "a": "a4",
            "b": "a5",
            "order": 1
          },
          {
            "id": "b5",
            "a": "a5",
            "b": "a6",
            "order": 1
          },
          {
            "id": "b6",
            "a": "a6",
            "b": "a7",
            "order": 1
          },
          {
            "id": "b7",
            "a": "a7",
            "b": "a2",
            "order": 1
          }
        ],
        "sites": {
          "a1": "Electrophilic"
        }
      },
      "sites": {
        "left:a0": "Nucleophilic",
        "right:a1": "Electrophilic"
      },
      "prompt": "Select an electron donor on the left and an acceptor on the right.",
      "hint": "The donor supplies an electron pair. The acceptor is an electron-poor atom.",
      "explanation": "The donor supplies its available lone pair; the marked carbon in the other molecule can accept an electron pair.",
      "kind": "pair"
    },
    {
      "id": "label-moderate-6",
      "graph": {
        "name": "Cyclic ether",
        "atoms": [
          {
            "id": "a0",
            "e": "O",
            "x": 220,
            "y": 140.45444341535722,
            "h": 0,
            "lp": 2,
            "charge": 0
          },
          {
            "id": "a1",
            "e": "C",
            "x": 276.6311896062463,
            "y": 181.59941107583032,
            "h": 2,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a2",
            "e": "C",
            "x": 255,
            "y": 248.17336721649107,
            "h": 2,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a3",
            "e": "C",
            "x": 185,
            "y": 248.17336721649107,
            "h": 2,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a4",
            "e": "C",
            "x": 163.36881039375368,
            "y": 181.59941107583035,
            "h": 2,
            "lp": 0,
            "charge": 0
          }
        ],
        "bonds": [
          {
            "id": "b0",
            "a": "a0",
            "b": "a1",
            "order": 1
          },
          {
            "id": "b1",
            "a": "a1",
            "b": "a2",
            "order": 1
          },
          {
            "id": "b2",
            "a": "a2",
            "b": "a3",
            "order": 1
          },
          {
            "id": "b3",
            "a": "a3",
            "b": "a4",
            "order": 1
          },
          {
            "id": "b4",
            "a": "a4",
            "b": "a0",
            "order": 1
          }
        ],
        "sites": {
          "a0": "Nucleophilic"
        }
      },
      "sites": {
        "a0": "Nucleophilic"
      },
      "prompt": "Label the main nucleophilic and electrophilic sites.",
      "hint": "Focus on the main heavy-atom sites and C=C \u03c0 bonds. Carbonyl and nitrile carbons, and carbons bonded to leaving groups, can accept electron pairs.",
      "explanation": "Nucleophilic sites donate electron pairs; electrophilic sites accept them. The labelled sites match these roles.",
      "kind": "label"
    },
    {
      "id": "label-moderate-4",
      "graph": {
        "name": "Lactone",
        "atoms": [
          {
            "id": "a0",
            "e": "O",
            "x": 220,
            "y": 130,
            "h": 0,
            "lp": 2,
            "charge": 0
          },
          {
            "id": "a1",
            "e": "C",
            "x": 280.62177826491074,
            "y": 165,
            "h": 0,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a2",
            "e": "C",
            "x": 280.62177826491074,
            "y": 235,
            "h": 2,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a3",
            "e": "C",
            "x": 220,
            "y": 270,
            "h": 2,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a4",
            "e": "C",
            "x": 159.37822173508928,
            "y": 235.00000000000003,
            "h": 2,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a5",
            "e": "C",
            "x": 159.37822173508928,
            "y": 165,
            "h": 2,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a6",
            "e": "O",
            "x": 341.24355652982143,
            "y": 130.00000000000003,
            "h": 0,
            "lp": 2,
            "charge": 0
          }
        ],
        "bonds": [
          {
            "id": "b0",
            "a": "a0",
            "b": "a1",
            "order": 1
          },
          {
            "id": "b1",
            "a": "a1",
            "b": "a2",
            "order": 1
          },
          {
            "id": "b2",
            "a": "a2",
            "b": "a3",
            "order": 1
          },
          {
            "id": "b3",
            "a": "a3",
            "b": "a4",
            "order": 1
          },
          {
            "id": "b4",
            "a": "a4",
            "b": "a5",
            "order": 1
          },
          {
            "id": "b5",
            "a": "a5",
            "b": "a0",
            "order": 1
          },
          {
            "id": "b6",
            "a": "a1",
            "b": "a6",
            "order": 2
          }
        ],
        "sites": {
          "a0": "Nucleophilic",
          "a1": "Electrophilic",
          "a6": "Nucleophilic"
        }
      },
      "sites": {
        "a0": "Nucleophilic",
        "a1": "Electrophilic",
        "a6": "Nucleophilic"
      },
      "prompt": "Label the main nucleophilic and electrophilic sites.",
      "hint": "Focus on the main heavy-atom sites and C=C \u03c0 bonds. Carbonyl and nitrile carbons, and carbons bonded to leaving groups, can accept electron pairs.",
      "explanation": "Nucleophilic sites donate electron pairs; electrophilic sites accept them. The labelled sites match these roles.",
      "kind": "label"
    },
    {
      "id": "label-moderate-8",
      "graph": {
        "name": "Alkoxide",
        "atoms": [
          {
            "id": "a0",
            "e": "C",
            "x": 100,
            "y": 220,
            "h": 3,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a1",
            "e": "C",
            "x": 160.6217782649107,
            "y": 185,
            "h": 2,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a2",
            "e": "C",
            "x": 221.2435565298214,
            "y": 220,
            "h": 2,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a3",
            "e": "C",
            "x": 281.8653347947321,
            "y": 185,
            "h": 2,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a4",
            "e": "O",
            "x": 342.4871130596428,
            "y": 220,
            "h": 0,
            "lp": 3,
            "charge": -1
          }
        ],
        "bonds": [
          {
            "id": "b0",
            "a": "a0",
            "b": "a1",
            "order": 1
          },
          {
            "id": "b1",
            "a": "a1",
            "b": "a2",
            "order": 1
          },
          {
            "id": "b2",
            "a": "a2",
            "b": "a3",
            "order": 1
          },
          {
            "id": "b3",
            "a": "a3",
            "b": "a4",
            "order": 1
          }
        ],
        "sites": {
          "a4": "Nucleophilic"
        }
      },
      "sites": {
        "a4": "Nucleophilic"
      },
      "prompt": "Label the main nucleophilic and electrophilic sites.",
      "hint": "Focus on the main heavy-atom sites and C=C \u03c0 bonds. Carbonyl and nitrile carbons, and carbons bonded to leaving groups, can accept electron pairs.",
      "explanation": "Nucleophilic sites donate electron pairs; electrophilic sites accept them. The labelled sites match these roles.",
      "kind": "label"
    },
    {
      "id": "label-moderate-17",
      "graph": {
        "name": "Aldehyde",
        "atoms": [
          {
            "id": "a0",
            "e": "C",
            "x": 100,
            "y": 220,
            "h": 3,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a1",
            "e": "C",
            "x": 160.6217782649107,
            "y": 185,
            "h": 2,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a2",
            "e": "C",
            "x": 221.2435565298214,
            "y": 220,
            "h": 2,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a3",
            "e": "C",
            "x": 281.8653347947321,
            "y": 185,
            "h": 1,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a4",
            "e": "O",
            "x": 281.8653347947321,
            "y": 115,
            "h": 0,
            "lp": 2,
            "charge": 0
          }
        ],
        "bonds": [
          {
            "id": "b0",
            "a": "a0",
            "b": "a1",
            "order": 1
          },
          {
            "id": "b1",
            "a": "a1",
            "b": "a2",
            "order": 1
          },
          {
            "id": "b2",
            "a": "a2",
            "b": "a3",
            "order": 1
          },
          {
            "id": "b3",
            "a": "a3",
            "b": "a4",
            "order": 2
          }
        ],
        "sites": {
          "a3": "Electrophilic",
          "a4": "Nucleophilic"
        }
      },
      "sites": {
        "a3": "Electrophilic",
        "a4": "Nucleophilic"
      },
      "prompt": "Label the main nucleophilic and electrophilic sites.",
      "hint": "Focus on the main heavy-atom sites and C=C \u03c0 bonds. Carbonyl and nitrile carbons, and carbons bonded to leaving groups, can accept electron pairs.",
      "explanation": "Nucleophilic sites donate electron pairs; electrophilic sites accept them. The labelled sites match these roles.",
      "kind": "label"
    },
    {
      "id": "classify-moderate-8",
      "graph": {
        "name": "Alkoxide",
        "atoms": [
          {
            "id": "a0",
            "e": "C",
            "x": 100,
            "y": 220,
            "h": 3,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a1",
            "e": "C",
            "x": 160.6217782649107,
            "y": 185,
            "h": 2,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a2",
            "e": "C",
            "x": 221.2435565298214,
            "y": 220,
            "h": 2,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a3",
            "e": "C",
            "x": 281.8653347947321,
            "y": 185,
            "h": 2,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a4",
            "e": "O",
            "x": 342.4871130596428,
            "y": 220,
            "h": 0,
            "lp": 3,
            "charge": -1
          }
        ],
        "bonds": [
          {
            "id": "b0",
            "a": "a0",
            "b": "a1",
            "order": 1
          },
          {
            "id": "b1",
            "a": "a1",
            "b": "a2",
            "order": 1
          },
          {
            "id": "b2",
            "a": "a2",
            "b": "a3",
            "order": 1
          },
          {
            "id": "b3",
            "a": "a3",
            "b": "a4",
            "order": 1
          }
        ],
        "sites": {
          "a4": "Nucleophilic"
        }
      },
      "marked": "a4",
      "answer": "Nucleophilic",
      "prompt": "Classify the marked site.",
      "hint": "Ask whether this site can donate an electron pair, accept one, or neither.",
      "explanation": "Oxygen can donate a lone pair to an electrophile. Its negative charge makes it electron-rich.",
      "kind": "classify"
    },
    {
      "id": "pair-moderate-2",
      "graph": {
        "name": "Electron donor",
        "atoms": [
          {
            "id": "a0",
            "e": "N",
            "h": 1,
            "lp": 2,
            "charge": -1,
            "x": 280.62178,
            "y": 188.33333
          },
          {
            "id": "a1",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 220.0,
            "y": 223.33333
          },
          {
            "id": "a2",
            "e": "C",
            "h": 3,
            "lp": 0,
            "charge": 0,
            "x": 159.37822,
            "y": 188.33333
          }
        ],
        "bonds": [
          {
            "id": "b0",
            "a": "a0",
            "b": "a1",
            "order": 1
          },
          {
            "id": "b1",
            "a": "a1",
            "b": "a2",
            "order": 1
          }
        ],
        "sites": {
          "a0": "Nucleophilic"
        }
      },
      "secondGraph": {
        "name": "Electron acceptor",
        "atoms": [
          {
            "id": "a0",
            "e": "C",
            "h": 0,
            "lp": 0,
            "charge": 1,
            "x": 305.55556,
            "y": 200.0
          },
          {
            "id": "a1",
            "e": "C",
            "h": 3,
            "lp": 0,
            "charge": 0,
            "x": 340.55556,
            "y": 139.37822
          },
          {
            "id": "a2",
            "e": "C",
            "h": 3,
            "lp": 0,
            "charge": 0,
            "x": 340.55556,
            "y": 260.62178
          },
          {
            "id": "a3",
            "e": "C",
            "h": 1,
            "lp": 0,
            "charge": 0,
            "x": 235.55556,
            "y": 200.0
          },
          {
            "id": "a4",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 200.55556,
            "y": 260.62178
          },
          {
            "id": "a5",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 130.55556,
            "y": 260.62178
          },
          {
            "id": "a6",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 95.55556,
            "y": 200.0
          },
          {
            "id": "a7",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 130.55556,
            "y": 139.37822
          },
          {
            "id": "a8",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 200.55556,
            "y": 139.37822
          }
        ],
        "bonds": [
          {
            "id": "b0",
            "a": "a0",
            "b": "a1",
            "order": 1
          },
          {
            "id": "b1",
            "a": "a0",
            "b": "a2",
            "order": 1
          },
          {
            "id": "b2",
            "a": "a0",
            "b": "a3",
            "order": 1
          },
          {
            "id": "b3",
            "a": "a3",
            "b": "a4",
            "order": 1
          },
          {
            "id": "b4",
            "a": "a4",
            "b": "a5",
            "order": 1
          },
          {
            "id": "b5",
            "a": "a5",
            "b": "a6",
            "order": 1
          },
          {
            "id": "b6",
            "a": "a6",
            "b": "a7",
            "order": 1
          },
          {
            "id": "b7",
            "a": "a7",
            "b": "a8",
            "order": 1
          },
          {
            "id": "b8",
            "a": "a8",
            "b": "a3",
            "order": 1
          }
        ],
        "sites": {
          "a0": "Electrophilic"
        }
      },
      "sites": {
        "left:a0": "Nucleophilic",
        "right:a0": "Electrophilic"
      },
      "prompt": "Select an electron donor on the left and an acceptor on the right.",
      "hint": "The donor supplies an electron pair. The acceptor is an electron-poor atom.",
      "explanation": "The donor supplies its available lone pair; the marked carbon in the other molecule can accept an electron pair.",
      "kind": "pair"
    },
    {
      "id": "classify-moderate-3",
      "graph": {
        "name": "Nitrile",
        "atoms": [
          {
            "id": "a0",
            "e": "C",
            "x": 100,
            "y": 220,
            "h": 3,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a1",
            "e": "C",
            "x": 160.6217782649107,
            "y": 185,
            "h": 2,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a2",
            "e": "C",
            "x": 221.2435565298214,
            "y": 220,
            "h": 0,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a3",
            "e": "N",
            "x": 281.8653347947321,
            "y": 255,
            "h": 0,
            "lp": 1,
            "charge": 0
          }
        ],
        "bonds": [
          {
            "id": "b0",
            "a": "a0",
            "b": "a1",
            "order": 1
          },
          {
            "id": "b1",
            "a": "a1",
            "b": "a2",
            "order": 1
          },
          {
            "id": "b2",
            "a": "a2",
            "b": "a3",
            "order": 3
          }
        ],
        "sites": {
          "a2": "Electrophilic",
          "a3": "Nucleophilic"
        }
      },
      "marked": "a2",
      "answer": "Electrophilic",
      "prompt": "Classify the marked site.",
      "hint": "Ask whether this site can donate an electron pair, accept one, or neither.",
      "explanation": "The C\u2261N bond is polarised toward nitrogen, making the nitrile carbon electrophilic.",
      "kind": "classify"
    },
    {
      "id": "classify-moderate-18",
      "graph": {
        "name": "Cyclic amine",
        "atoms": [
          {
            "id": "a0",
            "e": "N",
            "x": 220,
            "y": 140.45444341535722,
            "h": 1,
            "lp": 1,
            "charge": 0
          },
          {
            "id": "a1",
            "e": "C",
            "x": 276.6311896062463,
            "y": 181.59941107583032,
            "h": 2,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a2",
            "e": "C",
            "x": 255,
            "y": 248.17336721649107,
            "h": 2,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a3",
            "e": "C",
            "x": 185,
            "y": 248.17336721649107,
            "h": 2,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a4",
            "e": "C",
            "x": 163.36881039375368,
            "y": 181.59941107583035,
            "h": 2,
            "lp": 0,
            "charge": 0
          }
        ],
        "bonds": [
          {
            "id": "b0",
            "a": "a0",
            "b": "a1",
            "order": 1
          },
          {
            "id": "b1",
            "a": "a1",
            "b": "a2",
            "order": 1
          },
          {
            "id": "b2",
            "a": "a2",
            "b": "a3",
            "order": 1
          },
          {
            "id": "b3",
            "a": "a3",
            "b": "a4",
            "order": 1
          },
          {
            "id": "b4",
            "a": "a4",
            "b": "a0",
            "order": 1
          }
        ],
        "sites": {
          "a0": "Nucleophilic"
        }
      },
      "marked": "a0",
      "answer": "Nucleophilic",
      "prompt": "Classify the marked site.",
      "hint": "Ask whether this site can donate an electron pair, accept one, or neither.",
      "explanation": "Nitrogen can donate a lone pair to an electrophile.",
      "kind": "classify"
    },
    {
      "id": "pair-moderate-13",
      "graph": {
        "name": "Electron donor",
        "atoms": [
          {
            "id": "a0",
            "e": "C",
            "h": 2,
            "lp": 1,
            "charge": -1,
            "x": 185.0,
            "y": 200.0
          },
          {
            "id": "a1",
            "e": "C",
            "h": 3,
            "lp": 0,
            "charge": 0,
            "x": 255.0,
            "y": 200.0
          }
        ],
        "bonds": [
          {
            "id": "b0",
            "a": "a0",
            "b": "a1",
            "order": 1
          }
        ],
        "sites": {
          "a0": "Nucleophilic"
        }
      },
      "secondGraph": {
        "name": "Electron acceptor",
        "atoms": [
          {
            "id": "a0",
            "e": "N",
            "h": 2,
            "lp": 1,
            "charge": 0,
            "x": 341.24356,
            "y": 160.0
          },
          {
            "id": "a1",
            "e": "C",
            "h": 0,
            "lp": 0,
            "charge": 0,
            "x": 280.62178,
            "y": 195.0
          },
          {
            "id": "a2",
            "e": "O",
            "h": 0,
            "lp": 2,
            "charge": 0,
            "x": 280.62178,
            "y": 265.0
          },
          {
            "id": "a3",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 220.0,
            "y": 160.0
          },
          {
            "id": "a4",
            "e": "C",
            "h": 0,
            "lp": 0,
            "charge": 0,
            "x": 159.37822,
            "y": 195.0
          },
          {
            "id": "a5",
            "e": "O",
            "h": 0,
            "lp": 2,
            "charge": 0,
            "x": 159.37822,
            "y": 265.0
          },
          {
            "id": "a6",
            "e": "C",
            "h": 3,
            "lp": 0,
            "charge": 0,
            "x": 98.75644,
            "y": 160.0
          }
        ],
        "bonds": [
          {
            "id": "b0",
            "a": "a0",
            "b": "a1",
            "order": 1
          },
          {
            "id": "b1",
            "a": "a1",
            "b": "a2",
            "order": 2
          },
          {
            "id": "b2",
            "a": "a1",
            "b": "a3",
            "order": 1
          },
          {
            "id": "b3",
            "a": "a3",
            "b": "a4",
            "order": 1
          },
          {
            "id": "b4",
            "a": "a4",
            "b": "a5",
            "order": 2
          },
          {
            "id": "b5",
            "a": "a4",
            "b": "a6",
            "order": 1
          }
        ],
        "sites": {
          "a1": "Electrophilic"
        }
      },
      "sites": {
        "left:a0": "Nucleophilic",
        "right:a1": "Electrophilic"
      },
      "prompt": "Select an electron donor on the left and an acceptor on the right.",
      "hint": "The donor supplies an electron pair. The acceptor is an electron-poor atom.",
      "explanation": "The donor supplies its available lone pair; the marked carbon in the other molecule can accept an electron pair.",
      "kind": "pair"
    },
    {
      "id": "classify-moderate-1",
      "graph": {
        "name": "Ester",
        "atoms": [
          {
            "id": "a0",
            "e": "C",
            "x": 100,
            "y": 220,
            "h": 3,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a1",
            "e": "C",
            "x": 160.6217782649107,
            "y": 185,
            "h": 2,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a2",
            "e": "C",
            "x": 221.2435565298214,
            "y": 220,
            "h": 0,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a3",
            "e": "O",
            "x": 221.2435565298214,
            "y": 290,
            "h": 0,
            "lp": 2,
            "charge": 0
          },
          {
            "id": "a4",
            "e": "O",
            "x": 281.8653347947321,
            "y": 185,
            "h": 0,
            "lp": 2,
            "charge": 0
          },
          {
            "id": "a5",
            "e": "C",
            "x": 342.4871130596428,
            "y": 220,
            "h": 3,
            "lp": 0,
            "charge": 0
          }
        ],
        "bonds": [
          {
            "id": "b0",
            "a": "a0",
            "b": "a1",
            "order": 1
          },
          {
            "id": "b1",
            "a": "a1",
            "b": "a2",
            "order": 1
          },
          {
            "id": "b2",
            "a": "a2",
            "b": "a3",
            "order": 2
          },
          {
            "id": "b3",
            "a": "a2",
            "b": "a4",
            "order": 1
          },
          {
            "id": "b4",
            "a": "a4",
            "b": "a5",
            "order": 1
          }
        ],
        "sites": {
          "a2": "Electrophilic",
          "a3": "Nucleophilic",
          "a4": "Nucleophilic"
        }
      },
      "marked": "a2",
      "answer": "Electrophilic",
      "prompt": "Classify the marked site.",
      "hint": "Ask whether this site can donate an electron pair, accept one, or neither.",
      "explanation": "The C=O bond is polarised toward oxygen, making the carbonyl carbon electrophilic.",
      "kind": "classify"
    },
    {
      "id": "classify-moderate-5",
      "graph": {
        "name": "Secondary amine",
        "atoms": [
          {
            "id": "a0",
            "e": "C",
            "x": 100,
            "y": 220,
            "h": 3,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a1",
            "e": "C",
            "x": 160.6217782649107,
            "y": 185,
            "h": 2,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a2",
            "e": "C",
            "x": 221.2435565298214,
            "y": 220,
            "h": 2,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a3",
            "e": "N",
            "x": 281.8653347947321,
            "y": 185,
            "h": 1,
            "lp": 1,
            "charge": 0
          },
          {
            "id": "a4",
            "e": "C",
            "x": 342.4871130596428,
            "y": 220,
            "h": 3,
            "lp": 0,
            "charge": 0
          }
        ],
        "bonds": [
          {
            "id": "b0",
            "a": "a0",
            "b": "a1",
            "order": 1
          },
          {
            "id": "b1",
            "a": "a1",
            "b": "a2",
            "order": 1
          },
          {
            "id": "b2",
            "a": "a2",
            "b": "a3",
            "order": 1
          },
          {
            "id": "b3",
            "a": "a3",
            "b": "a4",
            "order": 1
          }
        ],
        "sites": {
          "a3": "Nucleophilic"
        }
      },
      "marked": "a3",
      "answer": "Nucleophilic",
      "prompt": "Classify the marked site.",
      "hint": "Ask whether this site can donate an electron pair, accept one, or neither.",
      "explanation": "Nitrogen can donate a lone pair to an electrophile.",
      "kind": "classify"
    },
    {
      "id": "label-moderate-2",
      "graph": {
        "name": "Cyclic amine",
        "atoms": [
          {
            "id": "a0",
            "e": "N",
            "x": 220,
            "y": 130,
            "h": 1,
            "lp": 1,
            "charge": 0
          },
          {
            "id": "a1",
            "e": "C",
            "x": 280.62177826491074,
            "y": 165,
            "h": 2,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a2",
            "e": "C",
            "x": 280.62177826491074,
            "y": 235,
            "h": 2,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a3",
            "e": "C",
            "x": 220,
            "y": 270,
            "h": 2,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a4",
            "e": "C",
            "x": 159.37822173508928,
            "y": 235.00000000000003,
            "h": 2,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a5",
            "e": "C",
            "x": 159.37822173508928,
            "y": 165,
            "h": 2,
            "lp": 0,
            "charge": 0
          }
        ],
        "bonds": [
          {
            "id": "b0",
            "a": "a0",
            "b": "a1",
            "order": 1
          },
          {
            "id": "b1",
            "a": "a1",
            "b": "a2",
            "order": 1
          },
          {
            "id": "b2",
            "a": "a2",
            "b": "a3",
            "order": 1
          },
          {
            "id": "b3",
            "a": "a3",
            "b": "a4",
            "order": 1
          },
          {
            "id": "b4",
            "a": "a4",
            "b": "a5",
            "order": 1
          },
          {
            "id": "b5",
            "a": "a5",
            "b": "a0",
            "order": 1
          }
        ],
        "sites": {
          "a0": "Nucleophilic"
        }
      },
      "sites": {
        "a0": "Nucleophilic"
      },
      "prompt": "Label the main nucleophilic and electrophilic sites.",
      "hint": "Focus on the main heavy-atom sites and C=C \u03c0 bonds. Carbonyl and nitrile carbons, and carbons bonded to leaving groups, can accept electron pairs.",
      "explanation": "Nucleophilic sites donate electron pairs; electrophilic sites accept them. The labelled sites match these roles.",
      "kind": "label"
    },
    {
      "id": "label-moderate-14",
      "graph": {
        "name": "Electron acceptor",
        "atoms": [
          {
            "id": "a0",
            "e": "I",
            "h": 0,
            "lp": 3,
            "charge": 0,
            "x": 195.75129,
            "y": 270.0
          },
          {
            "id": "a1",
            "e": "C",
            "h": 1,
            "lp": 0,
            "charge": 0,
            "x": 195.75129,
            "y": 200.0
          },
          {
            "id": "a2",
            "e": "C",
            "h": 3,
            "lp": 0,
            "charge": 0,
            "x": 135.12951,
            "y": 165.0
          },
          {
            "id": "a3",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 256.37307,
            "y": 165.0
          },
          {
            "id": "a4",
            "e": "C",
            "h": 3,
            "lp": 0,
            "charge": 0,
            "x": 316.99485,
            "y": 200.0
          }
        ],
        "bonds": [
          {
            "id": "b0",
            "a": "a0",
            "b": "a1",
            "order": 1
          },
          {
            "id": "b1",
            "a": "a1",
            "b": "a2",
            "order": 1
          },
          {
            "id": "b2",
            "a": "a1",
            "b": "a3",
            "order": 1
          },
          {
            "id": "b3",
            "a": "a3",
            "b": "a4",
            "order": 1
          }
        ],
        "sites": {
          "a1": "Electrophilic"
        }
      },
      "sites": {
        "a1": "Electrophilic"
      },
      "prompt": "Label the main nucleophilic and electrophilic sites.",
      "hint": "Focus on the main heavy-atom sites and C=C \u03c0 bonds. Carbonyl and nitrile carbons, and carbons bonded to leaving groups, can accept electron pairs.",
      "explanation": "Label the electron-pair donor or acceptor shown; a formal charge alone is not the complete test.",
      "kind": "label"
    },
    {
      "id": "label-moderate-11",
      "graph": {
        "name": "Ester",
        "atoms": [
          {
            "id": "a0",
            "e": "C",
            "x": 100,
            "y": 220,
            "h": 3,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a1",
            "e": "C",
            "x": 160.6217782649107,
            "y": 185,
            "h": 2,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a2",
            "e": "C",
            "x": 221.2435565298214,
            "y": 220,
            "h": 2,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a3",
            "e": "C",
            "x": 281.8653347947321,
            "y": 185,
            "h": 0,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a4",
            "e": "O",
            "x": 281.8653347947321,
            "y": 115,
            "h": 0,
            "lp": 2,
            "charge": 0
          },
          {
            "id": "a5",
            "e": "O",
            "x": 342.4871130596428,
            "y": 220,
            "h": 0,
            "lp": 2,
            "charge": 0
          },
          {
            "id": "a6",
            "e": "C",
            "x": 403.1088913245535,
            "y": 185,
            "h": 3,
            "lp": 0,
            "charge": 0
          }
        ],
        "bonds": [
          {
            "id": "b0",
            "a": "a0",
            "b": "a1",
            "order": 1
          },
          {
            "id": "b1",
            "a": "a1",
            "b": "a2",
            "order": 1
          },
          {
            "id": "b2",
            "a": "a2",
            "b": "a3",
            "order": 1
          },
          {
            "id": "b3",
            "a": "a3",
            "b": "a4",
            "order": 2
          },
          {
            "id": "b4",
            "a": "a3",
            "b": "a5",
            "order": 1
          },
          {
            "id": "b5",
            "a": "a5",
            "b": "a6",
            "order": 1
          }
        ],
        "sites": {
          "a3": "Electrophilic",
          "a4": "Nucleophilic",
          "a5": "Nucleophilic"
        }
      },
      "sites": {
        "a3": "Electrophilic",
        "a4": "Nucleophilic",
        "a5": "Nucleophilic"
      },
      "prompt": "Label the main nucleophilic and electrophilic sites.",
      "hint": "Focus on the main heavy-atom sites and C=C \u03c0 bonds. Carbonyl and nitrile carbons, and carbons bonded to leaving groups, can accept electron pairs.",
      "explanation": "Nucleophilic sites donate electron pairs; electrophilic sites accept them. The labelled sites match these roles.",
      "kind": "label"
    },
    {
      "id": "label-moderate-7",
      "graph": {
        "name": "Alkyl I",
        "atoms": [
          {
            "id": "a0",
            "e": "C",
            "x": 100,
            "y": 220,
            "h": 3,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a1",
            "e": "C",
            "x": 160.6217782649107,
            "y": 185,
            "h": 2,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a2",
            "e": "C",
            "x": 221.2435565298214,
            "y": 220,
            "h": 2,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a3",
            "e": "C",
            "x": 281.8653347947321,
            "y": 185,
            "h": 2,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a4",
            "e": "I",
            "x": 342.4871130596428,
            "y": 220,
            "h": 0,
            "lp": 3,
            "charge": 0
          }
        ],
        "bonds": [
          {
            "id": "b0",
            "a": "a0",
            "b": "a1",
            "order": 1
          },
          {
            "id": "b1",
            "a": "a1",
            "b": "a2",
            "order": 1
          },
          {
            "id": "b2",
            "a": "a2",
            "b": "a3",
            "order": 1
          },
          {
            "id": "b3",
            "a": "a3",
            "b": "a4",
            "order": 1
          }
        ],
        "sites": {
          "a3": "Electrophilic"
        }
      },
      "sites": {
        "a3": "Electrophilic"
      },
      "prompt": "Label the main nucleophilic and electrophilic sites.",
      "hint": "Focus on the main heavy-atom sites and C=C \u03c0 bonds. Carbonyl and nitrile carbons, and carbons bonded to leaving groups, can accept electron pairs.",
      "explanation": "Nucleophilic sites donate electron pairs; electrophilic sites accept them. The labelled sites match these roles.",
      "kind": "label"
    },
    {
      "id": "pair-moderate-17",
      "graph": {
        "name": "Alkoxide",
        "atoms": [
          {
            "id": "a0",
            "e": "C",
            "x": 100,
            "y": 220,
            "h": 3,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a1",
            "e": "O",
            "x": 160.6217782649107,
            "y": 185,
            "h": 0,
            "lp": 3,
            "charge": -1
          }
        ],
        "bonds": [
          {
            "id": "b0",
            "a": "a0",
            "b": "a1",
            "order": 1
          }
        ],
        "sites": {
          "a1": "Nucleophilic"
        }
      },
      "secondGraph": {
        "name": "Ester",
        "atoms": [
          {
            "id": "a0",
            "e": "C",
            "x": 100,
            "y": 220,
            "h": 3,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a1",
            "e": "C",
            "x": 160.6217782649107,
            "y": 185,
            "h": 2,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a2",
            "e": "C",
            "x": 221.2435565298214,
            "y": 220,
            "h": 0,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a3",
            "e": "O",
            "x": 221.2435565298214,
            "y": 290,
            "h": 0,
            "lp": 2,
            "charge": 0
          },
          {
            "id": "a4",
            "e": "O",
            "x": 281.8653347947321,
            "y": 185,
            "h": 0,
            "lp": 2,
            "charge": 0
          },
          {
            "id": "a5",
            "e": "C",
            "x": 342.4871130596428,
            "y": 220,
            "h": 3,
            "lp": 0,
            "charge": 0
          }
        ],
        "bonds": [
          {
            "id": "b0",
            "a": "a0",
            "b": "a1",
            "order": 1
          },
          {
            "id": "b1",
            "a": "a1",
            "b": "a2",
            "order": 1
          },
          {
            "id": "b2",
            "a": "a2",
            "b": "a3",
            "order": 2
          },
          {
            "id": "b3",
            "a": "a2",
            "b": "a4",
            "order": 1
          },
          {
            "id": "b4",
            "a": "a4",
            "b": "a5",
            "order": 1
          }
        ],
        "sites": {
          "a2": "Electrophilic",
          "a3": "Nucleophilic",
          "a4": "Nucleophilic"
        }
      },
      "sites": {
        "left:a1": "Nucleophilic",
        "right:a2": "Electrophilic"
      },
      "prompt": "Select an electron donor on the left and an acceptor on the right.",
      "hint": "The donor supplies an electron pair. The acceptor is an electron-poor atom.",
      "explanation": "The selected nucleophilic site donates an electron pair to the selected electrophilic site.",
      "kind": "pair"
    },
    {
      "id": "classify-moderate-2",
      "graph": {
        "name": "Cyclic amine",
        "atoms": [
          {
            "id": "a0",
            "e": "N",
            "x": 220,
            "y": 130,
            "h": 1,
            "lp": 1,
            "charge": 0
          },
          {
            "id": "a1",
            "e": "C",
            "x": 280.62177826491074,
            "y": 165,
            "h": 2,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a2",
            "e": "C",
            "x": 280.62177826491074,
            "y": 235,
            "h": 2,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a3",
            "e": "C",
            "x": 220,
            "y": 270,
            "h": 2,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a4",
            "e": "C",
            "x": 159.37822173508928,
            "y": 235.00000000000003,
            "h": 2,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a5",
            "e": "C",
            "x": 159.37822173508928,
            "y": 165,
            "h": 2,
            "lp": 0,
            "charge": 0
          }
        ],
        "bonds": [
          {
            "id": "b0",
            "a": "a0",
            "b": "a1",
            "order": 1
          },
          {
            "id": "b1",
            "a": "a1",
            "b": "a2",
            "order": 1
          },
          {
            "id": "b2",
            "a": "a2",
            "b": "a3",
            "order": 1
          },
          {
            "id": "b3",
            "a": "a3",
            "b": "a4",
            "order": 1
          },
          {
            "id": "b4",
            "a": "a4",
            "b": "a5",
            "order": 1
          },
          {
            "id": "b5",
            "a": "a5",
            "b": "a0",
            "order": 1
          }
        ],
        "sites": {
          "a0": "Nucleophilic"
        }
      },
      "marked": "a0",
      "answer": "Nucleophilic",
      "prompt": "Classify the marked site.",
      "hint": "Ask whether this site can donate an electron pair, accept one, or neither.",
      "explanation": "Nitrogen can donate a lone pair to an electrophile.",
      "kind": "classify"
    },
    {
      "id": "label-moderate-9",
      "graph": {
        "name": "Ketone",
        "atoms": [
          {
            "id": "a0",
            "e": "C",
            "x": 100,
            "y": 220,
            "h": 3,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a1",
            "e": "C",
            "x": 160.6217782649107,
            "y": 185,
            "h": 0,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a2",
            "e": "C",
            "x": 221.2435565298214,
            "y": 220,
            "h": 2,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a3",
            "e": "C",
            "x": 281.8653347947321,
            "y": 185,
            "h": 2,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a4",
            "e": "C",
            "x": 342.4871130596428,
            "y": 220,
            "h": 3,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a5",
            "e": "O",
            "x": 160.62177826491066,
            "y": 115,
            "h": 0,
            "lp": 2,
            "charge": 0
          }
        ],
        "bonds": [
          {
            "id": "b0",
            "a": "a0",
            "b": "a1",
            "order": 1
          },
          {
            "id": "b1",
            "a": "a1",
            "b": "a2",
            "order": 1
          },
          {
            "id": "b2",
            "a": "a2",
            "b": "a3",
            "order": 1
          },
          {
            "id": "b3",
            "a": "a3",
            "b": "a4",
            "order": 1
          },
          {
            "id": "b4",
            "a": "a1",
            "b": "a5",
            "order": 2
          }
        ],
        "sites": {
          "a1": "Electrophilic",
          "a5": "Nucleophilic"
        }
      },
      "sites": {
        "a1": "Electrophilic",
        "a5": "Nucleophilic"
      },
      "prompt": "Label the main nucleophilic and electrophilic sites.",
      "hint": "Focus on the main heavy-atom sites and C=C \u03c0 bonds. Carbonyl and nitrile carbons, and carbons bonded to leaving groups, can accept electron pairs.",
      "explanation": "Nucleophilic sites donate electron pairs; electrophilic sites accept them. The labelled sites match these roles.",
      "kind": "label"
    },
    {
      "id": "label-moderate-19",
      "graph": {
        "name": "Nitrile",
        "atoms": [
          {
            "id": "a0",
            "e": "C",
            "x": 100,
            "y": 220,
            "h": 3,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a1",
            "e": "C",
            "x": 160.6217782649107,
            "y": 185,
            "h": 2,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a2",
            "e": "C",
            "x": 221.2435565298214,
            "y": 220,
            "h": 2,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a3",
            "e": "C",
            "x": 281.8653347947321,
            "y": 185,
            "h": 0,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a4",
            "e": "N",
            "x": 342.48711305964287,
            "y": 150,
            "h": 0,
            "lp": 1,
            "charge": 0
          }
        ],
        "bonds": [
          {
            "id": "b0",
            "a": "a0",
            "b": "a1",
            "order": 1
          },
          {
            "id": "b1",
            "a": "a1",
            "b": "a2",
            "order": 1
          },
          {
            "id": "b2",
            "a": "a2",
            "b": "a3",
            "order": 1
          },
          {
            "id": "b3",
            "a": "a3",
            "b": "a4",
            "order": 3
          }
        ],
        "sites": {
          "a3": "Electrophilic",
          "a4": "Nucleophilic"
        }
      },
      "sites": {
        "a3": "Electrophilic",
        "a4": "Nucleophilic"
      },
      "prompt": "Label the main nucleophilic and electrophilic sites.",
      "hint": "Focus on the main heavy-atom sites and C=C \u03c0 bonds. Carbonyl and nitrile carbons, and carbons bonded to leaving groups, can accept electron pairs.",
      "explanation": "Nucleophilic sites donate electron pairs; electrophilic sites accept them. The labelled sites match these roles.",
      "kind": "label"
    },
    {
      "id": "classify-moderate-16",
      "graph": {
        "name": "Electron donor",
        "atoms": [
          {
            "id": "a0",
            "e": "C",
            "h": 2,
            "lp": 1,
            "charge": -1,
            "x": 340.0,
            "y": 200.0
          },
          {
            "id": "a1",
            "e": "C",
            "h": 1,
            "lp": 0,
            "charge": 0,
            "x": 270.0,
            "y": 200.0
          },
          {
            "id": "a2",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 235.0,
            "y": 260.62178
          },
          {
            "id": "a3",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 165.0,
            "y": 260.62178
          },
          {
            "id": "a4",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 130.0,
            "y": 200.0
          },
          {
            "id": "a5",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 165.0,
            "y": 139.37822
          },
          {
            "id": "a6",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 235.0,
            "y": 139.37822
          }
        ],
        "bonds": [
          {
            "id": "b0",
            "a": "a0",
            "b": "a1",
            "order": 1
          },
          {
            "id": "b1",
            "a": "a1",
            "b": "a2",
            "order": 1
          },
          {
            "id": "b2",
            "a": "a2",
            "b": "a3",
            "order": 1
          },
          {
            "id": "b3",
            "a": "a3",
            "b": "a4",
            "order": 1
          },
          {
            "id": "b4",
            "a": "a4",
            "b": "a5",
            "order": 1
          },
          {
            "id": "b5",
            "a": "a5",
            "b": "a6",
            "order": 1
          },
          {
            "id": "b6",
            "a": "a6",
            "b": "a1",
            "order": 1
          }
        ],
        "sites": {
          "a0": "Nucleophilic"
        }
      },
      "marked": "a0",
      "answer": "Nucleophilic",
      "prompt": "Classify the marked site.",
      "hint": "Ask whether this site can donate an electron pair, accept one, or neither.",
      "explanation": "This site has an available lone pair to donate.",
      "kind": "classify"
    },
    {
      "id": "pair-moderate-3",
      "graph": {
        "name": "Electron donor",
        "atoms": [
          {
            "id": "a0",
            "e": "C",
            "h": 0,
            "lp": 1,
            "charge": -1,
            "x": 255.0,
            "y": 200.0
          },
          {
            "id": "a1",
            "e": "N",
            "h": 0,
            "lp": 1,
            "charge": 0,
            "x": 185.0,
            "y": 200.0
          }
        ],
        "bonds": [
          {
            "id": "b0",
            "a": "a0",
            "b": "a1",
            "order": 3
          }
        ],
        "sites": {
          "a0": "Nucleophilic"
        }
      },
      "secondGraph": {
        "name": "Electron acceptor",
        "atoms": [
          {
            "id": "a0",
            "e": "O",
            "h": 0,
            "lp": 2,
            "charge": 0,
            "x": 115.78432,
            "y": 219.33678
          },
          {
            "id": "a1",
            "e": "C",
            "h": 1,
            "lp": 0,
            "charge": 0,
            "x": 166.74305,
            "y": 171.34503
          },
          {
            "id": "a2",
            "e": "C",
            "h": 1,
            "lp": 0,
            "charge": 0,
            "x": 233.78449,
            "y": 191.48072
          },
          {
            "id": "a3",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 301.91192,
            "y": 175.39801
          },
          {
            "id": "a4",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 281.77623,
            "y": 242.43945
          }
        ],
        "bonds": [
          {
            "id": "b0",
            "a": "a0",
            "b": "a1",
            "order": 2
          },
          {
            "id": "b1",
            "a": "a1",
            "b": "a2",
            "order": 1
          },
          {
            "id": "b2",
            "a": "a2",
            "b": "a3",
            "order": 1
          },
          {
            "id": "b3",
            "a": "a3",
            "b": "a4",
            "order": 1
          },
          {
            "id": "b4",
            "a": "a4",
            "b": "a2",
            "order": 1
          }
        ],
        "sites": {
          "a1": "Electrophilic"
        }
      },
      "sites": {
        "left:a0": "Nucleophilic",
        "right:a1": "Electrophilic"
      },
      "prompt": "Select an electron donor on the left and an acceptor on the right.",
      "hint": "The donor supplies an electron pair. The acceptor is an electron-poor atom.",
      "explanation": "The donor supplies its available lone pair; the marked carbon in the other molecule can accept an electron pair.",
      "kind": "pair"
    },
    {
      "id": "label-moderate-3",
      "graph": {
        "name": "Nitrile",
        "atoms": [
          {
            "id": "a0",
            "e": "C",
            "x": 100,
            "y": 220,
            "h": 3,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a1",
            "e": "C",
            "x": 160.6217782649107,
            "y": 185,
            "h": 2,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a2",
            "e": "C",
            "x": 221.2435565298214,
            "y": 220,
            "h": 0,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a3",
            "e": "N",
            "x": 281.8653347947321,
            "y": 255,
            "h": 0,
            "lp": 1,
            "charge": 0
          }
        ],
        "bonds": [
          {
            "id": "b0",
            "a": "a0",
            "b": "a1",
            "order": 1
          },
          {
            "id": "b1",
            "a": "a1",
            "b": "a2",
            "order": 1
          },
          {
            "id": "b2",
            "a": "a2",
            "b": "a3",
            "order": 3
          }
        ],
        "sites": {
          "a2": "Electrophilic",
          "a3": "Nucleophilic"
        }
      },
      "sites": {
        "a2": "Electrophilic",
        "a3": "Nucleophilic"
      },
      "prompt": "Label the main nucleophilic and electrophilic sites.",
      "hint": "Focus on the main heavy-atom sites and C=C \u03c0 bonds. Carbonyl and nitrile carbons, and carbons bonded to leaving groups, can accept electron pairs.",
      "explanation": "Nucleophilic sites donate electron pairs; electrophilic sites accept them. The labelled sites match these roles.",
      "kind": "label"
    },
    {
      "id": "label-moderate-20",
      "graph": {
        "name": "Primary amine",
        "atoms": [
          {
            "id": "a0",
            "e": "C",
            "x": 100,
            "y": 220,
            "h": 3,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a1",
            "e": "C",
            "x": 160.6217782649107,
            "y": 185,
            "h": 2,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a2",
            "e": "C",
            "x": 221.2435565298214,
            "y": 220,
            "h": 2,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a3",
            "e": "C",
            "x": 281.8653347947321,
            "y": 185,
            "h": 2,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a4",
            "e": "N",
            "x": 342.4871130596428,
            "y": 220,
            "h": 2,
            "lp": 1,
            "charge": 0
          }
        ],
        "bonds": [
          {
            "id": "b0",
            "a": "a0",
            "b": "a1",
            "order": 1
          },
          {
            "id": "b1",
            "a": "a1",
            "b": "a2",
            "order": 1
          },
          {
            "id": "b2",
            "a": "a2",
            "b": "a3",
            "order": 1
          },
          {
            "id": "b3",
            "a": "a3",
            "b": "a4",
            "order": 1
          }
        ],
        "sites": {
          "a4": "Nucleophilic"
        }
      },
      "sites": {
        "a4": "Nucleophilic"
      },
      "prompt": "Label the main nucleophilic and electrophilic sites.",
      "hint": "Focus on the main heavy-atom sites and C=C \u03c0 bonds. Carbonyl and nitrile carbons, and carbons bonded to leaving groups, can accept electron pairs.",
      "explanation": "Nucleophilic sites donate electron pairs; electrophilic sites accept them. The labelled sites match these roles.",
      "kind": "label"
    },
    {
      "id": "pair-moderate-19",
      "graph": {
        "name": "Electron donor",
        "atoms": [
          {
            "id": "a0",
            "e": "N",
            "h": 2,
            "lp": 1,
            "charge": 0,
            "x": 340.0,
            "y": 200.0
          },
          {
            "id": "a1",
            "e": "C",
            "h": 1,
            "lp": 0,
            "charge": 0,
            "x": 270.0,
            "y": 200.0
          },
          {
            "id": "a2",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 235.0,
            "y": 260.62178
          },
          {
            "id": "a3",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 165.0,
            "y": 260.62178
          },
          {
            "id": "a4",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 130.0,
            "y": 200.0
          },
          {
            "id": "a5",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 165.0,
            "y": 139.37822
          },
          {
            "id": "a6",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 235.0,
            "y": 139.37822
          }
        ],
        "bonds": [
          {
            "id": "b0",
            "a": "a0",
            "b": "a1",
            "order": 1
          },
          {
            "id": "b1",
            "a": "a1",
            "b": "a2",
            "order": 1
          },
          {
            "id": "b2",
            "a": "a2",
            "b": "a3",
            "order": 1
          },
          {
            "id": "b3",
            "a": "a3",
            "b": "a4",
            "order": 1
          },
          {
            "id": "b4",
            "a": "a4",
            "b": "a5",
            "order": 1
          },
          {
            "id": "b5",
            "a": "a5",
            "b": "a6",
            "order": 1
          },
          {
            "id": "b6",
            "a": "a6",
            "b": "a1",
            "order": 1
          }
        ],
        "sites": {
          "a0": "Nucleophilic"
        }
      },
      "secondGraph": {
        "name": "Electron acceptor",
        "atoms": [
          {
            "id": "a0",
            "e": "O",
            "h": 0,
            "lp": 2,
            "charge": 0,
            "x": 298.54059,
            "y": 139.37822
          },
          {
            "id": "a1",
            "e": "C",
            "h": 0,
            "lp": 0,
            "charge": 0,
            "x": 263.54059,
            "y": 200.0
          },
          {
            "id": "a2",
            "e": "Cl",
            "h": 0,
            "lp": 3,
            "charge": 0,
            "x": 298.54059,
            "y": 260.62178
          },
          {
            "id": "a3",
            "e": "C",
            "h": 1,
            "lp": 0,
            "charge": 0,
            "x": 193.54059,
            "y": 200.0
          },
          {
            "id": "a4",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 132.91881,
            "y": 235.0
          },
          {
            "id": "a5",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 132.91881,
            "y": 165.0
          }
        ],
        "bonds": [
          {
            "id": "b0",
            "a": "a0",
            "b": "a1",
            "order": 2
          },
          {
            "id": "b1",
            "a": "a1",
            "b": "a2",
            "order": 1
          },
          {
            "id": "b2",
            "a": "a1",
            "b": "a3",
            "order": 1
          },
          {
            "id": "b3",
            "a": "a3",
            "b": "a4",
            "order": 1
          },
          {
            "id": "b4",
            "a": "a4",
            "b": "a5",
            "order": 1
          },
          {
            "id": "b5",
            "a": "a5",
            "b": "a3",
            "order": 1
          }
        ],
        "sites": {
          "a1": "Electrophilic"
        }
      },
      "sites": {
        "left:a0": "Nucleophilic",
        "right:a1": "Electrophilic"
      },
      "prompt": "Select an electron donor on the left and an acceptor on the right.",
      "hint": "The donor supplies an electron pair. The acceptor is an electron-poor atom.",
      "explanation": "The donor supplies its available lone pair; the marked carbon in the other molecule can accept an electron pair.",
      "kind": "pair"
    },
    {
      "id": "pair-moderate-9",
      "graph": {
        "name": "Alkoxide",
        "atoms": [
          {
            "id": "a0",
            "e": "C",
            "x": 100,
            "y": 220,
            "h": 3,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a1",
            "e": "C",
            "x": 160.6217782649107,
            "y": 185,
            "h": 2,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a2",
            "e": "C",
            "x": 221.2435565298214,
            "y": 220,
            "h": 2,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a3",
            "e": "O",
            "x": 281.8653347947321,
            "y": 185,
            "h": 0,
            "lp": 3,
            "charge": -1
          }
        ],
        "bonds": [
          {
            "id": "b0",
            "a": "a0",
            "b": "a1",
            "order": 1
          },
          {
            "id": "b1",
            "a": "a1",
            "b": "a2",
            "order": 1
          },
          {
            "id": "b2",
            "a": "a2",
            "b": "a3",
            "order": 1
          }
        ],
        "sites": {
          "a3": "Nucleophilic"
        }
      },
      "secondGraph": {
        "name": "Ester",
        "atoms": [
          {
            "id": "a0",
            "e": "C",
            "x": 100,
            "y": 220,
            "h": 3,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a1",
            "e": "C",
            "x": 160.6217782649107,
            "y": 185,
            "h": 2,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a2",
            "e": "C",
            "x": 221.2435565298214,
            "y": 220,
            "h": 0,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a3",
            "e": "O",
            "x": 221.2435565298214,
            "y": 290,
            "h": 0,
            "lp": 2,
            "charge": 0
          },
          {
            "id": "a4",
            "e": "O",
            "x": 281.8653347947321,
            "y": 185,
            "h": 0,
            "lp": 2,
            "charge": 0
          },
          {
            "id": "a5",
            "e": "C",
            "x": 342.4871130596428,
            "y": 220,
            "h": 3,
            "lp": 0,
            "charge": 0
          }
        ],
        "bonds": [
          {
            "id": "b0",
            "a": "a0",
            "b": "a1",
            "order": 1
          },
          {
            "id": "b1",
            "a": "a1",
            "b": "a2",
            "order": 1
          },
          {
            "id": "b2",
            "a": "a2",
            "b": "a3",
            "order": 2
          },
          {
            "id": "b3",
            "a": "a2",
            "b": "a4",
            "order": 1
          },
          {
            "id": "b4",
            "a": "a4",
            "b": "a5",
            "order": 1
          }
        ],
        "sites": {
          "a2": "Electrophilic",
          "a3": "Nucleophilic",
          "a4": "Nucleophilic"
        }
      },
      "sites": {
        "left:a3": "Nucleophilic",
        "right:a2": "Electrophilic"
      },
      "prompt": "Select an electron donor on the left and an acceptor on the right.",
      "hint": "The donor supplies an electron pair. The acceptor is an electron-poor atom.",
      "explanation": "The alkoxide oxygen donates a lone pair to the electrophilic carbonyl carbon. The question identifies the donor and acceptor for the initial nucleophilic addition.",
      "kind": "pair"
    },
    {
      "id": "classify-moderate-17",
      "graph": {
        "name": "Aldehyde",
        "atoms": [
          {
            "id": "a0",
            "e": "C",
            "x": 100,
            "y": 220,
            "h": 3,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a1",
            "e": "C",
            "x": 160.6217782649107,
            "y": 185,
            "h": 2,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a2",
            "e": "C",
            "x": 221.2435565298214,
            "y": 220,
            "h": 2,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a3",
            "e": "C",
            "x": 281.8653347947321,
            "y": 185,
            "h": 1,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a4",
            "e": "O",
            "x": 281.8653347947321,
            "y": 115,
            "h": 0,
            "lp": 2,
            "charge": 0
          }
        ],
        "bonds": [
          {
            "id": "b0",
            "a": "a0",
            "b": "a1",
            "order": 1
          },
          {
            "id": "b1",
            "a": "a1",
            "b": "a2",
            "order": 1
          },
          {
            "id": "b2",
            "a": "a2",
            "b": "a3",
            "order": 1
          },
          {
            "id": "b3",
            "a": "a3",
            "b": "a4",
            "order": 2
          }
        ],
        "sites": {
          "a3": "Electrophilic",
          "a4": "Nucleophilic"
        }
      },
      "marked": "a3",
      "answer": "Electrophilic",
      "prompt": "Classify the marked site.",
      "hint": "Ask whether this site can donate an electron pair, accept one, or neither.",
      "explanation": "The C=O bond is polarised toward oxygen, making the carbonyl carbon electrophilic.",
      "kind": "classify"
    },
    {
      "id": "classify-moderate-7",
      "graph": {
        "name": "Alkyl I",
        "atoms": [
          {
            "id": "a0",
            "e": "C",
            "x": 100,
            "y": 220,
            "h": 3,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a1",
            "e": "C",
            "x": 160.6217782649107,
            "y": 185,
            "h": 2,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a2",
            "e": "C",
            "x": 221.2435565298214,
            "y": 220,
            "h": 2,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a3",
            "e": "C",
            "x": 281.8653347947321,
            "y": 185,
            "h": 2,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a4",
            "e": "I",
            "x": 342.4871130596428,
            "y": 220,
            "h": 0,
            "lp": 3,
            "charge": 0
          }
        ],
        "bonds": [
          {
            "id": "b0",
            "a": "a0",
            "b": "a1",
            "order": 1
          },
          {
            "id": "b1",
            "a": "a1",
            "b": "a2",
            "order": 1
          },
          {
            "id": "b2",
            "a": "a2",
            "b": "a3",
            "order": 1
          },
          {
            "id": "b3",
            "a": "a3",
            "b": "a4",
            "order": 1
          }
        ],
        "sites": {
          "a3": "Electrophilic"
        }
      },
      "marked": "a3",
      "answer": "Electrophilic",
      "prompt": "Classify the marked site.",
      "hint": "Ask whether this site can donate an electron pair, accept one, or neither.",
      "explanation": "The carbon attached to the halogen is an electrophilic site; the halogen can leave when a nucleophile bonds to that carbon.",
      "kind": "classify"
    },
    {
      "id": "label-moderate-1",
      "graph": {
        "name": "Ester",
        "atoms": [
          {
            "id": "a0",
            "e": "C",
            "x": 100,
            "y": 220,
            "h": 3,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a1",
            "e": "C",
            "x": 160.6217782649107,
            "y": 185,
            "h": 2,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a2",
            "e": "C",
            "x": 221.2435565298214,
            "y": 220,
            "h": 0,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a3",
            "e": "O",
            "x": 221.2435565298214,
            "y": 290,
            "h": 0,
            "lp": 2,
            "charge": 0
          },
          {
            "id": "a4",
            "e": "O",
            "x": 281.8653347947321,
            "y": 185,
            "h": 0,
            "lp": 2,
            "charge": 0
          },
          {
            "id": "a5",
            "e": "C",
            "x": 342.4871130596428,
            "y": 220,
            "h": 3,
            "lp": 0,
            "charge": 0
          }
        ],
        "bonds": [
          {
            "id": "b0",
            "a": "a0",
            "b": "a1",
            "order": 1
          },
          {
            "id": "b1",
            "a": "a1",
            "b": "a2",
            "order": 1
          },
          {
            "id": "b2",
            "a": "a2",
            "b": "a3",
            "order": 2
          },
          {
            "id": "b3",
            "a": "a2",
            "b": "a4",
            "order": 1
          },
          {
            "id": "b4",
            "a": "a4",
            "b": "a5",
            "order": 1
          }
        ],
        "sites": {
          "a2": "Electrophilic",
          "a3": "Nucleophilic",
          "a4": "Nucleophilic"
        }
      },
      "sites": {
        "a2": "Electrophilic",
        "a3": "Nucleophilic",
        "a4": "Nucleophilic"
      },
      "prompt": "Label the main nucleophilic and electrophilic sites.",
      "hint": "Focus on the main heavy-atom sites and C=C \u03c0 bonds. Carbonyl and nitrile carbons, and carbons bonded to leaving groups, can accept electron pairs.",
      "explanation": "Nucleophilic sites donate electron pairs; electrophilic sites accept them. The labelled sites match these roles.",
      "kind": "label"
    },
    {
      "id": "classify-moderate-4",
      "graph": {
        "name": "Lactone",
        "atoms": [
          {
            "id": "a0",
            "e": "O",
            "x": 220,
            "y": 130,
            "h": 0,
            "lp": 2,
            "charge": 0
          },
          {
            "id": "a1",
            "e": "C",
            "x": 280.62177826491074,
            "y": 165,
            "h": 0,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a2",
            "e": "C",
            "x": 280.62177826491074,
            "y": 235,
            "h": 2,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a3",
            "e": "C",
            "x": 220,
            "y": 270,
            "h": 2,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a4",
            "e": "C",
            "x": 159.37822173508928,
            "y": 235.00000000000003,
            "h": 2,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a5",
            "e": "C",
            "x": 159.37822173508928,
            "y": 165,
            "h": 2,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a6",
            "e": "O",
            "x": 341.24355652982143,
            "y": 130.00000000000003,
            "h": 0,
            "lp": 2,
            "charge": 0
          }
        ],
        "bonds": [
          {
            "id": "b0",
            "a": "a0",
            "b": "a1",
            "order": 1
          },
          {
            "id": "b1",
            "a": "a1",
            "b": "a2",
            "order": 1
          },
          {
            "id": "b2",
            "a": "a2",
            "b": "a3",
            "order": 1
          },
          {
            "id": "b3",
            "a": "a3",
            "b": "a4",
            "order": 1
          },
          {
            "id": "b4",
            "a": "a4",
            "b": "a5",
            "order": 1
          },
          {
            "id": "b5",
            "a": "a5",
            "b": "a0",
            "order": 1
          },
          {
            "id": "b6",
            "a": "a1",
            "b": "a6",
            "order": 2
          }
        ],
        "sites": {
          "a0": "Nucleophilic",
          "a1": "Electrophilic",
          "a6": "Nucleophilic"
        }
      },
      "marked": "a0",
      "answer": "Nucleophilic",
      "prompt": "Classify the marked site.",
      "hint": "Ask whether this site can donate an electron pair, accept one, or neither.",
      "explanation": "Oxygen can donate a lone pair to an electrophile.",
      "kind": "classify"
    },
    {
      "id": "classify-moderate-10",
      "graph": {
        "name": "Alkane",
        "atoms": [
          {
            "id": "a0",
            "e": "C",
            "x": 100,
            "y": 220,
            "h": 3,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a1",
            "e": "C",
            "x": 160.6217782649107,
            "y": 185,
            "h": 2,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a2",
            "e": "C",
            "x": 221.2435565298214,
            "y": 220,
            "h": 2,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a3",
            "e": "C",
            "x": 281.8653347947321,
            "y": 185,
            "h": 2,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a4",
            "e": "C",
            "x": 342.4871130596428,
            "y": 220,
            "h": 2,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a5",
            "e": "C",
            "x": 403.1088913245535,
            "y": 185,
            "h": 3,
            "lp": 0,
            "charge": 0
          }
        ],
        "bonds": [
          {
            "id": "b0",
            "a": "a0",
            "b": "a1",
            "order": 1
          },
          {
            "id": "b1",
            "a": "a1",
            "b": "a2",
            "order": 1
          },
          {
            "id": "b2",
            "a": "a2",
            "b": "a3",
            "order": 1
          },
          {
            "id": "b3",
            "a": "a3",
            "b": "a4",
            "order": 1
          },
          {
            "id": "b4",
            "a": "a4",
            "b": "a5",
            "order": 1
          }
        ],
        "sites": {}
      },
      "marked": "a3",
      "answer": "Neither",
      "prompt": "Classify the marked site.",
      "hint": "Ask whether this site can donate an electron pair, accept one, or neither.",
      "explanation": "This saturated carbon is neither a typical electron-pair donor nor acceptor in introductory polar mechanisms.",
      "kind": "classify"
    },
    {
      "id": "classify-moderate-11",
      "graph": {
        "name": "Ester",
        "atoms": [
          {
            "id": "a0",
            "e": "C",
            "x": 100,
            "y": 220,
            "h": 3,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a1",
            "e": "C",
            "x": 160.6217782649107,
            "y": 185,
            "h": 2,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a2",
            "e": "C",
            "x": 221.2435565298214,
            "y": 220,
            "h": 2,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a3",
            "e": "C",
            "x": 281.8653347947321,
            "y": 185,
            "h": 0,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a4",
            "e": "O",
            "x": 281.8653347947321,
            "y": 115,
            "h": 0,
            "lp": 2,
            "charge": 0
          },
          {
            "id": "a5",
            "e": "O",
            "x": 342.4871130596428,
            "y": 220,
            "h": 0,
            "lp": 2,
            "charge": 0
          },
          {
            "id": "a6",
            "e": "C",
            "x": 403.1088913245535,
            "y": 185,
            "h": 3,
            "lp": 0,
            "charge": 0
          }
        ],
        "bonds": [
          {
            "id": "b0",
            "a": "a0",
            "b": "a1",
            "order": 1
          },
          {
            "id": "b1",
            "a": "a1",
            "b": "a2",
            "order": 1
          },
          {
            "id": "b2",
            "a": "a2",
            "b": "a3",
            "order": 1
          },
          {
            "id": "b3",
            "a": "a3",
            "b": "a4",
            "order": 2
          },
          {
            "id": "b4",
            "a": "a3",
            "b": "a5",
            "order": 1
          },
          {
            "id": "b5",
            "a": "a5",
            "b": "a6",
            "order": 1
          }
        ],
        "sites": {
          "a3": "Electrophilic",
          "a4": "Nucleophilic",
          "a5": "Nucleophilic"
        }
      },
      "marked": "a3",
      "answer": "Electrophilic",
      "prompt": "Classify the marked site.",
      "hint": "Ask whether this site can donate an electron pair, accept one, or neither.",
      "explanation": "The C=O bond is polarised toward oxygen, making the carbonyl carbon electrophilic.",
      "kind": "classify"
    },
    {
      "id": "label-moderate-13",
      "graph": {
        "name": "Alkene",
        "atoms": [
          {
            "id": "a0",
            "e": "C",
            "x": 100,
            "y": 220,
            "h": 2,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a1",
            "e": "C",
            "x": 160.6217782649107,
            "y": 185,
            "h": 1,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a2",
            "e": "C",
            "x": 221.2435565298214,
            "y": 220,
            "h": 2,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a3",
            "e": "C",
            "x": 281.8653347947321,
            "y": 185,
            "h": 2,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a4",
            "e": "C",
            "x": 342.4871130596428,
            "y": 220,
            "h": 3,
            "lp": 0,
            "charge": 0
          }
        ],
        "bonds": [
          {
            "id": "b0",
            "a": "a0",
            "b": "a1",
            "order": 2
          },
          {
            "id": "b1",
            "a": "a1",
            "b": "a2",
            "order": 1
          },
          {
            "id": "b2",
            "a": "a2",
            "b": "a3",
            "order": 1
          },
          {
            "id": "b3",
            "a": "a3",
            "b": "a4",
            "order": 1
          }
        ],
        "sites": {
          "b0": "Nucleophilic"
        }
      },
      "sites": {
        "b0": "Nucleophilic"
      },
      "prompt": "Label the main nucleophilic and electrophilic sites.",
      "hint": "Focus on the main heavy-atom sites and C=C \u03c0 bonds. Carbonyl and nitrile carbons, and carbons bonded to leaving groups, can accept electron pairs.",
      "explanation": "Nucleophilic sites donate electron pairs; electrophilic sites accept them. The labelled sites match these roles.",
      "kind": "label"
    },
    {
      "id": "classify-moderate-13",
      "graph": {
        "name": "Alkene",
        "atoms": [
          {
            "id": "a0",
            "e": "C",
            "x": 100,
            "y": 220,
            "h": 2,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a1",
            "e": "C",
            "x": 160.6217782649107,
            "y": 185,
            "h": 1,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a2",
            "e": "C",
            "x": 221.2435565298214,
            "y": 220,
            "h": 2,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a3",
            "e": "C",
            "x": 281.8653347947321,
            "y": 185,
            "h": 2,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a4",
            "e": "C",
            "x": 342.4871130596428,
            "y": 220,
            "h": 3,
            "lp": 0,
            "charge": 0
          }
        ],
        "bonds": [
          {
            "id": "b0",
            "a": "a0",
            "b": "a1",
            "order": 2
          },
          {
            "id": "b1",
            "a": "a1",
            "b": "a2",
            "order": 1
          },
          {
            "id": "b2",
            "a": "a2",
            "b": "a3",
            "order": 1
          },
          {
            "id": "b3",
            "a": "a3",
            "b": "a4",
            "order": 1
          }
        ],
        "sites": {
          "b0": "Nucleophilic"
        }
      },
      "marked": "b0",
      "answer": "Nucleophilic",
      "prompt": "Classify the marked site.",
      "hint": "Ask whether this site can donate an electron pair, accept one, or neither.",
      "explanation": "The C=C \u03c0 bond can donate an electron pair to an electrophile.",
      "kind": "classify"
    },
    {
      "id": "classify-moderate-12",
      "graph": {
        "name": "Ether",
        "atoms": [
          {
            "id": "a0",
            "e": "C",
            "x": 100,
            "y": 220,
            "h": 3,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a1",
            "e": "C",
            "x": 160.6217782649107,
            "y": 185,
            "h": 2,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a2",
            "e": "C",
            "x": 221.2435565298214,
            "y": 220,
            "h": 2,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a3",
            "e": "C",
            "x": 281.8653347947321,
            "y": 185,
            "h": 2,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a4",
            "e": "O",
            "x": 342.4871130596428,
            "y": 220,
            "h": 0,
            "lp": 2,
            "charge": 0
          },
          {
            "id": "a5",
            "e": "C",
            "x": 403.1088913245535,
            "y": 185,
            "h": 3,
            "lp": 0,
            "charge": 0
          }
        ],
        "bonds": [
          {
            "id": "b0",
            "a": "a0",
            "b": "a1",
            "order": 1
          },
          {
            "id": "b1",
            "a": "a1",
            "b": "a2",
            "order": 1
          },
          {
            "id": "b2",
            "a": "a2",
            "b": "a3",
            "order": 1
          },
          {
            "id": "b3",
            "a": "a3",
            "b": "a4",
            "order": 1
          },
          {
            "id": "b4",
            "a": "a4",
            "b": "a5",
            "order": 1
          }
        ],
        "sites": {
          "a4": "Nucleophilic"
        }
      },
      "marked": "a4",
      "answer": "Nucleophilic",
      "prompt": "Classify the marked site.",
      "hint": "Ask whether this site can donate an electron pair, accept one, or neither.",
      "explanation": "Oxygen can donate a lone pair to an electrophile.",
      "kind": "classify"
    },
    {
      "id": "label-moderate-18",
      "graph": {
        "name": "Cyclic amine",
        "atoms": [
          {
            "id": "a0",
            "e": "N",
            "x": 220,
            "y": 140.45444341535722,
            "h": 1,
            "lp": 1,
            "charge": 0
          },
          {
            "id": "a1",
            "e": "C",
            "x": 276.6311896062463,
            "y": 181.59941107583032,
            "h": 2,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a2",
            "e": "C",
            "x": 255,
            "y": 248.17336721649107,
            "h": 2,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a3",
            "e": "C",
            "x": 185,
            "y": 248.17336721649107,
            "h": 2,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a4",
            "e": "C",
            "x": 163.36881039375368,
            "y": 181.59941107583035,
            "h": 2,
            "lp": 0,
            "charge": 0
          }
        ],
        "bonds": [
          {
            "id": "b0",
            "a": "a0",
            "b": "a1",
            "order": 1
          },
          {
            "id": "b1",
            "a": "a1",
            "b": "a2",
            "order": 1
          },
          {
            "id": "b2",
            "a": "a2",
            "b": "a3",
            "order": 1
          },
          {
            "id": "b3",
            "a": "a3",
            "b": "a4",
            "order": 1
          },
          {
            "id": "b4",
            "a": "a4",
            "b": "a0",
            "order": 1
          }
        ],
        "sites": {
          "a0": "Nucleophilic"
        }
      },
      "sites": {
        "a0": "Nucleophilic"
      },
      "prompt": "Label the main nucleophilic and electrophilic sites.",
      "hint": "Focus on the main heavy-atom sites and C=C \u03c0 bonds. Carbonyl and nitrile carbons, and carbons bonded to leaving groups, can accept electron pairs.",
      "explanation": "Nucleophilic sites donate electron pairs; electrophilic sites accept them. The labelled sites match these roles.",
      "kind": "label"
    },
    {
      "id": "pair-moderate-10",
      "graph": {
        "name": "Electron donor",
        "atoms": [
          {
            "id": "a0",
            "e": "N",
            "h": 2,
            "lp": 1,
            "charge": 0,
            "x": 316.99485,
            "y": 200.0
          },
          {
            "id": "a1",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 256.37307,
            "y": 235.0
          },
          {
            "id": "a2",
            "e": "C",
            "h": 1,
            "lp": 0,
            "charge": 0,
            "x": 195.75129,
            "y": 200.0
          },
          {
            "id": "a3",
            "e": "C",
            "h": 3,
            "lp": 0,
            "charge": 0,
            "x": 135.12951,
            "y": 235.0
          },
          {
            "id": "a4",
            "e": "C",
            "h": 3,
            "lp": 0,
            "charge": 0,
            "x": 195.75129,
            "y": 130.0
          }
        ],
        "bonds": [
          {
            "id": "b0",
            "a": "a0",
            "b": "a1",
            "order": 1
          },
          {
            "id": "b1",
            "a": "a1",
            "b": "a2",
            "order": 1
          },
          {
            "id": "b2",
            "a": "a2",
            "b": "a3",
            "order": 1
          },
          {
            "id": "b3",
            "a": "a2",
            "b": "a4",
            "order": 1
          }
        ],
        "sites": {
          "a0": "Nucleophilic"
        }
      },
      "secondGraph": {
        "name": "Electron acceptor",
        "atoms": [
          {
            "id": "a0",
            "e": "O",
            "h": 0,
            "lp": 2,
            "charge": 0,
            "x": 45.51646,
            "y": 201.862
          },
          {
            "id": "a1",
            "e": "C",
            "h": 1,
            "lp": 0,
            "charge": 0,
            "x": 113.28925,
            "y": 219.37913
          },
          {
            "id": "a2",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 162.34592,
            "y": 169.44474
          },
          {
            "id": "a3",
            "e": "C",
            "h": 1,
            "lp": 0,
            "charge": 0,
            "x": 230.1187,
            "y": 186.96187
          },
          {
            "id": "a4",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 284.1262,
            "y": 142.42884
          },
          {
            "id": "a5",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 343.16886,
            "y": 180.03156
          },
          {
            "id": "a6",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 325.65173,
            "y": 247.80435
          },
          {
            "id": "a7",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 255.78289,
            "y": 252.08751
          }
        ],
        "bonds": [
          {
            "id": "b0",
            "a": "a0",
            "b": "a1",
            "order": 2
          },
          {
            "id": "b1",
            "a": "a1",
            "b": "a2",
            "order": 1
          },
          {
            "id": "b2",
            "a": "a2",
            "b": "a3",
            "order": 1
          },
          {
            "id": "b3",
            "a": "a3",
            "b": "a4",
            "order": 1
          },
          {
            "id": "b4",
            "a": "a4",
            "b": "a5",
            "order": 1
          },
          {
            "id": "b5",
            "a": "a5",
            "b": "a6",
            "order": 1
          },
          {
            "id": "b6",
            "a": "a6",
            "b": "a7",
            "order": 1
          },
          {
            "id": "b7",
            "a": "a7",
            "b": "a3",
            "order": 1
          }
        ],
        "sites": {
          "a1": "Electrophilic"
        }
      },
      "sites": {
        "left:a0": "Nucleophilic",
        "right:a1": "Electrophilic"
      },
      "prompt": "Select an electron donor on the left and an acceptor on the right.",
      "hint": "The donor supplies an electron pair. The acceptor is an electron-poor atom.",
      "explanation": "The donor supplies its available lone pair; the marked carbon in the other molecule can accept an electron pair.",
      "kind": "pair"
    },
    {
      "id": "label-moderate-5",
      "graph": {
        "name": "Secondary amine",
        "atoms": [
          {
            "id": "a0",
            "e": "C",
            "x": 100,
            "y": 220,
            "h": 3,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a1",
            "e": "C",
            "x": 160.6217782649107,
            "y": 185,
            "h": 2,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a2",
            "e": "C",
            "x": 221.2435565298214,
            "y": 220,
            "h": 2,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a3",
            "e": "N",
            "x": 281.8653347947321,
            "y": 185,
            "h": 1,
            "lp": 1,
            "charge": 0
          },
          {
            "id": "a4",
            "e": "C",
            "x": 342.4871130596428,
            "y": 220,
            "h": 3,
            "lp": 0,
            "charge": 0
          }
        ],
        "bonds": [
          {
            "id": "b0",
            "a": "a0",
            "b": "a1",
            "order": 1
          },
          {
            "id": "b1",
            "a": "a1",
            "b": "a2",
            "order": 1
          },
          {
            "id": "b2",
            "a": "a2",
            "b": "a3",
            "order": 1
          },
          {
            "id": "b3",
            "a": "a3",
            "b": "a4",
            "order": 1
          }
        ],
        "sites": {
          "a3": "Nucleophilic"
        }
      },
      "sites": {
        "a3": "Nucleophilic"
      },
      "prompt": "Label the main nucleophilic and electrophilic sites.",
      "hint": "Focus on the main heavy-atom sites and C=C \u03c0 bonds. Carbonyl and nitrile carbons, and carbons bonded to leaving groups, can accept electron pairs.",
      "explanation": "Nucleophilic sites donate electron pairs; electrophilic sites accept them. The labelled sites match these roles.",
      "kind": "label"
    },
    {
      "id": "classify-moderate-15",
      "graph": {
        "name": "Electron donor",
        "atoms": [
          {
            "id": "a0",
            "e": "N",
            "h": 1,
            "lp": 1,
            "charge": 0,
            "x": 166.74305,
            "y": 171.34503
          },
          {
            "id": "a1",
            "e": "C",
            "h": 3,
            "lp": 0,
            "charge": 0,
            "x": 115.78432,
            "y": 219.33678
          },
          {
            "id": "a2",
            "e": "C",
            "h": 1,
            "lp": 0,
            "charge": 0,
            "x": 233.78449,
            "y": 191.48072
          },
          {
            "id": "a3",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 301.91192,
            "y": 175.39801
          },
          {
            "id": "a4",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 281.77623,
            "y": 242.43945
          }
        ],
        "bonds": [
          {
            "id": "b0",
            "a": "a0",
            "b": "a1",
            "order": 1
          },
          {
            "id": "b1",
            "a": "a0",
            "b": "a2",
            "order": 1
          },
          {
            "id": "b2",
            "a": "a2",
            "b": "a3",
            "order": 1
          },
          {
            "id": "b3",
            "a": "a3",
            "b": "a4",
            "order": 1
          },
          {
            "id": "b4",
            "a": "a4",
            "b": "a2",
            "order": 1
          }
        ],
        "sites": {
          "a0": "Nucleophilic"
        }
      },
      "marked": "a0",
      "answer": "Nucleophilic",
      "prompt": "Classify the marked site.",
      "hint": "Ask whether this site can donate an electron pair, accept one, or neither.",
      "explanation": "This site has an available lone pair to donate.",
      "kind": "classify"
    },
    {
      "id": "pair-moderate-6",
      "graph": {
        "name": "Electron donor",
        "atoms": [
          {
            "id": "a0",
            "e": "O",
            "h": 1,
            "lp": 2,
            "charge": 0,
            "x": 115.78432,
            "y": 219.33678
          },
          {
            "id": "a1",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 166.74305,
            "y": 171.34503
          },
          {
            "id": "a2",
            "e": "C",
            "h": 1,
            "lp": 0,
            "charge": 0,
            "x": 233.78449,
            "y": 191.48072
          },
          {
            "id": "a3",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 301.91192,
            "y": 175.39801
          },
          {
            "id": "a4",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 281.77623,
            "y": 242.43945
          }
        ],
        "bonds": [
          {
            "id": "b0",
            "a": "a0",
            "b": "a1",
            "order": 1
          },
          {
            "id": "b1",
            "a": "a1",
            "b": "a2",
            "order": 1
          },
          {
            "id": "b2",
            "a": "a2",
            "b": "a3",
            "order": 1
          },
          {
            "id": "b3",
            "a": "a3",
            "b": "a4",
            "order": 1
          },
          {
            "id": "b4",
            "a": "a4",
            "b": "a2",
            "order": 1
          }
        ],
        "sites": {
          "a0": "Nucleophilic"
        }
      },
      "secondGraph": {
        "name": "Electron acceptor",
        "atoms": [
          {
            "id": "a0",
            "e": "O",
            "h": 0,
            "lp": 2,
            "charge": 0,
            "x": 341.24356,
            "y": 240.0
          },
          {
            "id": "a1",
            "e": "C",
            "h": 0,
            "lp": 0,
            "charge": 0,
            "x": 280.62178,
            "y": 205.0
          },
          {
            "id": "a2",
            "e": "Cl",
            "h": 0,
            "lp": 3,
            "charge": 0,
            "x": 280.62178,
            "y": 135.0
          },
          {
            "id": "a3",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 220.0,
            "y": 240.0
          },
          {
            "id": "a4",
            "e": "C",
            "h": 1,
            "lp": 0,
            "charge": 0,
            "x": 159.37822,
            "y": 205.0
          },
          {
            "id": "a5",
            "e": "C",
            "h": 3,
            "lp": 0,
            "charge": 0,
            "x": 98.75644,
            "y": 240.0
          },
          {
            "id": "a6",
            "e": "C",
            "h": 3,
            "lp": 0,
            "charge": 0,
            "x": 159.37822,
            "y": 135.0
          }
        ],
        "bonds": [
          {
            "id": "b0",
            "a": "a0",
            "b": "a1",
            "order": 2
          },
          {
            "id": "b1",
            "a": "a1",
            "b": "a2",
            "order": 1
          },
          {
            "id": "b2",
            "a": "a1",
            "b": "a3",
            "order": 1
          },
          {
            "id": "b3",
            "a": "a3",
            "b": "a4",
            "order": 1
          },
          {
            "id": "b4",
            "a": "a4",
            "b": "a5",
            "order": 1
          },
          {
            "id": "b5",
            "a": "a4",
            "b": "a6",
            "order": 1
          }
        ],
        "sites": {
          "a1": "Electrophilic"
        }
      },
      "sites": {
        "left:a0": "Nucleophilic",
        "right:a1": "Electrophilic"
      },
      "prompt": "Select an electron donor on the left and an acceptor on the right.",
      "hint": "The donor supplies an electron pair. The acceptor is an electron-poor atom.",
      "explanation": "The donor supplies its available lone pair; the marked carbon in the other molecule can accept an electron pair.",
      "kind": "pair"
    },
    {
      "id": "pair-moderate-18",
      "graph": {
        "name": "Electron donor",
        "atoms": [
          {
            "id": "a0",
            "e": "O",
            "h": 1,
            "lp": 2,
            "charge": 0,
            "x": 340.0,
            "y": 200.0
          },
          {
            "id": "a1",
            "e": "C",
            "h": 1,
            "lp": 0,
            "charge": 0,
            "x": 270.0,
            "y": 200.0
          },
          {
            "id": "a2",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 235.0,
            "y": 260.62178
          },
          {
            "id": "a3",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 165.0,
            "y": 260.62178
          },
          {
            "id": "a4",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 130.0,
            "y": 200.0
          },
          {
            "id": "a5",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 165.0,
            "y": 139.37822
          },
          {
            "id": "a6",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 235.0,
            "y": 139.37822
          }
        ],
        "bonds": [
          {
            "id": "b0",
            "a": "a0",
            "b": "a1",
            "order": 1
          },
          {
            "id": "b1",
            "a": "a1",
            "b": "a2",
            "order": 1
          },
          {
            "id": "b2",
            "a": "a2",
            "b": "a3",
            "order": 1
          },
          {
            "id": "b3",
            "a": "a3",
            "b": "a4",
            "order": 1
          },
          {
            "id": "b4",
            "a": "a4",
            "b": "a5",
            "order": 1
          },
          {
            "id": "b5",
            "a": "a5",
            "b": "a6",
            "order": 1
          },
          {
            "id": "b6",
            "a": "a6",
            "b": "a1",
            "order": 1
          }
        ],
        "sites": {
          "a0": "Nucleophilic"
        }
      },
      "secondGraph": {
        "name": "Electron acceptor",
        "atoms": [
          {
            "id": "a0",
            "e": "O",
            "h": 0,
            "lp": 2,
            "charge": 0,
            "x": 321.0363,
            "y": 200.0
          },
          {
            "id": "a1",
            "e": "C",
            "h": 1,
            "lp": 0,
            "charge": 0,
            "x": 260.41452,
            "y": 235.0
          },
          {
            "id": "a2",
            "e": "C",
            "h": 0,
            "lp": 0,
            "charge": 0,
            "x": 199.79274,
            "y": 200.0
          },
          {
            "id": "a3",
            "e": "C",
            "h": 3,
            "lp": 0,
            "charge": 0,
            "x": 164.79274,
            "y": 260.62178
          },
          {
            "id": "a4",
            "e": "C",
            "h": 3,
            "lp": 0,
            "charge": 0,
            "x": 234.79274,
            "y": 139.37822
          },
          {
            "id": "a5",
            "e": "C",
            "h": 3,
            "lp": 0,
            "charge": 0,
            "x": 139.17096,
            "y": 165.0
          }
        ],
        "bonds": [
          {
            "id": "b0",
            "a": "a0",
            "b": "a1",
            "order": 2
          },
          {
            "id": "b1",
            "a": "a1",
            "b": "a2",
            "order": 1
          },
          {
            "id": "b2",
            "a": "a2",
            "b": "a3",
            "order": 1
          },
          {
            "id": "b3",
            "a": "a2",
            "b": "a4",
            "order": 1
          },
          {
            "id": "b4",
            "a": "a2",
            "b": "a5",
            "order": 1
          }
        ],
        "sites": {
          "a1": "Electrophilic"
        }
      },
      "sites": {
        "left:a0": "Nucleophilic",
        "right:a1": "Electrophilic"
      },
      "prompt": "Select an electron donor on the left and an acceptor on the right.",
      "hint": "The donor supplies an electron pair. The acceptor is an electron-poor atom.",
      "explanation": "The donor supplies its available lone pair; the marked carbon in the other molecule can accept an electron pair.",
      "kind": "pair"
    },
    {
      "id": "pair-moderate-11",
      "graph": {
        "name": "Electron donor",
        "atoms": [
          {
            "id": "a0",
            "e": "C",
            "h": 3,
            "lp": 0,
            "charge": 0,
            "x": 88.59979,
            "y": 221.17093
          },
          {
            "id": "a1",
            "e": "O",
            "h": 0,
            "lp": 2,
            "charge": 0,
            "x": 137.07387,
            "y": 170.67079
          },
          {
            "id": "a2",
            "e": "C",
            "h": 1,
            "lp": 0,
            "charge": 0,
            "x": 205.04531,
            "y": 187.40051
          },
          {
            "id": "a3",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 258.53254,
            "y": 142.24394
          },
          {
            "id": "a4",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 318.00746,
            "y": 179.15918
          },
          {
            "id": "a5",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 301.27774,
            "y": 247.13061
          },
          {
            "id": "a6",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 231.46329,
            "y": 252.22404
          }
        ],
        "bonds": [
          {
            "id": "b0",
            "a": "a0",
            "b": "a1",
            "order": 1
          },
          {
            "id": "b1",
            "a": "a1",
            "b": "a2",
            "order": 1
          },
          {
            "id": "b2",
            "a": "a2",
            "b": "a3",
            "order": 1
          },
          {
            "id": "b3",
            "a": "a3",
            "b": "a4",
            "order": 1
          },
          {
            "id": "b4",
            "a": "a4",
            "b": "a5",
            "order": 1
          },
          {
            "id": "b5",
            "a": "a5",
            "b": "a6",
            "order": 1
          },
          {
            "id": "b6",
            "a": "a6",
            "b": "a2",
            "order": 1
          }
        ],
        "sites": {
          "a1": "Nucleophilic"
        }
      },
      "secondGraph": {
        "name": "Electron acceptor",
        "atoms": [
          {
            "id": "a0",
            "e": "O",
            "h": 0,
            "lp": 2,
            "charge": 0,
            "x": 76.02865,
            "y": 221.91032
          },
          {
            "id": "a1",
            "e": "C",
            "h": 1,
            "lp": 0,
            "charge": 0,
            "x": 123.50674,
            "y": 170.47268
          },
          {
            "id": "a2",
            "e": "C",
            "h": 1,
            "lp": 0,
            "charge": 0,
            "x": 191.79209,
            "y": 185.87109
          },
          {
            "id": "a3",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 239.27018,
            "y": 134.43345
          },
          {
            "id": "a4",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 307.55553,
            "y": 149.83186
          },
          {
            "id": "a5",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 328.36278,
            "y": 216.66791
          },
          {
            "id": "a6",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 280.88469,
            "y": 268.10555
          },
          {
            "id": "a7",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 212.59934,
            "y": 252.70714
          }
        ],
        "bonds": [
          {
            "id": "b0",
            "a": "a0",
            "b": "a1",
            "order": 2
          },
          {
            "id": "b1",
            "a": "a1",
            "b": "a2",
            "order": 1
          },
          {
            "id": "b2",
            "a": "a2",
            "b": "a3",
            "order": 1
          },
          {
            "id": "b3",
            "a": "a3",
            "b": "a4",
            "order": 1
          },
          {
            "id": "b4",
            "a": "a4",
            "b": "a5",
            "order": 1
          },
          {
            "id": "b5",
            "a": "a5",
            "b": "a6",
            "order": 1
          },
          {
            "id": "b6",
            "a": "a6",
            "b": "a7",
            "order": 1
          },
          {
            "id": "b7",
            "a": "a7",
            "b": "a2",
            "order": 1
          }
        ],
        "sites": {
          "a1": "Electrophilic"
        }
      },
      "sites": {
        "left:a1": "Nucleophilic",
        "right:a1": "Electrophilic"
      },
      "prompt": "Select an electron donor on the left and an acceptor on the right.",
      "hint": "The donor supplies an electron pair. The acceptor is an electron-poor atom.",
      "explanation": "The donor supplies its available lone pair; the marked carbon in the other molecule can accept an electron pair.",
      "kind": "pair"
    },
    {
      "id": "pair-moderate-20",
      "graph": {
        "name": "Electron donor",
        "atoms": [
          {
            "id": "a0",
            "e": "C",
            "h": 3,
            "lp": 0,
            "charge": 0,
            "x": 85.84454,
            "y": 189.74859
          },
          {
            "id": "a1",
            "e": "O",
            "h": 0,
            "lp": 2,
            "charge": 0,
            "x": 150.81589,
            "y": 215.80093
          },
          {
            "id": "a2",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 205.86355,
            "y": 172.56027
          },
          {
            "id": "a3",
            "e": "C",
            "h": 1,
            "lp": 0,
            "charge": 0,
            "x": 270.83489,
            "y": 198.61262
          },
          {
            "id": "a4",
            "e": "C",
            "h": 3,
            "lp": 0,
            "charge": 0,
            "x": 325.88256,
            "y": 155.37196
          },
          {
            "id": "a5",
            "e": "C",
            "h": 3,
            "lp": 0,
            "charge": 0,
            "x": 280.75857,
            "y": 267.90563
          }
        ],
        "bonds": [
          {
            "id": "b0",
            "a": "a0",
            "b": "a1",
            "order": 1
          },
          {
            "id": "b1",
            "a": "a1",
            "b": "a2",
            "order": 1
          },
          {
            "id": "b2",
            "a": "a2",
            "b": "a3",
            "order": 1
          },
          {
            "id": "b3",
            "a": "a3",
            "b": "a4",
            "order": 1
          },
          {
            "id": "b4",
            "a": "a3",
            "b": "a5",
            "order": 1
          }
        ],
        "sites": {
          "a1": "Nucleophilic"
        }
      },
      "secondGraph": {
        "name": "Electron acceptor",
        "atoms": [
          {
            "id": "a0",
            "e": "C",
            "h": 3,
            "lp": 0,
            "charge": 0,
            "x": 302.81089,
            "y": 200.0
          },
          {
            "id": "a1",
            "e": "C",
            "h": 1,
            "lp": 0,
            "charge": 0,
            "x": 232.81089,
            "y": 200.0
          },
          {
            "id": "a2",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 172.18911,
            "y": 235.0
          },
          {
            "id": "a3",
            "e": "O",
            "h": 0,
            "lp": 2,
            "charge": 0,
            "x": 172.18911,
            "y": 165.0
          }
        ],
        "bonds": [
          {
            "id": "b0",
            "a": "a0",
            "b": "a1",
            "order": 1
          },
          {
            "id": "b1",
            "a": "a1",
            "b": "a2",
            "order": 1
          },
          {
            "id": "b2",
            "a": "a2",
            "b": "a3",
            "order": 1
          },
          {
            "id": "b3",
            "a": "a3",
            "b": "a1",
            "order": 1
          }
        ],
        "sites": {
          "a1": "Electrophilic"
        }
      },
      "sites": {
        "left:a1": "Nucleophilic",
        "right:a1": "Electrophilic"
      },
      "prompt": "Select an electron donor on the left and an acceptor on the right.",
      "hint": "The donor supplies an electron pair. The acceptor is an electron-poor atom.",
      "explanation": "The donor supplies its available lone pair; the marked carbon in the other molecule can accept an electron pair.",
      "kind": "pair"
    },
    {
      "id": "pair-moderate-16",
      "graph": {
        "name": "Electron donor",
        "atoms": [
          {
            "id": "a0",
            "e": "N",
            "h": 2,
            "lp": 1,
            "charge": 0,
            "x": 316.99485,
            "y": 200.0
          },
          {
            "id": "a1",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 256.37307,
            "y": 165.0
          },
          {
            "id": "a2",
            "e": "C",
            "h": 0,
            "lp": 0,
            "charge": 0,
            "x": 195.75129,
            "y": 200.0
          },
          {
            "id": "a3",
            "e": "O",
            "h": 0,
            "lp": 2,
            "charge": 0,
            "x": 195.75129,
            "y": 270.0
          },
          {
            "id": "a4",
            "e": "C",
            "h": 3,
            "lp": 0,
            "charge": 0,
            "x": 135.12951,
            "y": 165.0
          }
        ],
        "bonds": [
          {
            "id": "b0",
            "a": "a0",
            "b": "a1",
            "order": 1
          },
          {
            "id": "b1",
            "a": "a1",
            "b": "a2",
            "order": 1
          },
          {
            "id": "b2",
            "a": "a2",
            "b": "a3",
            "order": 2
          },
          {
            "id": "b3",
            "a": "a2",
            "b": "a4",
            "order": 1
          }
        ],
        "sites": {
          "a0": "Nucleophilic"
        }
      },
      "secondGraph": {
        "name": "Electron acceptor",
        "atoms": [
          {
            "id": "a0",
            "e": "Br",
            "h": 0,
            "lp": 3,
            "charge": 0,
            "x": 321.0363,
            "y": 200.0
          },
          {
            "id": "a1",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 260.41452,
            "y": 235.0
          },
          {
            "id": "a2",
            "e": "C",
            "h": 0,
            "lp": 0,
            "charge": 0,
            "x": 199.79274,
            "y": 200.0
          },
          {
            "id": "a3",
            "e": "C",
            "h": 3,
            "lp": 0,
            "charge": 0,
            "x": 164.79274,
            "y": 260.62178
          },
          {
            "id": "a4",
            "e": "C",
            "h": 3,
            "lp": 0,
            "charge": 0,
            "x": 234.79274,
            "y": 139.37822
          },
          {
            "id": "a5",
            "e": "C",
            "h": 3,
            "lp": 0,
            "charge": 0,
            "x": 139.17096,
            "y": 165.0
          }
        ],
        "bonds": [
          {
            "id": "b0",
            "a": "a0",
            "b": "a1",
            "order": 1
          },
          {
            "id": "b1",
            "a": "a1",
            "b": "a2",
            "order": 1
          },
          {
            "id": "b2",
            "a": "a2",
            "b": "a3",
            "order": 1
          },
          {
            "id": "b3",
            "a": "a2",
            "b": "a4",
            "order": 1
          },
          {
            "id": "b4",
            "a": "a2",
            "b": "a5",
            "order": 1
          }
        ],
        "sites": {
          "a1": "Electrophilic"
        }
      },
      "sites": {
        "left:a0": "Nucleophilic",
        "right:a1": "Electrophilic"
      },
      "prompt": "Select an electron donor on the left and an acceptor on the right.",
      "hint": "The donor supplies an electron pair. The acceptor is an electron-poor atom.",
      "explanation": "The donor supplies its available lone pair; the marked carbon in the other molecule can accept an electron pair.",
      "kind": "pair"
    },
    {
      "id": "label-moderate-12",
      "graph": {
        "name": "Ether",
        "atoms": [
          {
            "id": "a0",
            "e": "C",
            "x": 100,
            "y": 220,
            "h": 3,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a1",
            "e": "C",
            "x": 160.6217782649107,
            "y": 185,
            "h": 2,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a2",
            "e": "C",
            "x": 221.2435565298214,
            "y": 220,
            "h": 2,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a3",
            "e": "C",
            "x": 281.8653347947321,
            "y": 185,
            "h": 2,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a4",
            "e": "O",
            "x": 342.4871130596428,
            "y": 220,
            "h": 0,
            "lp": 2,
            "charge": 0
          },
          {
            "id": "a5",
            "e": "C",
            "x": 403.1088913245535,
            "y": 185,
            "h": 3,
            "lp": 0,
            "charge": 0
          }
        ],
        "bonds": [
          {
            "id": "b0",
            "a": "a0",
            "b": "a1",
            "order": 1
          },
          {
            "id": "b1",
            "a": "a1",
            "b": "a2",
            "order": 1
          },
          {
            "id": "b2",
            "a": "a2",
            "b": "a3",
            "order": 1
          },
          {
            "id": "b3",
            "a": "a3",
            "b": "a4",
            "order": 1
          },
          {
            "id": "b4",
            "a": "a4",
            "b": "a5",
            "order": 1
          }
        ],
        "sites": {
          "a4": "Nucleophilic"
        }
      },
      "sites": {
        "a4": "Nucleophilic"
      },
      "prompt": "Label the main nucleophilic and electrophilic sites.",
      "hint": "Focus on the main heavy-atom sites and C=C \u03c0 bonds. Carbonyl and nitrile carbons, and carbons bonded to leaving groups, can accept electron pairs.",
      "explanation": "Nucleophilic sites donate electron pairs; electrophilic sites accept them. The labelled sites match these roles.",
      "kind": "label"
    },
    {
      "id": "classify-moderate-20",
      "graph": {
        "name": "Primary amine",
        "atoms": [
          {
            "id": "a0",
            "e": "C",
            "x": 100,
            "y": 220,
            "h": 3,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a1",
            "e": "C",
            "x": 160.6217782649107,
            "y": 185,
            "h": 2,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a2",
            "e": "C",
            "x": 221.2435565298214,
            "y": 220,
            "h": 2,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a3",
            "e": "C",
            "x": 281.8653347947321,
            "y": 185,
            "h": 2,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a4",
            "e": "N",
            "x": 342.4871130596428,
            "y": 220,
            "h": 2,
            "lp": 1,
            "charge": 0
          }
        ],
        "bonds": [
          {
            "id": "b0",
            "a": "a0",
            "b": "a1",
            "order": 1
          },
          {
            "id": "b1",
            "a": "a1",
            "b": "a2",
            "order": 1
          },
          {
            "id": "b2",
            "a": "a2",
            "b": "a3",
            "order": 1
          },
          {
            "id": "b3",
            "a": "a3",
            "b": "a4",
            "order": 1
          }
        ],
        "sites": {
          "a4": "Nucleophilic"
        }
      },
      "marked": "a4",
      "answer": "Nucleophilic",
      "prompt": "Classify the marked site.",
      "hint": "Ask whether this site can donate an electron pair, accept one, or neither.",
      "explanation": "Nitrogen can donate a lone pair to an electrophile.",
      "kind": "classify"
    },
    {
      "id": "pair-moderate-5",
      "graph": {
        "name": "Electron donor",
        "atoms": [
          {
            "id": "a0",
            "e": "O",
            "h": 1,
            "lp": 2,
            "charge": 0,
            "x": 85.84454,
            "y": 210.25141
          },
          {
            "id": "a1",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 150.81589,
            "y": 184.19907
          },
          {
            "id": "a2",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 205.86355,
            "y": 227.43973
          },
          {
            "id": "a3",
            "e": "C",
            "h": 0,
            "lp": 0,
            "charge": 0,
            "x": 270.83489,
            "y": 201.38738
          },
          {
            "id": "a4",
            "e": "O",
            "h": 0,
            "lp": 2,
            "charge": 0,
            "x": 280.75857,
            "y": 132.09437
          },
          {
            "id": "a5",
            "e": "C",
            "h": 3,
            "lp": 0,
            "charge": 0,
            "x": 325.88256,
            "y": 244.62804
          }
        ],
        "bonds": [
          {
            "id": "b0",
            "a": "a0",
            "b": "a1",
            "order": 1
          },
          {
            "id": "b1",
            "a": "a1",
            "b": "a2",
            "order": 1
          },
          {
            "id": "b2",
            "a": "a2",
            "b": "a3",
            "order": 1
          },
          {
            "id": "b3",
            "a": "a3",
            "b": "a4",
            "order": 2
          },
          {
            "id": "b4",
            "a": "a3",
            "b": "a5",
            "order": 1
          }
        ],
        "sites": {
          "a0": "Nucleophilic"
        }
      },
      "secondGraph": {
        "name": "Electron acceptor",
        "atoms": [
          {
            "id": "a0",
            "e": "C",
            "h": 3,
            "lp": 0,
            "charge": 0,
            "x": 98.75644,
            "y": 160.0
          },
          {
            "id": "a1",
            "e": "C",
            "h": 0,
            "lp": 0,
            "charge": 0,
            "x": 159.37822,
            "y": 195.0
          },
          {
            "id": "a2",
            "e": "O",
            "h": 0,
            "lp": 2,
            "charge": 0,
            "x": 159.37822,
            "y": 265.0
          },
          {
            "id": "a3",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 220.0,
            "y": 160.0
          },
          {
            "id": "a4",
            "e": "C",
            "h": 1,
            "lp": 0,
            "charge": 0,
            "x": 280.62178,
            "y": 195.0
          },
          {
            "id": "a5",
            "e": "C",
            "h": 3,
            "lp": 0,
            "charge": 0,
            "x": 341.24356,
            "y": 160.0
          },
          {
            "id": "a6",
            "e": "C",
            "h": 3,
            "lp": 0,
            "charge": 0,
            "x": 280.62178,
            "y": 265.0
          }
        ],
        "bonds": [
          {
            "id": "b0",
            "a": "a0",
            "b": "a1",
            "order": 1
          },
          {
            "id": "b1",
            "a": "a1",
            "b": "a2",
            "order": 2
          },
          {
            "id": "b2",
            "a": "a1",
            "b": "a3",
            "order": 1
          },
          {
            "id": "b3",
            "a": "a3",
            "b": "a4",
            "order": 1
          },
          {
            "id": "b4",
            "a": "a4",
            "b": "a5",
            "order": 1
          },
          {
            "id": "b5",
            "a": "a4",
            "b": "a6",
            "order": 1
          }
        ],
        "sites": {
          "a1": "Electrophilic"
        }
      },
      "sites": {
        "left:a0": "Nucleophilic",
        "right:a1": "Electrophilic"
      },
      "prompt": "Select an electron donor on the left and an acceptor on the right.",
      "hint": "The donor supplies an electron pair. The acceptor is an electron-poor atom.",
      "explanation": "The donor supplies its available lone pair; the marked carbon in the other molecule can accept an electron pair.",
      "kind": "pair"
    },
    {
      "id": "pair-moderate-7",
      "graph": {
        "name": "Electron donor",
        "atoms": [
          {
            "id": "a0",
            "e": "C",
            "h": 3,
            "lp": 0,
            "charge": 0,
            "x": 379.17633,
            "y": 197.74502
          },
          {
            "id": "a1",
            "e": "O",
            "h": 0,
            "lp": 2,
            "charge": 0,
            "x": 319.02612,
            "y": 161.94064
          },
          {
            "id": "a2",
            "e": "C",
            "h": 0,
            "lp": 0,
            "charge": 0,
            "x": 257.94352,
            "y": 196.13006
          },
          {
            "id": "a3",
            "e": "O",
            "h": 0,
            "lp": 2,
            "charge": 0,
            "x": 257.01113,
            "y": 266.12385
          },
          {
            "id": "a4",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 197.79332,
            "y": 160.32569
          },
          {
            "id": "a5",
            "e": "C",
            "h": 0,
            "lp": 0,
            "charge": 0,
            "x": 136.71072,
            "y": 194.51511
          },
          {
            "id": "a6",
            "e": "O",
            "h": 0,
            "lp": 2,
            "charge": 0,
            "x": 135.77833,
            "y": 264.5089
          },
          {
            "id": "a7",
            "e": "C",
            "h": 3,
            "lp": 0,
            "charge": 0,
            "x": 76.56052,
            "y": 158.71073
          }
        ],
        "bonds": [
          {
            "id": "b0",
            "a": "a0",
            "b": "a1",
            "order": 1
          },
          {
            "id": "b1",
            "a": "a1",
            "b": "a2",
            "order": 1
          },
          {
            "id": "b2",
            "a": "a2",
            "b": "a3",
            "order": 2
          },
          {
            "id": "b3",
            "a": "a2",
            "b": "a4",
            "order": 1
          },
          {
            "id": "b4",
            "a": "a4",
            "b": "a5",
            "order": 1
          },
          {
            "id": "b5",
            "a": "a5",
            "b": "a6",
            "order": 2
          },
          {
            "id": "b6",
            "a": "a5",
            "b": "a7",
            "order": 1
          }
        ],
        "sites": {
          "a1": "Nucleophilic"
        }
      },
      "secondGraph": {
        "name": "Electron acceptor",
        "atoms": [
          {
            "id": "a0",
            "e": "C",
            "h": 3,
            "lp": 0,
            "charge": 0,
            "x": 298.54059,
            "y": 139.37822
          },
          {
            "id": "a1",
            "e": "C",
            "h": 1,
            "lp": 0,
            "charge": 0,
            "x": 263.54059,
            "y": 200.0
          },
          {
            "id": "a2",
            "e": "C",
            "h": 3,
            "lp": 0,
            "charge": 0,
            "x": 298.54059,
            "y": 260.62178
          },
          {
            "id": "a3",
            "e": "C",
            "h": 1,
            "lp": 0,
            "charge": 0,
            "x": 193.54059,
            "y": 200.0
          },
          {
            "id": "a4",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 132.91881,
            "y": 235.0
          },
          {
            "id": "a5",
            "e": "O",
            "h": 0,
            "lp": 2,
            "charge": 0,
            "x": 132.91881,
            "y": 165.0
          }
        ],
        "bonds": [
          {
            "id": "b0",
            "a": "a0",
            "b": "a1",
            "order": 1
          },
          {
            "id": "b1",
            "a": "a1",
            "b": "a2",
            "order": 1
          },
          {
            "id": "b2",
            "a": "a1",
            "b": "a3",
            "order": 1
          },
          {
            "id": "b3",
            "a": "a3",
            "b": "a4",
            "order": 1
          },
          {
            "id": "b4",
            "a": "a4",
            "b": "a5",
            "order": 1
          },
          {
            "id": "b5",
            "a": "a5",
            "b": "a3",
            "order": 1
          }
        ],
        "sites": {
          "a3": "Electrophilic"
        }
      },
      "sites": {
        "left:a1": "Nucleophilic",
        "right:a3": "Electrophilic"
      },
      "prompt": "Select an electron donor on the left and an acceptor on the right.",
      "hint": "The donor supplies an electron pair. The acceptor is an electron-poor atom.",
      "explanation": "The donor supplies its available lone pair; the marked carbon in the other molecule can accept an electron pair.",
      "kind": "pair"
    },
    {
      "id": "pair-moderate-12",
      "graph": {
        "name": "Electron donor",
        "atoms": [
          {
            "id": "a0",
            "e": "O",
            "h": 0,
            "lp": 3,
            "charge": -1,
            "x": 316.99485,
            "y": 200.0
          },
          {
            "id": "a1",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 256.37307,
            "y": 235.0
          },
          {
            "id": "a2",
            "e": "C",
            "h": 1,
            "lp": 0,
            "charge": 0,
            "x": 195.75129,
            "y": 200.0
          },
          {
            "id": "a3",
            "e": "C",
            "h": 3,
            "lp": 0,
            "charge": 0,
            "x": 135.12951,
            "y": 235.0
          },
          {
            "id": "a4",
            "e": "C",
            "h": 3,
            "lp": 0,
            "charge": 0,
            "x": 195.75129,
            "y": 130.0
          }
        ],
        "bonds": [
          {
            "id": "b0",
            "a": "a0",
            "b": "a1",
            "order": 1
          },
          {
            "id": "b1",
            "a": "a1",
            "b": "a2",
            "order": 1
          },
          {
            "id": "b2",
            "a": "a2",
            "b": "a3",
            "order": 1
          },
          {
            "id": "b3",
            "a": "a2",
            "b": "a4",
            "order": 1
          }
        ],
        "sites": {
          "a0": "Nucleophilic"
        }
      },
      "secondGraph": {
        "name": "Electron acceptor",
        "atoms": [
          {
            "id": "a0",
            "e": "C",
            "h": 3,
            "lp": 0,
            "charge": 0,
            "x": 84.83738,
            "y": 225.32937
          },
          {
            "id": "a1",
            "e": "O",
            "h": 0,
            "lp": 2,
            "charge": 0,
            "x": 153.41082,
            "y": 239.38936
          },
          {
            "id": "a2",
            "e": "C",
            "h": 0,
            "lp": 0,
            "charge": 0,
            "x": 199.87384,
            "y": 187.03301
          },
          {
            "id": "a3",
            "e": "O",
            "h": 0,
            "lp": 2,
            "charge": 0,
            "x": 177.76343,
            "y": 120.61667
          },
          {
            "id": "a4",
            "e": "C",
            "h": 1,
            "lp": 0,
            "charge": 0,
            "x": 268.44728,
            "y": 201.09299
          },
          {
            "id": "a5",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 334.86362,
            "y": 178.98258
          },
          {
            "id": "a6",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 320.80363,
            "y": 247.55602
          }
        ],
        "bonds": [
          {
            "id": "b0",
            "a": "a0",
            "b": "a1",
            "order": 1
          },
          {
            "id": "b1",
            "a": "a1",
            "b": "a2",
            "order": 1
          },
          {
            "id": "b2",
            "a": "a2",
            "b": "a3",
            "order": 2
          },
          {
            "id": "b3",
            "a": "a2",
            "b": "a4",
            "order": 1
          },
          {
            "id": "b4",
            "a": "a4",
            "b": "a5",
            "order": 1
          },
          {
            "id": "b5",
            "a": "a5",
            "b": "a6",
            "order": 1
          },
          {
            "id": "b6",
            "a": "a6",
            "b": "a4",
            "order": 1
          }
        ],
        "sites": {
          "a2": "Electrophilic"
        }
      },
      "sites": {
        "left:a0": "Nucleophilic",
        "right:a2": "Electrophilic"
      },
      "prompt": "Select an electron donor on the left and an acceptor on the right.",
      "hint": "The donor supplies an electron pair. The acceptor is an electron-poor atom.",
      "explanation": "The donor supplies its available lone pair; the marked carbon in the other molecule can accept an electron pair.",
      "kind": "pair"
    },
    {
      "id": "label-moderate-15",
      "graph": {
        "name": "Electron acceptor",
        "atoms": [
          {
            "id": "a0",
            "e": "Br",
            "h": 0,
            "lp": 3,
            "charge": 0,
            "x": 76.02865,
            "y": 221.91032
          },
          {
            "id": "a1",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 123.50674,
            "y": 170.47268
          },
          {
            "id": "a2",
            "e": "C",
            "h": 1,
            "lp": 0,
            "charge": 0,
            "x": 191.79209,
            "y": 185.87109
          },
          {
            "id": "a3",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 239.27018,
            "y": 134.43345
          },
          {
            "id": "a4",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 307.55553,
            "y": 149.83186
          },
          {
            "id": "a5",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 328.36278,
            "y": 216.66791
          },
          {
            "id": "a6",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 280.88469,
            "y": 268.10555
          },
          {
            "id": "a7",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 212.59934,
            "y": 252.70714
          }
        ],
        "bonds": [
          {
            "id": "b0",
            "a": "a0",
            "b": "a1",
            "order": 1
          },
          {
            "id": "b1",
            "a": "a1",
            "b": "a2",
            "order": 1
          },
          {
            "id": "b2",
            "a": "a2",
            "b": "a3",
            "order": 1
          },
          {
            "id": "b3",
            "a": "a3",
            "b": "a4",
            "order": 1
          },
          {
            "id": "b4",
            "a": "a4",
            "b": "a5",
            "order": 1
          },
          {
            "id": "b5",
            "a": "a5",
            "b": "a6",
            "order": 1
          },
          {
            "id": "b6",
            "a": "a6",
            "b": "a7",
            "order": 1
          },
          {
            "id": "b7",
            "a": "a7",
            "b": "a2",
            "order": 1
          }
        ],
        "sites": {
          "a1": "Electrophilic"
        }
      },
      "sites": {
        "a1": "Electrophilic"
      },
      "prompt": "Label the main nucleophilic and electrophilic sites.",
      "hint": "Focus on the main heavy-atom sites and C=C \u03c0 bonds. Carbonyl and nitrile carbons, and carbons bonded to leaving groups, can accept electron pairs.",
      "explanation": "Label the electron-pair donor or acceptor shown; a formal charge alone is not the complete test.",
      "kind": "label"
    },
    {
      "id": "pair-moderate-15",
      "graph": {
        "name": "Electron donor",
        "atoms": [
          {
            "id": "a0",
            "e": "O",
            "h": 0,
            "lp": 3,
            "charge": -1,
            "x": 115.78432,
            "y": 219.33678
          },
          {
            "id": "a1",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 166.74305,
            "y": 171.34503
          },
          {
            "id": "a2",
            "e": "C",
            "h": 1,
            "lp": 0,
            "charge": 0,
            "x": 233.78449,
            "y": 191.48072
          },
          {
            "id": "a3",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 301.91192,
            "y": 175.39801
          },
          {
            "id": "a4",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 281.77623,
            "y": 242.43945
          }
        ],
        "bonds": [
          {
            "id": "b0",
            "a": "a0",
            "b": "a1",
            "order": 1
          },
          {
            "id": "b1",
            "a": "a1",
            "b": "a2",
            "order": 1
          },
          {
            "id": "b2",
            "a": "a2",
            "b": "a3",
            "order": 1
          },
          {
            "id": "b3",
            "a": "a3",
            "b": "a4",
            "order": 1
          },
          {
            "id": "b4",
            "a": "a4",
            "b": "a2",
            "order": 1
          }
        ],
        "sites": {
          "a0": "Nucleophilic"
        }
      },
      "secondGraph": {
        "name": "Electron acceptor",
        "atoms": [
          {
            "id": "a0",
            "e": "C",
            "h": 0,
            "lp": 0,
            "charge": 1,
            "x": 305.55556,
            "y": 200.0
          },
          {
            "id": "a1",
            "e": "C",
            "h": 3,
            "lp": 0,
            "charge": 0,
            "x": 340.55556,
            "y": 139.37822
          },
          {
            "id": "a2",
            "e": "C",
            "h": 3,
            "lp": 0,
            "charge": 0,
            "x": 340.55556,
            "y": 260.62178
          },
          {
            "id": "a3",
            "e": "C",
            "h": 1,
            "lp": 0,
            "charge": 0,
            "x": 235.55556,
            "y": 200.0
          },
          {
            "id": "a4",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 200.55556,
            "y": 260.62178
          },
          {
            "id": "a5",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 130.55556,
            "y": 260.62178
          },
          {
            "id": "a6",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 95.55556,
            "y": 200.0
          },
          {
            "id": "a7",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 130.55556,
            "y": 139.37822
          },
          {
            "id": "a8",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 200.55556,
            "y": 139.37822
          }
        ],
        "bonds": [
          {
            "id": "b0",
            "a": "a0",
            "b": "a1",
            "order": 1
          },
          {
            "id": "b1",
            "a": "a0",
            "b": "a2",
            "order": 1
          },
          {
            "id": "b2",
            "a": "a0",
            "b": "a3",
            "order": 1
          },
          {
            "id": "b3",
            "a": "a3",
            "b": "a4",
            "order": 1
          },
          {
            "id": "b4",
            "a": "a4",
            "b": "a5",
            "order": 1
          },
          {
            "id": "b5",
            "a": "a5",
            "b": "a6",
            "order": 1
          },
          {
            "id": "b6",
            "a": "a6",
            "b": "a7",
            "order": 1
          },
          {
            "id": "b7",
            "a": "a7",
            "b": "a8",
            "order": 1
          },
          {
            "id": "b8",
            "a": "a8",
            "b": "a3",
            "order": 1
          }
        ],
        "sites": {
          "a0": "Electrophilic"
        }
      },
      "sites": {
        "left:a0": "Nucleophilic",
        "right:a0": "Electrophilic"
      },
      "prompt": "Select an electron donor on the left and an acceptor on the right.",
      "hint": "The donor supplies an electron pair. The acceptor is an electron-poor atom.",
      "explanation": "The donor supplies its available lone pair; the marked carbon in the other molecule can accept an electron pair.",
      "kind": "pair"
    }
  ],
  "hard": [
    {
      "id": "label-hard-18",
      "graph": {
        "name": "Multifunctional compound",
        "atoms": [
          {
            "id": "a0",
            "e": "C",
            "x": 100,
            "y": 220,
            "h": 3,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a1",
            "e": "C",
            "x": 160.6217782649107,
            "y": 185,
            "h": 0,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a2",
            "e": "C",
            "x": 221.2435565298214,
            "y": 220,
            "h": 2,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a3",
            "e": "C",
            "x": 281.8653347947321,
            "y": 185,
            "h": 0,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a4",
            "e": "C",
            "x": 342.4871130596428,
            "y": 220,
            "h": 2,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a5",
            "e": "C",
            "x": 403.1088913245535,
            "y": 185,
            "h": 2,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a6",
            "e": "C",
            "x": 463.73066958946424,
            "y": 220,
            "h": 2,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a7",
            "e": "C",
            "x": 524.352447854375,
            "y": 185,
            "h": 2,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a8",
            "e": "O",
            "x": 160.62177826491066,
            "y": 115,
            "h": 0,
            "lp": 2,
            "charge": 0
          },
          {
            "id": "a9",
            "e": "O",
            "x": 584.9742261192857,
            "y": 220,
            "h": 0,
            "lp": 3,
            "charge": -1
          },
          {
            "id": "a10",
            "e": "O",
            "x": 281.8653347947321,
            "y": 115,
            "h": 0,
            "lp": 2,
            "charge": 0
          }
        ],
        "bonds": [
          {
            "id": "b0",
            "a": "a0",
            "b": "a1",
            "order": 1
          },
          {
            "id": "b1",
            "a": "a1",
            "b": "a2",
            "order": 1
          },
          {
            "id": "b2",
            "a": "a2",
            "b": "a3",
            "order": 1
          },
          {
            "id": "b3",
            "a": "a3",
            "b": "a4",
            "order": 1
          },
          {
            "id": "b4",
            "a": "a4",
            "b": "a5",
            "order": 1
          },
          {
            "id": "b5",
            "a": "a5",
            "b": "a6",
            "order": 1
          },
          {
            "id": "b6",
            "a": "a6",
            "b": "a7",
            "order": 1
          },
          {
            "id": "b7",
            "a": "a1",
            "b": "a8",
            "order": 2
          },
          {
            "id": "b8",
            "a": "a7",
            "b": "a9",
            "order": 1
          },
          {
            "id": "b9",
            "a": "a3",
            "b": "a10",
            "order": 2
          }
        ],
        "sites": {
          "a1": "Electrophilic",
          "a8": "Nucleophilic",
          "a9": "Nucleophilic",
          "a3": "Electrophilic",
          "a10": "Nucleophilic"
        }
      },
      "sites": {
        "a1": "Electrophilic",
        "a8": "Nucleophilic",
        "a9": "Nucleophilic",
        "a3": "Electrophilic",
        "a10": "Nucleophilic"
      },
      "prompt": "Label the main nucleophilic and electrophilic sites.",
      "hint": "Focus on the main heavy-atom sites and C=C \u03c0 bonds. Carbonyl and nitrile carbons, and carbons bonded to leaving groups, can accept electron pairs.",
      "explanation": "Nucleophilic sites donate electron pairs; electrophilic sites accept them. The labelled sites match these roles.",
      "kind": "label"
    },
    {
      "id": "classify-hard-2",
      "graph": {
        "name": "Multifunctional compound",
        "atoms": [
          {
            "id": "a0",
            "e": "C",
            "x": 100,
            "y": 220,
            "h": 3,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a1",
            "e": "C",
            "x": 160.6217782649107,
            "y": 185,
            "h": 0,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a2",
            "e": "C",
            "x": 221.2435565298214,
            "y": 220,
            "h": 2,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a3",
            "e": "C",
            "x": 281.8653347947321,
            "y": 185,
            "h": 1,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a4",
            "e": "C",
            "x": 342.4871130596428,
            "y": 220,
            "h": 1,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a5",
            "e": "C",
            "x": 403.1088913245535,
            "y": 185,
            "h": 2,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a6",
            "e": "C",
            "x": 463.73066958946424,
            "y": 220,
            "h": 2,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a7",
            "e": "O",
            "x": 160.62177826491066,
            "y": 115,
            "h": 0,
            "lp": 2,
            "charge": 0
          },
          {
            "id": "a8",
            "e": "O",
            "x": 524.352447854375,
            "y": 185,
            "h": 0,
            "lp": 3,
            "charge": -1
          }
        ],
        "bonds": [
          {
            "id": "b0",
            "a": "a0",
            "b": "a1",
            "order": 1
          },
          {
            "id": "b1",
            "a": "a1",
            "b": "a2",
            "order": 1
          },
          {
            "id": "b2",
            "a": "a2",
            "b": "a3",
            "order": 1
          },
          {
            "id": "b3",
            "a": "a3",
            "b": "a4",
            "order": 2
          },
          {
            "id": "b4",
            "a": "a4",
            "b": "a5",
            "order": 1
          },
          {
            "id": "b5",
            "a": "a5",
            "b": "a6",
            "order": 1
          },
          {
            "id": "b6",
            "a": "a1",
            "b": "a7",
            "order": 2
          },
          {
            "id": "b7",
            "a": "a6",
            "b": "a8",
            "order": 1
          }
        ],
        "sites": {
          "a1": "Electrophilic",
          "a7": "Nucleophilic",
          "a8": "Nucleophilic",
          "b3": "Nucleophilic"
        }
      },
      "marked": "a0",
      "answer": "Neither",
      "prompt": "Classify the marked site.",
      "hint": "Ask whether this site can donate an electron pair, accept one, or neither.",
      "explanation": "This saturated carbon is neither a typical electron-pair donor nor acceptor in introductory polar mechanisms.",
      "kind": "classify"
    },
    {
      "id": "pair-hard-7",
      "graph": {
        "name": "Cyclic amine",
        "atoms": [
          {
            "id": "a0",
            "e": "N",
            "x": 220,
            "y": 140.45444341535722,
            "h": 1,
            "lp": 1,
            "charge": 0
          },
          {
            "id": "a1",
            "e": "C",
            "x": 276.6311896062463,
            "y": 181.59941107583032,
            "h": 2,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a2",
            "e": "C",
            "x": 255,
            "y": 248.17336721649107,
            "h": 2,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a3",
            "e": "C",
            "x": 185,
            "y": 248.17336721649107,
            "h": 2,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a4",
            "e": "C",
            "x": 163.36881039375368,
            "y": 181.59941107583035,
            "h": 2,
            "lp": 0,
            "charge": 0
          }
        ],
        "bonds": [
          {
            "id": "b0",
            "a": "a0",
            "b": "a1",
            "order": 1
          },
          {
            "id": "b1",
            "a": "a1",
            "b": "a2",
            "order": 1
          },
          {
            "id": "b2",
            "a": "a2",
            "b": "a3",
            "order": 1
          },
          {
            "id": "b3",
            "a": "a3",
            "b": "a4",
            "order": 1
          },
          {
            "id": "b4",
            "a": "a4",
            "b": "a0",
            "order": 1
          }
        ],
        "sites": {
          "a0": "Nucleophilic"
        }
      },
      "secondGraph": {
        "name": "Ketone",
        "atoms": [
          {
            "id": "a0",
            "e": "C",
            "x": 100,
            "y": 220,
            "h": 3,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a1",
            "e": "C",
            "x": 160.6217782649107,
            "y": 185,
            "h": 0,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a2",
            "e": "C",
            "x": 221.2435565298214,
            "y": 220,
            "h": 3,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a3",
            "e": "O",
            "x": 160.62177826491066,
            "y": 115,
            "h": 0,
            "lp": 2,
            "charge": 0
          }
        ],
        "bonds": [
          {
            "id": "b0",
            "a": "a0",
            "b": "a1",
            "order": 1
          },
          {
            "id": "b1",
            "a": "a1",
            "b": "a2",
            "order": 1
          },
          {
            "id": "b2",
            "a": "a1",
            "b": "a3",
            "order": 2
          }
        ],
        "sites": {
          "a1": "Electrophilic",
          "a3": "Nucleophilic"
        }
      },
      "sites": {
        "left:a0": "Nucleophilic",
        "right:a1": "Electrophilic"
      },
      "prompt": "Select an electron donor on the left and an acceptor on the right.",
      "hint": "The donor supplies an electron pair. The acceptor is an electron-poor atom.",
      "explanation": "The selected nucleophilic site donates an electron pair to the selected electrophilic site.",
      "kind": "pair"
    },
    {
      "id": "classify-hard-17",
      "graph": {
        "name": "Multifunctional compound",
        "atoms": [
          {
            "id": "a0",
            "e": "C",
            "x": 100,
            "y": 220,
            "h": 3,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a1",
            "e": "C",
            "x": 160.6217782649107,
            "y": 185,
            "h": 0,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a2",
            "e": "C",
            "x": 221.2435565298214,
            "y": 220,
            "h": 2,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a3",
            "e": "C",
            "x": 281.8653347947321,
            "y": 185,
            "h": 1,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a4",
            "e": "C",
            "x": 342.4871130596428,
            "y": 220,
            "h": 1,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a5",
            "e": "C",
            "x": 403.1088913245535,
            "y": 185,
            "h": 2,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a6",
            "e": "C",
            "x": 463.73066958946424,
            "y": 220,
            "h": 2,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a7",
            "e": "O",
            "x": 160.62177826491066,
            "y": 115,
            "h": 0,
            "lp": 2,
            "charge": 0
          },
          {
            "id": "a8",
            "e": "O",
            "x": 524.352447854375,
            "y": 185,
            "h": 1,
            "lp": 2,
            "charge": 0
          }
        ],
        "bonds": [
          {
            "id": "b0",
            "a": "a0",
            "b": "a1",
            "order": 1
          },
          {
            "id": "b1",
            "a": "a1",
            "b": "a2",
            "order": 1
          },
          {
            "id": "b2",
            "a": "a2",
            "b": "a3",
            "order": 1
          },
          {
            "id": "b3",
            "a": "a3",
            "b": "a4",
            "order": 2
          },
          {
            "id": "b4",
            "a": "a4",
            "b": "a5",
            "order": 1
          },
          {
            "id": "b5",
            "a": "a5",
            "b": "a6",
            "order": 1
          },
          {
            "id": "b6",
            "a": "a1",
            "b": "a7",
            "order": 2
          },
          {
            "id": "b7",
            "a": "a6",
            "b": "a8",
            "order": 1
          }
        ],
        "sites": {
          "a1": "Electrophilic",
          "a7": "Nucleophilic",
          "a8": "Nucleophilic",
          "b3": "Nucleophilic"
        }
      },
      "marked": "a8",
      "answer": "Nucleophilic",
      "prompt": "Classify the marked site.",
      "hint": "Ask whether this site can donate an electron pair, accept one, or neither.",
      "explanation": "Oxygen can donate a lone pair to an electrophile.",
      "kind": "classify"
    },
    {
      "id": "classify-hard-16",
      "graph": {
        "name": "Multifunctional compound",
        "atoms": [
          {
            "id": "a0",
            "e": "C",
            "x": 100,
            "y": 220,
            "h": 3,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a1",
            "e": "C",
            "x": 160.6217782649107,
            "y": 185,
            "h": 0,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a2",
            "e": "C",
            "x": 221.2435565298214,
            "y": 220,
            "h": 2,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a3",
            "e": "C",
            "x": 281.8653347947321,
            "y": 185,
            "h": 1,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a4",
            "e": "C",
            "x": 342.4871130596428,
            "y": 220,
            "h": 2,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a5",
            "e": "C",
            "x": 403.1088913245535,
            "y": 185,
            "h": 2,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a6",
            "e": "O",
            "x": 160.62177826491066,
            "y": 115,
            "h": 0,
            "lp": 2,
            "charge": 0
          },
          {
            "id": "a7",
            "e": "O",
            "x": 463.7306695894642,
            "y": 220,
            "h": 0,
            "lp": 3,
            "charge": -1
          },
          {
            "id": "a8",
            "e": "N",
            "x": 281.8653347947321,
            "y": 115,
            "h": 2,
            "lp": 1,
            "charge": 0
          }
        ],
        "bonds": [
          {
            "id": "b0",
            "a": "a0",
            "b": "a1",
            "order": 1
          },
          {
            "id": "b1",
            "a": "a1",
            "b": "a2",
            "order": 1
          },
          {
            "id": "b2",
            "a": "a2",
            "b": "a3",
            "order": 1
          },
          {
            "id": "b3",
            "a": "a3",
            "b": "a4",
            "order": 1
          },
          {
            "id": "b4",
            "a": "a4",
            "b": "a5",
            "order": 1
          },
          {
            "id": "b5",
            "a": "a1",
            "b": "a6",
            "order": 2
          },
          {
            "id": "b6",
            "a": "a5",
            "b": "a7",
            "order": 1
          },
          {
            "id": "b7",
            "a": "a3",
            "b": "a8",
            "order": 1
          }
        ],
        "sites": {
          "a1": "Electrophilic",
          "a6": "Nucleophilic",
          "a7": "Nucleophilic",
          "a8": "Nucleophilic"
        }
      },
      "marked": "a6",
      "answer": "Nucleophilic",
      "prompt": "Classify the marked site.",
      "hint": "Ask whether this site can donate an electron pair, accept one, or neither.",
      "explanation": "Oxygen can donate a lone pair to an electrophile.",
      "kind": "classify"
    },
    {
      "id": "classify-hard-20",
      "graph": {
        "name": "Multifunctional compound",
        "atoms": [
          {
            "id": "a0",
            "e": "C",
            "x": 100,
            "y": 220,
            "h": 3,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a1",
            "e": "C",
            "x": 160.6217782649107,
            "y": 185,
            "h": 0,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a2",
            "e": "C",
            "x": 221.2435565298214,
            "y": 220,
            "h": 2,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a3",
            "e": "C",
            "x": 281.8653347947321,
            "y": 185,
            "h": 1,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a4",
            "e": "C",
            "x": 342.4871130596428,
            "y": 220,
            "h": 1,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a5",
            "e": "C",
            "x": 403.1088913245535,
            "y": 185,
            "h": 2,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a6",
            "e": "C",
            "x": 463.73066958946424,
            "y": 220,
            "h": 2,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a7",
            "e": "O",
            "x": 160.62177826491066,
            "y": 115,
            "h": 0,
            "lp": 2,
            "charge": 0
          },
          {
            "id": "a8",
            "e": "O",
            "x": 524.352447854375,
            "y": 185,
            "h": 0,
            "lp": 3,
            "charge": -1
          }
        ],
        "bonds": [
          {
            "id": "b0",
            "a": "a0",
            "b": "a1",
            "order": 1
          },
          {
            "id": "b1",
            "a": "a1",
            "b": "a2",
            "order": 1
          },
          {
            "id": "b2",
            "a": "a2",
            "b": "a3",
            "order": 1
          },
          {
            "id": "b3",
            "a": "a3",
            "b": "a4",
            "order": 2
          },
          {
            "id": "b4",
            "a": "a4",
            "b": "a5",
            "order": 1
          },
          {
            "id": "b5",
            "a": "a5",
            "b": "a6",
            "order": 1
          },
          {
            "id": "b6",
            "a": "a1",
            "b": "a7",
            "order": 2
          },
          {
            "id": "b7",
            "a": "a6",
            "b": "a8",
            "order": 1
          }
        ],
        "sites": {
          "a1": "Electrophilic",
          "a7": "Nucleophilic",
          "a8": "Nucleophilic",
          "b3": "Nucleophilic"
        }
      },
      "marked": "a7",
      "answer": "Nucleophilic",
      "prompt": "Classify the marked site.",
      "hint": "Ask whether this site can donate an electron pair, accept one, or neither.",
      "explanation": "Oxygen can donate a lone pair to an electrophile.",
      "kind": "classify"
    },
    {
      "id": "classify-hard-7",
      "graph": {
        "name": "Multifunctional compound",
        "atoms": [
          {
            "id": "a0",
            "e": "C",
            "x": 100,
            "y": 220,
            "h": 3,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a1",
            "e": "C",
            "x": 160.6217782649107,
            "y": 185,
            "h": 0,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a2",
            "e": "C",
            "x": 221.2435565298214,
            "y": 220,
            "h": 2,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a3",
            "e": "C",
            "x": 281.8653347947321,
            "y": 185,
            "h": 1,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a4",
            "e": "C",
            "x": 342.4871130596428,
            "y": 220,
            "h": 2,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a5",
            "e": "C",
            "x": 403.1088913245535,
            "y": 185,
            "h": 2,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a6",
            "e": "O",
            "x": 160.62177826491066,
            "y": 115,
            "h": 0,
            "lp": 2,
            "charge": 0
          },
          {
            "id": "a7",
            "e": "O",
            "x": 463.7306695894642,
            "y": 220,
            "h": 1,
            "lp": 2,
            "charge": 0
          },
          {
            "id": "a8",
            "e": "N",
            "x": 281.8653347947321,
            "y": 115,
            "h": 2,
            "lp": 1,
            "charge": 0
          }
        ],
        "bonds": [
          {
            "id": "b0",
            "a": "a0",
            "b": "a1",
            "order": 1
          },
          {
            "id": "b1",
            "a": "a1",
            "b": "a2",
            "order": 1
          },
          {
            "id": "b2",
            "a": "a2",
            "b": "a3",
            "order": 1
          },
          {
            "id": "b3",
            "a": "a3",
            "b": "a4",
            "order": 1
          },
          {
            "id": "b4",
            "a": "a4",
            "b": "a5",
            "order": 1
          },
          {
            "id": "b5",
            "a": "a1",
            "b": "a6",
            "order": 2
          },
          {
            "id": "b6",
            "a": "a5",
            "b": "a7",
            "order": 1
          },
          {
            "id": "b7",
            "a": "a3",
            "b": "a8",
            "order": 1
          }
        ],
        "sites": {
          "a1": "Electrophilic",
          "a6": "Nucleophilic",
          "a7": "Nucleophilic",
          "a8": "Nucleophilic"
        }
      },
      "marked": "a1",
      "answer": "Electrophilic",
      "prompt": "Classify the marked site.",
      "hint": "Ask whether this site can donate an electron pair, accept one, or neither.",
      "explanation": "The C=O bond is polarised toward oxygen, making the carbonyl carbon electrophilic.",
      "kind": "classify"
    },
    {
      "id": "classify-hard-12",
      "graph": {
        "name": "Multifunctional compound",
        "atoms": [
          {
            "id": "a0",
            "e": "C",
            "x": 100,
            "y": 220,
            "h": 3,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a1",
            "e": "C",
            "x": 160.6217782649107,
            "y": 185,
            "h": 0,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a2",
            "e": "C",
            "x": 221.2435565298214,
            "y": 220,
            "h": 2,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a3",
            "e": "C",
            "x": 281.8653347947321,
            "y": 185,
            "h": 0,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a4",
            "e": "C",
            "x": 342.4871130596428,
            "y": 220,
            "h": 2,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a5",
            "e": "C",
            "x": 403.1088913245535,
            "y": 185,
            "h": 2,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a6",
            "e": "C",
            "x": 463.73066958946424,
            "y": 220,
            "h": 2,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a7",
            "e": "C",
            "x": 524.352447854375,
            "y": 185,
            "h": 2,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a8",
            "e": "O",
            "x": 160.62177826491066,
            "y": 115,
            "h": 0,
            "lp": 2,
            "charge": 0
          },
          {
            "id": "a9",
            "e": "O",
            "x": 584.9742261192857,
            "y": 220,
            "h": 0,
            "lp": 3,
            "charge": -1
          },
          {
            "id": "a10",
            "e": "O",
            "x": 281.8653347947321,
            "y": 115,
            "h": 0,
            "lp": 2,
            "charge": 0
          }
        ],
        "bonds": [
          {
            "id": "b0",
            "a": "a0",
            "b": "a1",
            "order": 1
          },
          {
            "id": "b1",
            "a": "a1",
            "b": "a2",
            "order": 1
          },
          {
            "id": "b2",
            "a": "a2",
            "b": "a3",
            "order": 1
          },
          {
            "id": "b3",
            "a": "a3",
            "b": "a4",
            "order": 1
          },
          {
            "id": "b4",
            "a": "a4",
            "b": "a5",
            "order": 1
          },
          {
            "id": "b5",
            "a": "a5",
            "b": "a6",
            "order": 1
          },
          {
            "id": "b6",
            "a": "a6",
            "b": "a7",
            "order": 1
          },
          {
            "id": "b7",
            "a": "a1",
            "b": "a8",
            "order": 2
          },
          {
            "id": "b8",
            "a": "a7",
            "b": "a9",
            "order": 1
          },
          {
            "id": "b9",
            "a": "a3",
            "b": "a10",
            "order": 2
          }
        ],
        "sites": {
          "a1": "Electrophilic",
          "a8": "Nucleophilic",
          "a9": "Nucleophilic",
          "a3": "Electrophilic",
          "a10": "Nucleophilic"
        }
      },
      "marked": "a8",
      "answer": "Nucleophilic",
      "prompt": "Classify the marked site.",
      "hint": "Ask whether this site can donate an electron pair, accept one, or neither.",
      "explanation": "Oxygen can donate a lone pair to an electrophile.",
      "kind": "classify"
    },
    {
      "id": "pair-hard-2",
      "graph": {
        "name": "Electron donor",
        "atoms": [
          {
            "id": "a0",
            "e": "O",
            "h": 1,
            "lp": 2,
            "charge": 0,
            "x": 115.78432,
            "y": 219.33678
          },
          {
            "id": "a1",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 166.74305,
            "y": 171.34503
          },
          {
            "id": "a2",
            "e": "C",
            "h": 1,
            "lp": 0,
            "charge": 0,
            "x": 233.78449,
            "y": 191.48072
          },
          {
            "id": "a3",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 301.91192,
            "y": 175.39801
          },
          {
            "id": "a4",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 281.77623,
            "y": 242.43945
          }
        ],
        "bonds": [
          {
            "id": "b0",
            "a": "a0",
            "b": "a1",
            "order": 1
          },
          {
            "id": "b1",
            "a": "a1",
            "b": "a2",
            "order": 1
          },
          {
            "id": "b2",
            "a": "a2",
            "b": "a3",
            "order": 1
          },
          {
            "id": "b3",
            "a": "a3",
            "b": "a4",
            "order": 1
          },
          {
            "id": "b4",
            "a": "a4",
            "b": "a2",
            "order": 1
          }
        ],
        "sites": {
          "a0": "Nucleophilic"
        }
      },
      "secondGraph": {
        "name": "Electron acceptor",
        "atoms": [
          {
            "id": "a0",
            "e": "N",
            "h": 2,
            "lp": 1,
            "charge": 0,
            "x": 341.24356,
            "y": 160.0
          },
          {
            "id": "a1",
            "e": "C",
            "h": 0,
            "lp": 0,
            "charge": 0,
            "x": 280.62178,
            "y": 195.0
          },
          {
            "id": "a2",
            "e": "O",
            "h": 0,
            "lp": 2,
            "charge": 0,
            "x": 280.62178,
            "y": 265.0
          },
          {
            "id": "a3",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 220.0,
            "y": 160.0
          },
          {
            "id": "a4",
            "e": "C",
            "h": 0,
            "lp": 0,
            "charge": 0,
            "x": 159.37822,
            "y": 195.0
          },
          {
            "id": "a5",
            "e": "O",
            "h": 0,
            "lp": 2,
            "charge": 0,
            "x": 159.37822,
            "y": 265.0
          },
          {
            "id": "a6",
            "e": "C",
            "h": 3,
            "lp": 0,
            "charge": 0,
            "x": 98.75644,
            "y": 160.0
          }
        ],
        "bonds": [
          {
            "id": "b0",
            "a": "a0",
            "b": "a1",
            "order": 1
          },
          {
            "id": "b1",
            "a": "a1",
            "b": "a2",
            "order": 2
          },
          {
            "id": "b2",
            "a": "a1",
            "b": "a3",
            "order": 1
          },
          {
            "id": "b3",
            "a": "a3",
            "b": "a4",
            "order": 1
          },
          {
            "id": "b4",
            "a": "a4",
            "b": "a5",
            "order": 2
          },
          {
            "id": "b5",
            "a": "a4",
            "b": "a6",
            "order": 1
          }
        ],
        "sites": {
          "a1": "Electrophilic"
        }
      },
      "sites": {
        "left:a0": "Nucleophilic",
        "right:a1": "Electrophilic"
      },
      "prompt": "Select an electron donor on the left and an acceptor on the right.",
      "hint": "The donor supplies an electron pair. The acceptor is an electron-poor atom.",
      "explanation": "The donor supplies its available lone pair; the marked carbon in the other molecule can accept an electron pair.",
      "kind": "pair"
    },
    {
      "id": "pair-hard-16",
      "graph": {
        "name": "Electron donor",
        "atoms": [
          {
            "id": "a0",
            "e": "O",
            "h": 1,
            "lp": 2,
            "charge": 0,
            "x": 340.0,
            "y": 200.0
          },
          {
            "id": "a1",
            "e": "C",
            "h": 1,
            "lp": 0,
            "charge": 0,
            "x": 270.0,
            "y": 200.0
          },
          {
            "id": "a2",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 235.0,
            "y": 260.62178
          },
          {
            "id": "a3",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 165.0,
            "y": 260.62178
          },
          {
            "id": "a4",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 130.0,
            "y": 200.0
          },
          {
            "id": "a5",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 165.0,
            "y": 139.37822
          },
          {
            "id": "a6",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 235.0,
            "y": 139.37822
          }
        ],
        "bonds": [
          {
            "id": "b0",
            "a": "a0",
            "b": "a1",
            "order": 1
          },
          {
            "id": "b1",
            "a": "a1",
            "b": "a2",
            "order": 1
          },
          {
            "id": "b2",
            "a": "a2",
            "b": "a3",
            "order": 1
          },
          {
            "id": "b3",
            "a": "a3",
            "b": "a4",
            "order": 1
          },
          {
            "id": "b4",
            "a": "a4",
            "b": "a5",
            "order": 1
          },
          {
            "id": "b5",
            "a": "a5",
            "b": "a6",
            "order": 1
          },
          {
            "id": "b6",
            "a": "a6",
            "b": "a1",
            "order": 1
          }
        ],
        "sites": {
          "a0": "Nucleophilic"
        }
      },
      "secondGraph": {
        "name": "Electron acceptor",
        "atoms": [
          {
            "id": "a0",
            "e": "I",
            "h": 0,
            "lp": 3,
            "charge": 0,
            "x": 195.75129,
            "y": 270.0
          },
          {
            "id": "a1",
            "e": "C",
            "h": 1,
            "lp": 0,
            "charge": 0,
            "x": 195.75129,
            "y": 200.0
          },
          {
            "id": "a2",
            "e": "C",
            "h": 3,
            "lp": 0,
            "charge": 0,
            "x": 135.12951,
            "y": 165.0
          },
          {
            "id": "a3",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 256.37307,
            "y": 165.0
          },
          {
            "id": "a4",
            "e": "C",
            "h": 3,
            "lp": 0,
            "charge": 0,
            "x": 316.99485,
            "y": 200.0
          }
        ],
        "bonds": [
          {
            "id": "b0",
            "a": "a0",
            "b": "a1",
            "order": 1
          },
          {
            "id": "b1",
            "a": "a1",
            "b": "a2",
            "order": 1
          },
          {
            "id": "b2",
            "a": "a1",
            "b": "a3",
            "order": 1
          },
          {
            "id": "b3",
            "a": "a3",
            "b": "a4",
            "order": 1
          }
        ],
        "sites": {
          "a1": "Electrophilic"
        }
      },
      "sites": {
        "left:a0": "Nucleophilic",
        "right:a1": "Electrophilic"
      },
      "prompt": "Select an electron donor on the left and an acceptor on the right.",
      "hint": "The donor supplies an electron pair. The acceptor is an electron-poor atom.",
      "explanation": "The donor supplies its available lone pair; the marked carbon in the other molecule can accept an electron pair.",
      "kind": "pair"
    },
    {
      "id": "label-hard-2",
      "graph": {
        "name": "Multifunctional compound",
        "atoms": [
          {
            "id": "a0",
            "e": "C",
            "x": 100,
            "y": 220,
            "h": 3,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a1",
            "e": "C",
            "x": 160.6217782649107,
            "y": 185,
            "h": 0,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a2",
            "e": "C",
            "x": 221.2435565298214,
            "y": 220,
            "h": 2,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a3",
            "e": "C",
            "x": 281.8653347947321,
            "y": 185,
            "h": 1,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a4",
            "e": "C",
            "x": 342.4871130596428,
            "y": 220,
            "h": 1,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a5",
            "e": "C",
            "x": 403.1088913245535,
            "y": 185,
            "h": 2,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a6",
            "e": "C",
            "x": 463.73066958946424,
            "y": 220,
            "h": 2,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a7",
            "e": "O",
            "x": 160.62177826491066,
            "y": 115,
            "h": 0,
            "lp": 2,
            "charge": 0
          },
          {
            "id": "a8",
            "e": "O",
            "x": 524.352447854375,
            "y": 185,
            "h": 0,
            "lp": 3,
            "charge": -1
          }
        ],
        "bonds": [
          {
            "id": "b0",
            "a": "a0",
            "b": "a1",
            "order": 1
          },
          {
            "id": "b1",
            "a": "a1",
            "b": "a2",
            "order": 1
          },
          {
            "id": "b2",
            "a": "a2",
            "b": "a3",
            "order": 1
          },
          {
            "id": "b3",
            "a": "a3",
            "b": "a4",
            "order": 2
          },
          {
            "id": "b4",
            "a": "a4",
            "b": "a5",
            "order": 1
          },
          {
            "id": "b5",
            "a": "a5",
            "b": "a6",
            "order": 1
          },
          {
            "id": "b6",
            "a": "a1",
            "b": "a7",
            "order": 2
          },
          {
            "id": "b7",
            "a": "a6",
            "b": "a8",
            "order": 1
          }
        ],
        "sites": {
          "a1": "Electrophilic",
          "a7": "Nucleophilic",
          "a8": "Nucleophilic",
          "b3": "Nucleophilic"
        }
      },
      "sites": {
        "a1": "Electrophilic",
        "a7": "Nucleophilic",
        "a8": "Nucleophilic",
        "b3": "Nucleophilic"
      },
      "prompt": "Label the main nucleophilic and electrophilic sites.",
      "hint": "Focus on the main heavy-atom sites and C=C \u03c0 bonds. Carbonyl and nitrile carbons, and carbons bonded to leaving groups, can accept electron pairs.",
      "explanation": "Nucleophilic sites donate electron pairs; electrophilic sites accept them. The labelled sites match these roles.",
      "kind": "label"
    },
    {
      "id": "pair-hard-17",
      "graph": {
        "name": "Cyclic amine",
        "atoms": [
          {
            "id": "a0",
            "e": "N",
            "x": 220,
            "y": 140.45444341535722,
            "h": 1,
            "lp": 1,
            "charge": 0
          },
          {
            "id": "a1",
            "e": "C",
            "x": 276.6311896062463,
            "y": 181.59941107583032,
            "h": 2,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a2",
            "e": "C",
            "x": 255,
            "y": 248.17336721649107,
            "h": 2,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a3",
            "e": "C",
            "x": 185,
            "y": 248.17336721649107,
            "h": 2,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a4",
            "e": "C",
            "x": 163.36881039375368,
            "y": 181.59941107583035,
            "h": 2,
            "lp": 0,
            "charge": 0
          }
        ],
        "bonds": [
          {
            "id": "b0",
            "a": "a0",
            "b": "a1",
            "order": 1
          },
          {
            "id": "b1",
            "a": "a1",
            "b": "a2",
            "order": 1
          },
          {
            "id": "b2",
            "a": "a2",
            "b": "a3",
            "order": 1
          },
          {
            "id": "b3",
            "a": "a3",
            "b": "a4",
            "order": 1
          },
          {
            "id": "b4",
            "a": "a4",
            "b": "a0",
            "order": 1
          }
        ],
        "sites": {
          "a0": "Nucleophilic"
        }
      },
      "secondGraph": {
        "name": "Alkyl Cl",
        "atoms": [
          {
            "id": "a0",
            "e": "C",
            "x": 100,
            "y": 220,
            "h": 3,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a1",
            "e": "C",
            "x": 160.6217782649107,
            "y": 185,
            "h": 2,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a2",
            "e": "C",
            "x": 221.2435565298214,
            "y": 220,
            "h": 2,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a3",
            "e": "Cl",
            "x": 281.8653347947321,
            "y": 185,
            "h": 0,
            "lp": 3,
            "charge": 0
          }
        ],
        "bonds": [
          {
            "id": "b0",
            "a": "a0",
            "b": "a1",
            "order": 1
          },
          {
            "id": "b1",
            "a": "a1",
            "b": "a2",
            "order": 1
          },
          {
            "id": "b2",
            "a": "a2",
            "b": "a3",
            "order": 1
          }
        ],
        "sites": {
          "a2": "Electrophilic"
        }
      },
      "sites": {
        "left:a0": "Nucleophilic",
        "right:a2": "Electrophilic"
      },
      "prompt": "Select an electron donor on the left and an acceptor on the right.",
      "hint": "The donor supplies an electron pair. The acceptor is an electron-poor atom.",
      "explanation": "The selected nucleophilic site donates an electron pair to the selected electrophilic site.",
      "kind": "pair"
    },
    {
      "id": "label-hard-9",
      "graph": {
        "name": "Multifunctional compound",
        "atoms": [
          {
            "id": "a0",
            "e": "C",
            "x": 100,
            "y": 220,
            "h": 3,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a1",
            "e": "C",
            "x": 160.6217782649107,
            "y": 185,
            "h": 0,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a2",
            "e": "C",
            "x": 221.2435565298214,
            "y": 220,
            "h": 2,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a3",
            "e": "C",
            "x": 281.8653347947321,
            "y": 185,
            "h": 0,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a4",
            "e": "C",
            "x": 342.4871130596428,
            "y": 220,
            "h": 2,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a5",
            "e": "C",
            "x": 403.1088913245535,
            "y": 185,
            "h": 2,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a6",
            "e": "C",
            "x": 463.73066958946424,
            "y": 220,
            "h": 2,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a7",
            "e": "C",
            "x": 524.352447854375,
            "y": 185,
            "h": 2,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a8",
            "e": "O",
            "x": 160.62177826491066,
            "y": 115,
            "h": 0,
            "lp": 2,
            "charge": 0
          },
          {
            "id": "a9",
            "e": "O",
            "x": 584.9742261192857,
            "y": 220,
            "h": 1,
            "lp": 2,
            "charge": 0
          },
          {
            "id": "a10",
            "e": "O",
            "x": 281.8653347947321,
            "y": 115,
            "h": 0,
            "lp": 2,
            "charge": 0
          }
        ],
        "bonds": [
          {
            "id": "b0",
            "a": "a0",
            "b": "a1",
            "order": 1
          },
          {
            "id": "b1",
            "a": "a1",
            "b": "a2",
            "order": 1
          },
          {
            "id": "b2",
            "a": "a2",
            "b": "a3",
            "order": 1
          },
          {
            "id": "b3",
            "a": "a3",
            "b": "a4",
            "order": 1
          },
          {
            "id": "b4",
            "a": "a4",
            "b": "a5",
            "order": 1
          },
          {
            "id": "b5",
            "a": "a5",
            "b": "a6",
            "order": 1
          },
          {
            "id": "b6",
            "a": "a6",
            "b": "a7",
            "order": 1
          },
          {
            "id": "b7",
            "a": "a1",
            "b": "a8",
            "order": 2
          },
          {
            "id": "b8",
            "a": "a7",
            "b": "a9",
            "order": 1
          },
          {
            "id": "b9",
            "a": "a3",
            "b": "a10",
            "order": 2
          }
        ],
        "sites": {
          "a1": "Electrophilic",
          "a8": "Nucleophilic",
          "a9": "Nucleophilic",
          "a3": "Electrophilic",
          "a10": "Nucleophilic"
        }
      },
      "sites": {
        "a1": "Electrophilic",
        "a8": "Nucleophilic",
        "a9": "Nucleophilic",
        "a3": "Electrophilic",
        "a10": "Nucleophilic"
      },
      "prompt": "Label the main nucleophilic and electrophilic sites.",
      "hint": "Focus on the main heavy-atom sites and C=C \u03c0 bonds. Carbonyl and nitrile carbons, and carbons bonded to leaving groups, can accept electron pairs.",
      "explanation": "Nucleophilic sites donate electron pairs; electrophilic sites accept them. The labelled sites match these roles.",
      "kind": "label"
    },
    {
      "id": "classify-hard-14",
      "graph": {
        "name": "Electron acceptor",
        "atoms": [
          {
            "id": "a0",
            "e": "C",
            "h": 3,
            "lp": 0,
            "charge": 0,
            "x": 298.54059,
            "y": 139.37822
          },
          {
            "id": "a1",
            "e": "C",
            "h": 0,
            "lp": 0,
            "charge": 0,
            "x": 263.54059,
            "y": 200.0
          },
          {
            "id": "a2",
            "e": "O",
            "h": 0,
            "lp": 2,
            "charge": 0,
            "x": 298.54059,
            "y": 260.62178
          },
          {
            "id": "a3",
            "e": "C",
            "h": 1,
            "lp": 0,
            "charge": 0,
            "x": 193.54059,
            "y": 200.0
          },
          {
            "id": "a4",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 132.91881,
            "y": 235.0
          },
          {
            "id": "a5",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 132.91881,
            "y": 165.0
          }
        ],
        "bonds": [
          {
            "id": "b0",
            "a": "a0",
            "b": "a1",
            "order": 1
          },
          {
            "id": "b1",
            "a": "a1",
            "b": "a2",
            "order": 2
          },
          {
            "id": "b2",
            "a": "a1",
            "b": "a3",
            "order": 1
          },
          {
            "id": "b3",
            "a": "a3",
            "b": "a4",
            "order": 1
          },
          {
            "id": "b4",
            "a": "a4",
            "b": "a5",
            "order": 1
          },
          {
            "id": "b5",
            "a": "a5",
            "b": "a3",
            "order": 1
          }
        ],
        "sites": {
          "a1": "Electrophilic"
        }
      },
      "marked": "a1",
      "answer": "Electrophilic",
      "prompt": "Classify the marked site.",
      "hint": "Ask whether this site can donate an electron pair, accept one, or neither.",
      "explanation": "This site is electron-poor and can accept an electron pair.",
      "kind": "classify"
    },
    {
      "id": "classify-hard-13",
      "graph": {
        "name": "Multifunctional compound",
        "atoms": [
          {
            "id": "a0",
            "e": "C",
            "x": 100,
            "y": 220,
            "h": 3,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a1",
            "e": "C",
            "x": 160.6217782649107,
            "y": 185,
            "h": 0,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a2",
            "e": "C",
            "x": 221.2435565298214,
            "y": 220,
            "h": 2,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a3",
            "e": "C",
            "x": 281.8653347947321,
            "y": 185,
            "h": 1,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a4",
            "e": "C",
            "x": 342.4871130596428,
            "y": 220,
            "h": 2,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a5",
            "e": "C",
            "x": 403.1088913245535,
            "y": 185,
            "h": 2,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a6",
            "e": "O",
            "x": 160.62177826491066,
            "y": 115,
            "h": 0,
            "lp": 2,
            "charge": 0
          },
          {
            "id": "a7",
            "e": "O",
            "x": 463.7306695894642,
            "y": 220,
            "h": 1,
            "lp": 2,
            "charge": 0
          },
          {
            "id": "a8",
            "e": "N",
            "x": 281.8653347947321,
            "y": 115,
            "h": 2,
            "lp": 1,
            "charge": 0
          }
        ],
        "bonds": [
          {
            "id": "b0",
            "a": "a0",
            "b": "a1",
            "order": 1
          },
          {
            "id": "b1",
            "a": "a1",
            "b": "a2",
            "order": 1
          },
          {
            "id": "b2",
            "a": "a2",
            "b": "a3",
            "order": 1
          },
          {
            "id": "b3",
            "a": "a3",
            "b": "a4",
            "order": 1
          },
          {
            "id": "b4",
            "a": "a4",
            "b": "a5",
            "order": 1
          },
          {
            "id": "b5",
            "a": "a1",
            "b": "a6",
            "order": 2
          },
          {
            "id": "b6",
            "a": "a5",
            "b": "a7",
            "order": 1
          },
          {
            "id": "b7",
            "a": "a3",
            "b": "a8",
            "order": 1
          }
        ],
        "sites": {
          "a1": "Electrophilic",
          "a6": "Nucleophilic",
          "a7": "Nucleophilic",
          "a8": "Nucleophilic"
        }
      },
      "marked": "a7",
      "answer": "Nucleophilic",
      "prompt": "Classify the marked site.",
      "hint": "Ask whether this site can donate an electron pair, accept one, or neither.",
      "explanation": "Oxygen can donate a lone pair to an electrophile.",
      "kind": "classify"
    },
    {
      "id": "label-hard-10",
      "graph": {
        "name": "Multifunctional compound",
        "atoms": [
          {
            "id": "a0",
            "e": "C",
            "x": 100,
            "y": 220,
            "h": 3,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a1",
            "e": "C",
            "x": 160.6217782649107,
            "y": 185,
            "h": 0,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a2",
            "e": "C",
            "x": 221.2435565298214,
            "y": 220,
            "h": 2,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a3",
            "e": "C",
            "x": 281.8653347947321,
            "y": 185,
            "h": 1,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a4",
            "e": "C",
            "x": 342.4871130596428,
            "y": 220,
            "h": 2,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a5",
            "e": "C",
            "x": 403.1088913245535,
            "y": 185,
            "h": 2,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a6",
            "e": "O",
            "x": 160.62177826491066,
            "y": 115,
            "h": 0,
            "lp": 2,
            "charge": 0
          },
          {
            "id": "a7",
            "e": "O",
            "x": 463.7306695894642,
            "y": 220,
            "h": 0,
            "lp": 3,
            "charge": -1
          },
          {
            "id": "a8",
            "e": "N",
            "x": 281.8653347947321,
            "y": 115,
            "h": 2,
            "lp": 1,
            "charge": 0
          }
        ],
        "bonds": [
          {
            "id": "b0",
            "a": "a0",
            "b": "a1",
            "order": 1
          },
          {
            "id": "b1",
            "a": "a1",
            "b": "a2",
            "order": 1
          },
          {
            "id": "b2",
            "a": "a2",
            "b": "a3",
            "order": 1
          },
          {
            "id": "b3",
            "a": "a3",
            "b": "a4",
            "order": 1
          },
          {
            "id": "b4",
            "a": "a4",
            "b": "a5",
            "order": 1
          },
          {
            "id": "b5",
            "a": "a1",
            "b": "a6",
            "order": 2
          },
          {
            "id": "b6",
            "a": "a5",
            "b": "a7",
            "order": 1
          },
          {
            "id": "b7",
            "a": "a3",
            "b": "a8",
            "order": 1
          }
        ],
        "sites": {
          "a1": "Electrophilic",
          "a6": "Nucleophilic",
          "a7": "Nucleophilic",
          "a8": "Nucleophilic"
        }
      },
      "sites": {
        "a1": "Electrophilic",
        "a6": "Nucleophilic",
        "a7": "Nucleophilic",
        "a8": "Nucleophilic"
      },
      "prompt": "Label the main nucleophilic and electrophilic sites.",
      "hint": "Focus on the main heavy-atom sites and C=C \u03c0 bonds. Carbonyl and nitrile carbons, and carbons bonded to leaving groups, can accept electron pairs.",
      "explanation": "Nucleophilic sites donate electron pairs; electrophilic sites accept them. The labelled sites match these roles.",
      "kind": "label"
    },
    {
      "id": "pair-hard-19",
      "graph": {
        "name": "Electron donor",
        "atoms": [
          {
            "id": "a0",
            "e": "C",
            "h": 3,
            "lp": 0,
            "charge": 0,
            "x": 85.84454,
            "y": 189.74859
          },
          {
            "id": "a1",
            "e": "O",
            "h": 0,
            "lp": 2,
            "charge": 0,
            "x": 150.81589,
            "y": 215.80093
          },
          {
            "id": "a2",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 205.86355,
            "y": 172.56027
          },
          {
            "id": "a3",
            "e": "C",
            "h": 1,
            "lp": 0,
            "charge": 0,
            "x": 270.83489,
            "y": 198.61262
          },
          {
            "id": "a4",
            "e": "C",
            "h": 3,
            "lp": 0,
            "charge": 0,
            "x": 325.88256,
            "y": 155.37196
          },
          {
            "id": "a5",
            "e": "C",
            "h": 3,
            "lp": 0,
            "charge": 0,
            "x": 280.75857,
            "y": 267.90563
          }
        ],
        "bonds": [
          {
            "id": "b0",
            "a": "a0",
            "b": "a1",
            "order": 1
          },
          {
            "id": "b1",
            "a": "a1",
            "b": "a2",
            "order": 1
          },
          {
            "id": "b2",
            "a": "a2",
            "b": "a3",
            "order": 1
          },
          {
            "id": "b3",
            "a": "a3",
            "b": "a4",
            "order": 1
          },
          {
            "id": "b4",
            "a": "a3",
            "b": "a5",
            "order": 1
          }
        ],
        "sites": {
          "a1": "Nucleophilic"
        }
      },
      "secondGraph": {
        "name": "Electron acceptor",
        "atoms": [
          {
            "id": "a0",
            "e": "O",
            "h": 0,
            "lp": 2,
            "charge": 0,
            "x": 115.78432,
            "y": 219.33678
          },
          {
            "id": "a1",
            "e": "C",
            "h": 1,
            "lp": 0,
            "charge": 0,
            "x": 166.74305,
            "y": 171.34503
          },
          {
            "id": "a2",
            "e": "C",
            "h": 1,
            "lp": 0,
            "charge": 0,
            "x": 233.78449,
            "y": 191.48072
          },
          {
            "id": "a3",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 301.91192,
            "y": 175.39801
          },
          {
            "id": "a4",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 281.77623,
            "y": 242.43945
          }
        ],
        "bonds": [
          {
            "id": "b0",
            "a": "a0",
            "b": "a1",
            "order": 2
          },
          {
            "id": "b1",
            "a": "a1",
            "b": "a2",
            "order": 1
          },
          {
            "id": "b2",
            "a": "a2",
            "b": "a3",
            "order": 1
          },
          {
            "id": "b3",
            "a": "a3",
            "b": "a4",
            "order": 1
          },
          {
            "id": "b4",
            "a": "a4",
            "b": "a2",
            "order": 1
          }
        ],
        "sites": {
          "a1": "Electrophilic"
        }
      },
      "sites": {
        "left:a1": "Nucleophilic",
        "right:a1": "Electrophilic"
      },
      "prompt": "Select an electron donor on the left and an acceptor on the right.",
      "hint": "The donor supplies an electron pair. The acceptor is an electron-poor atom.",
      "explanation": "The donor supplies its available lone pair; the marked carbon in the other molecule can accept an electron pair.",
      "kind": "pair"
    },
    {
      "id": "classify-hard-3",
      "graph": {
        "name": "Multifunctional compound",
        "atoms": [
          {
            "id": "a0",
            "e": "C",
            "x": 100,
            "y": 220,
            "h": 3,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a1",
            "e": "C",
            "x": 160.6217782649107,
            "y": 185,
            "h": 0,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a2",
            "e": "C",
            "x": 221.2435565298214,
            "y": 220,
            "h": 2,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a3",
            "e": "C",
            "x": 281.8653347947321,
            "y": 185,
            "h": 0,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a4",
            "e": "C",
            "x": 342.4871130596428,
            "y": 220,
            "h": 2,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a5",
            "e": "C",
            "x": 403.1088913245535,
            "y": 185,
            "h": 2,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a6",
            "e": "C",
            "x": 463.73066958946424,
            "y": 220,
            "h": 2,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a7",
            "e": "C",
            "x": 524.352447854375,
            "y": 185,
            "h": 2,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a8",
            "e": "O",
            "x": 160.62177826491066,
            "y": 115,
            "h": 0,
            "lp": 2,
            "charge": 0
          },
          {
            "id": "a9",
            "e": "O",
            "x": 584.9742261192857,
            "y": 220,
            "h": 1,
            "lp": 2,
            "charge": 0
          },
          {
            "id": "a10",
            "e": "O",
            "x": 281.8653347947321,
            "y": 115,
            "h": 0,
            "lp": 2,
            "charge": 0
          }
        ],
        "bonds": [
          {
            "id": "b0",
            "a": "a0",
            "b": "a1",
            "order": 1
          },
          {
            "id": "b1",
            "a": "a1",
            "b": "a2",
            "order": 1
          },
          {
            "id": "b2",
            "a": "a2",
            "b": "a3",
            "order": 1
          },
          {
            "id": "b3",
            "a": "a3",
            "b": "a4",
            "order": 1
          },
          {
            "id": "b4",
            "a": "a4",
            "b": "a5",
            "order": 1
          },
          {
            "id": "b5",
            "a": "a5",
            "b": "a6",
            "order": 1
          },
          {
            "id": "b6",
            "a": "a6",
            "b": "a7",
            "order": 1
          },
          {
            "id": "b7",
            "a": "a1",
            "b": "a8",
            "order": 2
          },
          {
            "id": "b8",
            "a": "a7",
            "b": "a9",
            "order": 1
          },
          {
            "id": "b9",
            "a": "a3",
            "b": "a10",
            "order": 2
          }
        ],
        "sites": {
          "a1": "Electrophilic",
          "a8": "Nucleophilic",
          "a9": "Nucleophilic",
          "a3": "Electrophilic",
          "a10": "Nucleophilic"
        }
      },
      "marked": "a1",
      "answer": "Electrophilic",
      "prompt": "Classify the marked site.",
      "hint": "Ask whether this site can donate an electron pair, accept one, or neither.",
      "explanation": "The C=O bond is polarised toward oxygen, making the carbonyl carbon electrophilic.",
      "kind": "classify"
    },
    {
      "id": "classify-hard-4",
      "graph": {
        "name": "Electron acceptor",
        "atoms": [
          {
            "id": "a0",
            "e": "O",
            "h": 0,
            "lp": 2,
            "charge": 0,
            "x": 298.54059,
            "y": 139.37822
          },
          {
            "id": "a1",
            "e": "C",
            "h": 0,
            "lp": 0,
            "charge": 0,
            "x": 263.54059,
            "y": 200.0
          },
          {
            "id": "a2",
            "e": "Cl",
            "h": 0,
            "lp": 3,
            "charge": 0,
            "x": 298.54059,
            "y": 260.62178
          },
          {
            "id": "a3",
            "e": "C",
            "h": 1,
            "lp": 0,
            "charge": 0,
            "x": 193.54059,
            "y": 200.0
          },
          {
            "id": "a4",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 132.91881,
            "y": 235.0
          },
          {
            "id": "a5",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 132.91881,
            "y": 165.0
          }
        ],
        "bonds": [
          {
            "id": "b0",
            "a": "a0",
            "b": "a1",
            "order": 2
          },
          {
            "id": "b1",
            "a": "a1",
            "b": "a2",
            "order": 1
          },
          {
            "id": "b2",
            "a": "a1",
            "b": "a3",
            "order": 1
          },
          {
            "id": "b3",
            "a": "a3",
            "b": "a4",
            "order": 1
          },
          {
            "id": "b4",
            "a": "a4",
            "b": "a5",
            "order": 1
          },
          {
            "id": "b5",
            "a": "a5",
            "b": "a3",
            "order": 1
          }
        ],
        "sites": {
          "a1": "Electrophilic"
        }
      },
      "marked": "a1",
      "answer": "Electrophilic",
      "prompt": "Classify the marked site.",
      "hint": "Ask whether this site can donate an electron pair, accept one, or neither.",
      "explanation": "This site is electron-poor and can accept an electron pair.",
      "kind": "classify"
    },
    {
      "id": "pair-hard-13",
      "graph": {
        "name": "Electron donor",
        "atoms": [
          {
            "id": "a0",
            "e": "O",
            "h": 1,
            "lp": 2,
            "charge": 0,
            "x": 85.84454,
            "y": 210.25141
          },
          {
            "id": "a1",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 150.81589,
            "y": 184.19907
          },
          {
            "id": "a2",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 205.86355,
            "y": 227.43973
          },
          {
            "id": "a3",
            "e": "C",
            "h": 0,
            "lp": 0,
            "charge": 0,
            "x": 270.83489,
            "y": 201.38738
          },
          {
            "id": "a4",
            "e": "O",
            "h": 0,
            "lp": 2,
            "charge": 0,
            "x": 280.75857,
            "y": 132.09437
          },
          {
            "id": "a5",
            "e": "C",
            "h": 3,
            "lp": 0,
            "charge": 0,
            "x": 325.88256,
            "y": 244.62804
          }
        ],
        "bonds": [
          {
            "id": "b0",
            "a": "a0",
            "b": "a1",
            "order": 1
          },
          {
            "id": "b1",
            "a": "a1",
            "b": "a2",
            "order": 1
          },
          {
            "id": "b2",
            "a": "a2",
            "b": "a3",
            "order": 1
          },
          {
            "id": "b3",
            "a": "a3",
            "b": "a4",
            "order": 2
          },
          {
            "id": "b4",
            "a": "a3",
            "b": "a5",
            "order": 1
          }
        ],
        "sites": {
          "a0": "Nucleophilic"
        }
      },
      "secondGraph": {
        "name": "Electron acceptor",
        "atoms": [
          {
            "id": "a0",
            "e": "O",
            "h": 0,
            "lp": 2,
            "charge": 0,
            "x": 45.51646,
            "y": 201.862
          },
          {
            "id": "a1",
            "e": "C",
            "h": 1,
            "lp": 0,
            "charge": 0,
            "x": 113.28925,
            "y": 219.37913
          },
          {
            "id": "a2",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 162.34592,
            "y": 169.44474
          },
          {
            "id": "a3",
            "e": "C",
            "h": 1,
            "lp": 0,
            "charge": 0,
            "x": 230.1187,
            "y": 186.96187
          },
          {
            "id": "a4",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 284.1262,
            "y": 142.42884
          },
          {
            "id": "a5",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 343.16886,
            "y": 180.03156
          },
          {
            "id": "a6",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 325.65173,
            "y": 247.80435
          },
          {
            "id": "a7",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 255.78289,
            "y": 252.08751
          }
        ],
        "bonds": [
          {
            "id": "b0",
            "a": "a0",
            "b": "a1",
            "order": 2
          },
          {
            "id": "b1",
            "a": "a1",
            "b": "a2",
            "order": 1
          },
          {
            "id": "b2",
            "a": "a2",
            "b": "a3",
            "order": 1
          },
          {
            "id": "b3",
            "a": "a3",
            "b": "a4",
            "order": 1
          },
          {
            "id": "b4",
            "a": "a4",
            "b": "a5",
            "order": 1
          },
          {
            "id": "b5",
            "a": "a5",
            "b": "a6",
            "order": 1
          },
          {
            "id": "b6",
            "a": "a6",
            "b": "a7",
            "order": 1
          },
          {
            "id": "b7",
            "a": "a7",
            "b": "a3",
            "order": 1
          }
        ],
        "sites": {
          "a1": "Electrophilic"
        }
      },
      "sites": {
        "left:a0": "Nucleophilic",
        "right:a1": "Electrophilic"
      },
      "prompt": "Select an electron donor on the left and an acceptor on the right.",
      "hint": "The donor supplies an electron pair. The acceptor is an electron-poor atom.",
      "explanation": "The donor supplies its available lone pair; the marked carbon in the other molecule can accept an electron pair.",
      "kind": "pair"
    },
    {
      "id": "pair-hard-14",
      "graph": {
        "name": "Electron donor",
        "atoms": [
          {
            "id": "a0",
            "e": "C",
            "h": 3,
            "lp": 0,
            "charge": 0,
            "x": 379.17633,
            "y": 197.74502
          },
          {
            "id": "a1",
            "e": "O",
            "h": 0,
            "lp": 2,
            "charge": 0,
            "x": 319.02612,
            "y": 161.94064
          },
          {
            "id": "a2",
            "e": "C",
            "h": 0,
            "lp": 0,
            "charge": 0,
            "x": 257.94352,
            "y": 196.13006
          },
          {
            "id": "a3",
            "e": "O",
            "h": 0,
            "lp": 2,
            "charge": 0,
            "x": 257.01113,
            "y": 266.12385
          },
          {
            "id": "a4",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 197.79332,
            "y": 160.32569
          },
          {
            "id": "a5",
            "e": "C",
            "h": 0,
            "lp": 0,
            "charge": 0,
            "x": 136.71072,
            "y": 194.51511
          },
          {
            "id": "a6",
            "e": "O",
            "h": 0,
            "lp": 2,
            "charge": 0,
            "x": 135.77833,
            "y": 264.5089
          },
          {
            "id": "a7",
            "e": "C",
            "h": 3,
            "lp": 0,
            "charge": 0,
            "x": 76.56052,
            "y": 158.71073
          }
        ],
        "bonds": [
          {
            "id": "b0",
            "a": "a0",
            "b": "a1",
            "order": 1
          },
          {
            "id": "b1",
            "a": "a1",
            "b": "a2",
            "order": 1
          },
          {
            "id": "b2",
            "a": "a2",
            "b": "a3",
            "order": 2
          },
          {
            "id": "b3",
            "a": "a2",
            "b": "a4",
            "order": 1
          },
          {
            "id": "b4",
            "a": "a4",
            "b": "a5",
            "order": 1
          },
          {
            "id": "b5",
            "a": "a5",
            "b": "a6",
            "order": 2
          },
          {
            "id": "b6",
            "a": "a5",
            "b": "a7",
            "order": 1
          }
        ],
        "sites": {
          "a1": "Nucleophilic"
        }
      },
      "secondGraph": {
        "name": "Electron acceptor",
        "atoms": [
          {
            "id": "a0",
            "e": "C",
            "h": 3,
            "lp": 0,
            "charge": 0,
            "x": 327.21597,
            "y": 139.37822
          },
          {
            "id": "a1",
            "e": "C",
            "h": 0,
            "lp": 0,
            "charge": 0,
            "x": 292.21597,
            "y": 200.0
          },
          {
            "id": "a2",
            "e": "O",
            "h": 0,
            "lp": 2,
            "charge": 0,
            "x": 327.21597,
            "y": 260.62178
          },
          {
            "id": "a3",
            "e": "C",
            "h": 1,
            "lp": 0,
            "charge": 0,
            "x": 222.21597,
            "y": 200.0
          },
          {
            "id": "a4",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 181.07101,
            "y": 256.63119
          },
          {
            "id": "a5",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 114.49705,
            "y": 235.0
          },
          {
            "id": "a6",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 114.49705,
            "y": 165.0
          },
          {
            "id": "a7",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 181.07101,
            "y": 143.36881
          }
        ],
        "bonds": [
          {
            "id": "b0",
            "a": "a0",
            "b": "a1",
            "order": 1
          },
          {
            "id": "b1",
            "a": "a1",
            "b": "a2",
            "order": 2
          },
          {
            "id": "b2",
            "a": "a1",
            "b": "a3",
            "order": 1
          },
          {
            "id": "b3",
            "a": "a3",
            "b": "a4",
            "order": 1
          },
          {
            "id": "b4",
            "a": "a4",
            "b": "a5",
            "order": 1
          },
          {
            "id": "b5",
            "a": "a5",
            "b": "a6",
            "order": 1
          },
          {
            "id": "b6",
            "a": "a6",
            "b": "a7",
            "order": 1
          },
          {
            "id": "b7",
            "a": "a7",
            "b": "a3",
            "order": 1
          }
        ],
        "sites": {
          "a1": "Electrophilic"
        }
      },
      "sites": {
        "left:a1": "Nucleophilic",
        "right:a1": "Electrophilic"
      },
      "prompt": "Select an electron donor on the left and an acceptor on the right.",
      "hint": "The donor supplies an electron pair. The acceptor is an electron-poor atom.",
      "explanation": "The donor supplies its available lone pair; the marked carbon in the other molecule can accept an electron pair.",
      "kind": "pair"
    },
    {
      "id": "pair-hard-9",
      "graph": {
        "name": "Cyclic amine",
        "atoms": [
          {
            "id": "a0",
            "e": "N",
            "x": 220,
            "y": 140.45444341535722,
            "h": 1,
            "lp": 1,
            "charge": 0
          },
          {
            "id": "a1",
            "e": "C",
            "x": 276.6311896062463,
            "y": 181.59941107583032,
            "h": 2,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a2",
            "e": "C",
            "x": 255,
            "y": 248.17336721649107,
            "h": 2,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a3",
            "e": "C",
            "x": 185,
            "y": 248.17336721649107,
            "h": 2,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a4",
            "e": "C",
            "x": 163.36881039375368,
            "y": 181.59941107583035,
            "h": 2,
            "lp": 0,
            "charge": 0
          }
        ],
        "bonds": [
          {
            "id": "b0",
            "a": "a0",
            "b": "a1",
            "order": 1
          },
          {
            "id": "b1",
            "a": "a1",
            "b": "a2",
            "order": 1
          },
          {
            "id": "b2",
            "a": "a2",
            "b": "a3",
            "order": 1
          },
          {
            "id": "b3",
            "a": "a3",
            "b": "a4",
            "order": 1
          },
          {
            "id": "b4",
            "a": "a4",
            "b": "a0",
            "order": 1
          }
        ],
        "sites": {
          "a0": "Nucleophilic"
        }
      },
      "secondGraph": {
        "name": "Aldehyde",
        "atoms": [
          {
            "id": "a0",
            "e": "C",
            "x": 100,
            "y": 220,
            "h": 3,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a1",
            "e": "C",
            "x": 160.6217782649107,
            "y": 185,
            "h": 2,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a2",
            "e": "C",
            "x": 221.2435565298214,
            "y": 220,
            "h": 2,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a3",
            "e": "C",
            "x": 281.8653347947321,
            "y": 185,
            "h": 1,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a4",
            "e": "O",
            "x": 281.8653347947321,
            "y": 115,
            "h": 0,
            "lp": 2,
            "charge": 0
          }
        ],
        "bonds": [
          {
            "id": "b0",
            "a": "a0",
            "b": "a1",
            "order": 1
          },
          {
            "id": "b1",
            "a": "a1",
            "b": "a2",
            "order": 1
          },
          {
            "id": "b2",
            "a": "a2",
            "b": "a3",
            "order": 1
          },
          {
            "id": "b3",
            "a": "a3",
            "b": "a4",
            "order": 2
          }
        ],
        "sites": {
          "a3": "Electrophilic",
          "a4": "Nucleophilic"
        }
      },
      "sites": {
        "left:a0": "Nucleophilic",
        "right:a3": "Electrophilic"
      },
      "prompt": "Select an electron donor on the left and an acceptor on the right.",
      "hint": "The donor supplies an electron pair. The acceptor is an electron-poor atom.",
      "explanation": "The selected nucleophilic site donates an electron pair to the selected electrophilic site.",
      "kind": "pair"
    },
    {
      "id": "pair-hard-3",
      "graph": {
        "name": "Electron donor",
        "atoms": [
          {
            "id": "a0",
            "e": "O",
            "h": 0,
            "lp": 3,
            "charge": -1,
            "x": 316.99485,
            "y": 200.0
          },
          {
            "id": "a1",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 256.37307,
            "y": 235.0
          },
          {
            "id": "a2",
            "e": "C",
            "h": 1,
            "lp": 0,
            "charge": 0,
            "x": 195.75129,
            "y": 200.0
          },
          {
            "id": "a3",
            "e": "C",
            "h": 3,
            "lp": 0,
            "charge": 0,
            "x": 135.12951,
            "y": 235.0
          },
          {
            "id": "a4",
            "e": "C",
            "h": 3,
            "lp": 0,
            "charge": 0,
            "x": 195.75129,
            "y": 130.0
          }
        ],
        "bonds": [
          {
            "id": "b0",
            "a": "a0",
            "b": "a1",
            "order": 1
          },
          {
            "id": "b1",
            "a": "a1",
            "b": "a2",
            "order": 1
          },
          {
            "id": "b2",
            "a": "a2",
            "b": "a3",
            "order": 1
          },
          {
            "id": "b3",
            "a": "a2",
            "b": "a4",
            "order": 1
          }
        ],
        "sites": {
          "a0": "Nucleophilic"
        }
      },
      "secondGraph": {
        "name": "Electron acceptor",
        "atoms": [
          {
            "id": "a0",
            "e": "O",
            "h": 0,
            "lp": 2,
            "charge": 0,
            "x": 341.24356,
            "y": 240.0
          },
          {
            "id": "a1",
            "e": "C",
            "h": 0,
            "lp": 0,
            "charge": 0,
            "x": 280.62178,
            "y": 205.0
          },
          {
            "id": "a2",
            "e": "Cl",
            "h": 0,
            "lp": 3,
            "charge": 0,
            "x": 280.62178,
            "y": 135.0
          },
          {
            "id": "a3",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 220.0,
            "y": 240.0
          },
          {
            "id": "a4",
            "e": "C",
            "h": 1,
            "lp": 0,
            "charge": 0,
            "x": 159.37822,
            "y": 205.0
          },
          {
            "id": "a5",
            "e": "C",
            "h": 3,
            "lp": 0,
            "charge": 0,
            "x": 98.75644,
            "y": 240.0
          },
          {
            "id": "a6",
            "e": "C",
            "h": 3,
            "lp": 0,
            "charge": 0,
            "x": 159.37822,
            "y": 135.0
          }
        ],
        "bonds": [
          {
            "id": "b0",
            "a": "a0",
            "b": "a1",
            "order": 2
          },
          {
            "id": "b1",
            "a": "a1",
            "b": "a2",
            "order": 1
          },
          {
            "id": "b2",
            "a": "a1",
            "b": "a3",
            "order": 1
          },
          {
            "id": "b3",
            "a": "a3",
            "b": "a4",
            "order": 1
          },
          {
            "id": "b4",
            "a": "a4",
            "b": "a5",
            "order": 1
          },
          {
            "id": "b5",
            "a": "a4",
            "b": "a6",
            "order": 1
          }
        ],
        "sites": {
          "a1": "Electrophilic"
        }
      },
      "sites": {
        "left:a0": "Nucleophilic",
        "right:a1": "Electrophilic"
      },
      "prompt": "Select an electron donor on the left and an acceptor on the right.",
      "hint": "The donor supplies an electron pair. The acceptor is an electron-poor atom.",
      "explanation": "The donor supplies its available lone pair; the marked carbon in the other molecule can accept an electron pair.",
      "kind": "pair"
    },
    {
      "id": "label-hard-19",
      "graph": {
        "name": "Multifunctional compound",
        "atoms": [
          {
            "id": "a0",
            "e": "C",
            "x": 100,
            "y": 220,
            "h": 3,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a1",
            "e": "C",
            "x": 160.6217782649107,
            "y": 185,
            "h": 0,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a2",
            "e": "C",
            "x": 221.2435565298214,
            "y": 220,
            "h": 2,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a3",
            "e": "C",
            "x": 281.8653347947321,
            "y": 185,
            "h": 1,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a4",
            "e": "C",
            "x": 342.4871130596428,
            "y": 220,
            "h": 2,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a5",
            "e": "C",
            "x": 403.1088913245535,
            "y": 185,
            "h": 2,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a6",
            "e": "O",
            "x": 160.62177826491066,
            "y": 115,
            "h": 0,
            "lp": 2,
            "charge": 0
          },
          {
            "id": "a7",
            "e": "O",
            "x": 463.7306695894642,
            "y": 220,
            "h": 1,
            "lp": 2,
            "charge": 0
          },
          {
            "id": "a8",
            "e": "N",
            "x": 281.8653347947321,
            "y": 115,
            "h": 2,
            "lp": 1,
            "charge": 0
          }
        ],
        "bonds": [
          {
            "id": "b0",
            "a": "a0",
            "b": "a1",
            "order": 1
          },
          {
            "id": "b1",
            "a": "a1",
            "b": "a2",
            "order": 1
          },
          {
            "id": "b2",
            "a": "a2",
            "b": "a3",
            "order": 1
          },
          {
            "id": "b3",
            "a": "a3",
            "b": "a4",
            "order": 1
          },
          {
            "id": "b4",
            "a": "a4",
            "b": "a5",
            "order": 1
          },
          {
            "id": "b5",
            "a": "a1",
            "b": "a6",
            "order": 2
          },
          {
            "id": "b6",
            "a": "a5",
            "b": "a7",
            "order": 1
          },
          {
            "id": "b7",
            "a": "a3",
            "b": "a8",
            "order": 1
          }
        ],
        "sites": {
          "a1": "Electrophilic",
          "a6": "Nucleophilic",
          "a7": "Nucleophilic",
          "a8": "Nucleophilic"
        }
      },
      "sites": {
        "a1": "Electrophilic",
        "a6": "Nucleophilic",
        "a7": "Nucleophilic",
        "a8": "Nucleophilic"
      },
      "prompt": "Label the main nucleophilic and electrophilic sites.",
      "hint": "Focus on the main heavy-atom sites and C=C \u03c0 bonds. Carbonyl and nitrile carbons, and carbons bonded to leaving groups, can accept electron pairs.",
      "explanation": "Nucleophilic sites donate electron pairs; electrophilic sites accept them. The labelled sites match these roles.",
      "kind": "label"
    },
    {
      "id": "classify-hard-11",
      "graph": {
        "name": "Multifunctional compound",
        "atoms": [
          {
            "id": "a0",
            "e": "C",
            "x": 100,
            "y": 220,
            "h": 3,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a1",
            "e": "C",
            "x": 160.6217782649107,
            "y": 185,
            "h": 0,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a2",
            "e": "C",
            "x": 221.2435565298214,
            "y": 220,
            "h": 2,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a3",
            "e": "C",
            "x": 281.8653347947321,
            "y": 185,
            "h": 1,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a4",
            "e": "C",
            "x": 342.4871130596428,
            "y": 220,
            "h": 1,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a5",
            "e": "C",
            "x": 403.1088913245535,
            "y": 185,
            "h": 2,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a6",
            "e": "C",
            "x": 463.73066958946424,
            "y": 220,
            "h": 2,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a7",
            "e": "O",
            "x": 160.62177826491066,
            "y": 115,
            "h": 0,
            "lp": 2,
            "charge": 0
          },
          {
            "id": "a8",
            "e": "O",
            "x": 524.352447854375,
            "y": 185,
            "h": 1,
            "lp": 2,
            "charge": 0
          }
        ],
        "bonds": [
          {
            "id": "b0",
            "a": "a0",
            "b": "a1",
            "order": 1
          },
          {
            "id": "b1",
            "a": "a1",
            "b": "a2",
            "order": 1
          },
          {
            "id": "b2",
            "a": "a2",
            "b": "a3",
            "order": 1
          },
          {
            "id": "b3",
            "a": "a3",
            "b": "a4",
            "order": 2
          },
          {
            "id": "b4",
            "a": "a4",
            "b": "a5",
            "order": 1
          },
          {
            "id": "b5",
            "a": "a5",
            "b": "a6",
            "order": 1
          },
          {
            "id": "b6",
            "a": "a1",
            "b": "a7",
            "order": 2
          },
          {
            "id": "b7",
            "a": "a6",
            "b": "a8",
            "order": 1
          }
        ],
        "sites": {
          "a1": "Electrophilic",
          "a7": "Nucleophilic",
          "a8": "Nucleophilic",
          "b3": "Nucleophilic"
        }
      },
      "marked": "a1",
      "answer": "Electrophilic",
      "prompt": "Classify the marked site.",
      "hint": "Ask whether this site can donate an electron pair, accept one, or neither.",
      "explanation": "The C=O bond is polarised toward oxygen, making the carbonyl carbon electrophilic.",
      "kind": "classify"
    },
    {
      "id": "label-hard-5",
      "graph": {
        "name": "Multifunctional compound",
        "atoms": [
          {
            "id": "a0",
            "e": "C",
            "x": 100,
            "y": 220,
            "h": 3,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a1",
            "e": "C",
            "x": 160.6217782649107,
            "y": 185,
            "h": 0,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a2",
            "e": "C",
            "x": 221.2435565298214,
            "y": 220,
            "h": 2,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a3",
            "e": "C",
            "x": 281.8653347947321,
            "y": 185,
            "h": 1,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a4",
            "e": "C",
            "x": 342.4871130596428,
            "y": 220,
            "h": 1,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a5",
            "e": "C",
            "x": 403.1088913245535,
            "y": 185,
            "h": 2,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a6",
            "e": "C",
            "x": 463.73066958946424,
            "y": 220,
            "h": 2,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a7",
            "e": "O",
            "x": 160.62177826491066,
            "y": 115,
            "h": 0,
            "lp": 2,
            "charge": 0
          },
          {
            "id": "a8",
            "e": "O",
            "x": 524.352447854375,
            "y": 185,
            "h": 1,
            "lp": 2,
            "charge": 0
          }
        ],
        "bonds": [
          {
            "id": "b0",
            "a": "a0",
            "b": "a1",
            "order": 1
          },
          {
            "id": "b1",
            "a": "a1",
            "b": "a2",
            "order": 1
          },
          {
            "id": "b2",
            "a": "a2",
            "b": "a3",
            "order": 1
          },
          {
            "id": "b3",
            "a": "a3",
            "b": "a4",
            "order": 2
          },
          {
            "id": "b4",
            "a": "a4",
            "b": "a5",
            "order": 1
          },
          {
            "id": "b5",
            "a": "a5",
            "b": "a6",
            "order": 1
          },
          {
            "id": "b6",
            "a": "a1",
            "b": "a7",
            "order": 2
          },
          {
            "id": "b7",
            "a": "a6",
            "b": "a8",
            "order": 1
          }
        ],
        "sites": {
          "a1": "Electrophilic",
          "a7": "Nucleophilic",
          "a8": "Nucleophilic",
          "b3": "Nucleophilic"
        }
      },
      "sites": {
        "a1": "Electrophilic",
        "a7": "Nucleophilic",
        "a8": "Nucleophilic",
        "b3": "Nucleophilic"
      },
      "prompt": "Label the main nucleophilic and electrophilic sites.",
      "hint": "Focus on the main heavy-atom sites and C=C \u03c0 bonds. Carbonyl and nitrile carbons, and carbons bonded to leaving groups, can accept electron pairs.",
      "explanation": "Nucleophilic sites donate electron pairs; electrophilic sites accept them. The labelled sites match these roles.",
      "kind": "label"
    },
    {
      "id": "classify-hard-19",
      "graph": {
        "name": "Electron acceptor",
        "atoms": [
          {
            "id": "a0",
            "e": "O",
            "h": 0,
            "lp": 2,
            "charge": 0,
            "x": 321.0363,
            "y": 200.0
          },
          {
            "id": "a1",
            "e": "C",
            "h": 1,
            "lp": 0,
            "charge": 0,
            "x": 260.41452,
            "y": 235.0
          },
          {
            "id": "a2",
            "e": "C",
            "h": 0,
            "lp": 0,
            "charge": 0,
            "x": 199.79274,
            "y": 200.0
          },
          {
            "id": "a3",
            "e": "C",
            "h": 3,
            "lp": 0,
            "charge": 0,
            "x": 164.79274,
            "y": 260.62178
          },
          {
            "id": "a4",
            "e": "C",
            "h": 3,
            "lp": 0,
            "charge": 0,
            "x": 234.79274,
            "y": 139.37822
          },
          {
            "id": "a5",
            "e": "C",
            "h": 3,
            "lp": 0,
            "charge": 0,
            "x": 139.17096,
            "y": 165.0
          }
        ],
        "bonds": [
          {
            "id": "b0",
            "a": "a0",
            "b": "a1",
            "order": 2
          },
          {
            "id": "b1",
            "a": "a1",
            "b": "a2",
            "order": 1
          },
          {
            "id": "b2",
            "a": "a2",
            "b": "a3",
            "order": 1
          },
          {
            "id": "b3",
            "a": "a2",
            "b": "a4",
            "order": 1
          },
          {
            "id": "b4",
            "a": "a2",
            "b": "a5",
            "order": 1
          }
        ],
        "sites": {
          "a1": "Electrophilic"
        }
      },
      "marked": "a1",
      "answer": "Electrophilic",
      "prompt": "Classify the marked site.",
      "hint": "Ask whether this site can donate an electron pair, accept one, or neither.",
      "explanation": "This site is electron-poor and can accept an electron pair.",
      "kind": "classify"
    },
    {
      "id": "pair-hard-11",
      "graph": {
        "name": "Electron donor",
        "atoms": [
          {
            "id": "a0",
            "e": "O",
            "h": 0,
            "lp": 3,
            "charge": -1,
            "x": 115.78432,
            "y": 219.33678
          },
          {
            "id": "a1",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 166.74305,
            "y": 171.34503
          },
          {
            "id": "a2",
            "e": "C",
            "h": 1,
            "lp": 0,
            "charge": 0,
            "x": 233.78449,
            "y": 191.48072
          },
          {
            "id": "a3",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 301.91192,
            "y": 175.39801
          },
          {
            "id": "a4",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 281.77623,
            "y": 242.43945
          }
        ],
        "bonds": [
          {
            "id": "b0",
            "a": "a0",
            "b": "a1",
            "order": 1
          },
          {
            "id": "b1",
            "a": "a1",
            "b": "a2",
            "order": 1
          },
          {
            "id": "b2",
            "a": "a2",
            "b": "a3",
            "order": 1
          },
          {
            "id": "b3",
            "a": "a3",
            "b": "a4",
            "order": 1
          },
          {
            "id": "b4",
            "a": "a4",
            "b": "a2",
            "order": 1
          }
        ],
        "sites": {
          "a0": "Nucleophilic"
        }
      },
      "secondGraph": {
        "name": "Electron acceptor",
        "atoms": [
          {
            "id": "a0",
            "e": "O",
            "h": 0,
            "lp": 2,
            "charge": 0,
            "x": 76.02865,
            "y": 221.91032
          },
          {
            "id": "a1",
            "e": "C",
            "h": 1,
            "lp": 0,
            "charge": 0,
            "x": 123.50674,
            "y": 170.47268
          },
          {
            "id": "a2",
            "e": "C",
            "h": 1,
            "lp": 0,
            "charge": 0,
            "x": 191.79209,
            "y": 185.87109
          },
          {
            "id": "a3",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 239.27018,
            "y": 134.43345
          },
          {
            "id": "a4",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 307.55553,
            "y": 149.83186
          },
          {
            "id": "a5",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 328.36278,
            "y": 216.66791
          },
          {
            "id": "a6",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 280.88469,
            "y": 268.10555
          },
          {
            "id": "a7",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 212.59934,
            "y": 252.70714
          }
        ],
        "bonds": [
          {
            "id": "b0",
            "a": "a0",
            "b": "a1",
            "order": 2
          },
          {
            "id": "b1",
            "a": "a1",
            "b": "a2",
            "order": 1
          },
          {
            "id": "b2",
            "a": "a2",
            "b": "a3",
            "order": 1
          },
          {
            "id": "b3",
            "a": "a3",
            "b": "a4",
            "order": 1
          },
          {
            "id": "b4",
            "a": "a4",
            "b": "a5",
            "order": 1
          },
          {
            "id": "b5",
            "a": "a5",
            "b": "a6",
            "order": 1
          },
          {
            "id": "b6",
            "a": "a6",
            "b": "a7",
            "order": 1
          },
          {
            "id": "b7",
            "a": "a7",
            "b": "a2",
            "order": 1
          }
        ],
        "sites": {
          "a1": "Electrophilic"
        }
      },
      "sites": {
        "left:a0": "Nucleophilic",
        "right:a1": "Electrophilic"
      },
      "prompt": "Select an electron donor on the left and an acceptor on the right.",
      "hint": "The donor supplies an electron pair. The acceptor is an electron-poor atom.",
      "explanation": "The donor supplies its available lone pair; the marked carbon in the other molecule can accept an electron pair.",
      "kind": "pair"
    },
    {
      "id": "label-hard-11",
      "graph": {
        "name": "Electron acceptor",
        "atoms": [
          {
            "id": "a0",
            "e": "C",
            "h": 3,
            "lp": 0,
            "charge": 0,
            "x": 302.81089,
            "y": 200.0
          },
          {
            "id": "a1",
            "e": "C",
            "h": 1,
            "lp": 0,
            "charge": 0,
            "x": 232.81089,
            "y": 200.0
          },
          {
            "id": "a2",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 172.18911,
            "y": 235.0
          },
          {
            "id": "a3",
            "e": "O",
            "h": 0,
            "lp": 2,
            "charge": 0,
            "x": 172.18911,
            "y": 165.0
          }
        ],
        "bonds": [
          {
            "id": "b0",
            "a": "a0",
            "b": "a1",
            "order": 1
          },
          {
            "id": "b1",
            "a": "a1",
            "b": "a2",
            "order": 1
          },
          {
            "id": "b2",
            "a": "a2",
            "b": "a3",
            "order": 1
          },
          {
            "id": "b3",
            "a": "a3",
            "b": "a1",
            "order": 1
          }
        ],
        "sites": {
          "a1": "Electrophilic"
        }
      },
      "sites": {
        "a1": "Electrophilic"
      },
      "prompt": "Label the main nucleophilic and electrophilic sites.",
      "hint": "Focus on the main heavy-atom sites and C=C \u03c0 bonds. Carbonyl and nitrile carbons, and carbons bonded to leaving groups, can accept electron pairs.",
      "explanation": "Label the electron-pair donor or acceptor shown; a formal charge alone is not the complete test.",
      "kind": "label"
    },
    {
      "id": "label-hard-12",
      "graph": {
        "name": "Electron donor",
        "atoms": [
          {
            "id": "a0",
            "e": "O",
            "h": 0,
            "lp": 3,
            "charge": -1,
            "x": 76.02865,
            "y": 221.91032
          },
          {
            "id": "a1",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 123.50674,
            "y": 170.47268
          },
          {
            "id": "a2",
            "e": "C",
            "h": 1,
            "lp": 0,
            "charge": 0,
            "x": 191.79209,
            "y": 185.87109
          },
          {
            "id": "a3",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 239.27018,
            "y": 134.43345
          },
          {
            "id": "a4",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 307.55553,
            "y": 149.83186
          },
          {
            "id": "a5",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 328.36278,
            "y": 216.66791
          },
          {
            "id": "a6",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 280.88469,
            "y": 268.10555
          },
          {
            "id": "a7",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 212.59934,
            "y": 252.70714
          }
        ],
        "bonds": [
          {
            "id": "b0",
            "a": "a0",
            "b": "a1",
            "order": 1
          },
          {
            "id": "b1",
            "a": "a1",
            "b": "a2",
            "order": 1
          },
          {
            "id": "b2",
            "a": "a2",
            "b": "a3",
            "order": 1
          },
          {
            "id": "b3",
            "a": "a3",
            "b": "a4",
            "order": 1
          },
          {
            "id": "b4",
            "a": "a4",
            "b": "a5",
            "order": 1
          },
          {
            "id": "b5",
            "a": "a5",
            "b": "a6",
            "order": 1
          },
          {
            "id": "b6",
            "a": "a6",
            "b": "a7",
            "order": 1
          },
          {
            "id": "b7",
            "a": "a7",
            "b": "a2",
            "order": 1
          }
        ],
        "sites": {
          "a0": "Nucleophilic"
        }
      },
      "sites": {
        "a0": "Nucleophilic"
      },
      "prompt": "Label the main nucleophilic and electrophilic sites.",
      "hint": "Focus on the main heavy-atom sites and C=C \u03c0 bonds. Carbonyl and nitrile carbons, and carbons bonded to leaving groups, can accept electron pairs.",
      "explanation": "Label the electron-pair donor or acceptor shown; a formal charge alone is not the complete test.",
      "kind": "label"
    },
    {
      "id": "pair-hard-18",
      "graph": {
        "name": "Electron donor",
        "atoms": [
          {
            "id": "a0",
            "e": "O",
            "h": 0,
            "lp": 3,
            "charge": -1,
            "x": 354.15546,
            "y": 210.25141
          },
          {
            "id": "a1",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 289.18411,
            "y": 184.19907
          },
          {
            "id": "a2",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 234.13645,
            "y": 227.43973
          },
          {
            "id": "a3",
            "e": "C",
            "h": 1,
            "lp": 0,
            "charge": 0,
            "x": 169.16511,
            "y": 201.38738
          },
          {
            "id": "a4",
            "e": "C",
            "h": 3,
            "lp": 0,
            "charge": 0,
            "x": 114.11744,
            "y": 244.62804
          },
          {
            "id": "a5",
            "e": "C",
            "h": 3,
            "lp": 0,
            "charge": 0,
            "x": 159.24143,
            "y": 132.09437
          }
        ],
        "bonds": [
          {
            "id": "b0",
            "a": "a0",
            "b": "a1",
            "order": 1
          },
          {
            "id": "b1",
            "a": "a1",
            "b": "a2",
            "order": 1
          },
          {
            "id": "b2",
            "a": "a2",
            "b": "a3",
            "order": 1
          },
          {
            "id": "b3",
            "a": "a3",
            "b": "a4",
            "order": 1
          },
          {
            "id": "b4",
            "a": "a3",
            "b": "a5",
            "order": 1
          }
        ],
        "sites": {
          "a0": "Nucleophilic"
        }
      },
      "secondGraph": {
        "name": "Electron acceptor",
        "atoms": [
          {
            "id": "a0",
            "e": "C",
            "h": 3,
            "lp": 0,
            "charge": 0,
            "x": 98.75644,
            "y": 160.0
          },
          {
            "id": "a1",
            "e": "C",
            "h": 0,
            "lp": 0,
            "charge": 0,
            "x": 159.37822,
            "y": 195.0
          },
          {
            "id": "a2",
            "e": "O",
            "h": 0,
            "lp": 2,
            "charge": 0,
            "x": 159.37822,
            "y": 265.0
          },
          {
            "id": "a3",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 220.0,
            "y": 160.0
          },
          {
            "id": "a4",
            "e": "C",
            "h": 1,
            "lp": 0,
            "charge": 0,
            "x": 280.62178,
            "y": 195.0
          },
          {
            "id": "a5",
            "e": "C",
            "h": 3,
            "lp": 0,
            "charge": 0,
            "x": 341.24356,
            "y": 160.0
          },
          {
            "id": "a6",
            "e": "C",
            "h": 3,
            "lp": 0,
            "charge": 0,
            "x": 280.62178,
            "y": 265.0
          }
        ],
        "bonds": [
          {
            "id": "b0",
            "a": "a0",
            "b": "a1",
            "order": 1
          },
          {
            "id": "b1",
            "a": "a1",
            "b": "a2",
            "order": 2
          },
          {
            "id": "b2",
            "a": "a1",
            "b": "a3",
            "order": 1
          },
          {
            "id": "b3",
            "a": "a3",
            "b": "a4",
            "order": 1
          },
          {
            "id": "b4",
            "a": "a4",
            "b": "a5",
            "order": 1
          },
          {
            "id": "b5",
            "a": "a4",
            "b": "a6",
            "order": 1
          }
        ],
        "sites": {
          "a1": "Electrophilic"
        }
      },
      "sites": {
        "left:a0": "Nucleophilic",
        "right:a1": "Electrophilic"
      },
      "prompt": "Select an electron donor on the left and an acceptor on the right.",
      "hint": "The donor supplies an electron pair. The acceptor is an electron-poor atom.",
      "explanation": "The donor supplies its available lone pair; the marked carbon in the other molecule can accept an electron pair.",
      "kind": "pair"
    },
    {
      "id": "pair-hard-15",
      "graph": {
        "name": "Electron donor",
        "atoms": [
          {
            "id": "a0",
            "e": "O",
            "h": 0,
            "lp": 3,
            "charge": -1,
            "x": 393.74106,
            "y": 185.53084
          },
          {
            "id": "a1",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 335.24975,
            "y": 223.98557
          },
          {
            "id": "a2",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 272.70132,
            "y": 192.55798
          },
          {
            "id": "a3",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 214.21001,
            "y": 231.01271
          },
          {
            "id": "a4",
            "e": "C",
            "h": 0,
            "lp": 0,
            "charge": 0,
            "x": 151.66157,
            "y": 199.58512
          },
          {
            "id": "a5",
            "e": "C",
            "h": 3,
            "lp": 0,
            "charge": 0,
            "x": 120.23398,
            "y": 262.13355
          },
          {
            "id": "a6",
            "e": "C",
            "h": 3,
            "lp": 0,
            "charge": 0,
            "x": 183.08917,
            "y": 137.03669
          },
          {
            "id": "a7",
            "e": "C",
            "h": 3,
            "lp": 0,
            "charge": 0,
            "x": 89.11314,
            "y": 168.15753
          }
        ],
        "bonds": [
          {
            "id": "b0",
            "a": "a0",
            "b": "a1",
            "order": 1
          },
          {
            "id": "b1",
            "a": "a1",
            "b": "a2",
            "order": 1
          },
          {
            "id": "b2",
            "a": "a2",
            "b": "a3",
            "order": 1
          },
          {
            "id": "b3",
            "a": "a3",
            "b": "a4",
            "order": 1
          },
          {
            "id": "b4",
            "a": "a4",
            "b": "a5",
            "order": 1
          },
          {
            "id": "b5",
            "a": "a4",
            "b": "a6",
            "order": 1
          },
          {
            "id": "b6",
            "a": "a4",
            "b": "a7",
            "order": 1
          }
        ],
        "sites": {
          "a0": "Nucleophilic"
        }
      },
      "secondGraph": {
        "name": "Electron acceptor",
        "atoms": [
          {
            "id": "a0",
            "e": "C",
            "h": 3,
            "lp": 0,
            "charge": 0,
            "x": 298.54059,
            "y": 139.37822
          },
          {
            "id": "a1",
            "e": "C",
            "h": 1,
            "lp": 0,
            "charge": 0,
            "x": 263.54059,
            "y": 200.0
          },
          {
            "id": "a2",
            "e": "C",
            "h": 3,
            "lp": 0,
            "charge": 0,
            "x": 298.54059,
            "y": 260.62178
          },
          {
            "id": "a3",
            "e": "C",
            "h": 1,
            "lp": 0,
            "charge": 0,
            "x": 193.54059,
            "y": 200.0
          },
          {
            "id": "a4",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 132.91881,
            "y": 235.0
          },
          {
            "id": "a5",
            "e": "O",
            "h": 0,
            "lp": 2,
            "charge": 0,
            "x": 132.91881,
            "y": 165.0
          }
        ],
        "bonds": [
          {
            "id": "b0",
            "a": "a0",
            "b": "a1",
            "order": 1
          },
          {
            "id": "b1",
            "a": "a1",
            "b": "a2",
            "order": 1
          },
          {
            "id": "b2",
            "a": "a1",
            "b": "a3",
            "order": 1
          },
          {
            "id": "b3",
            "a": "a3",
            "b": "a4",
            "order": 1
          },
          {
            "id": "b4",
            "a": "a4",
            "b": "a5",
            "order": 1
          },
          {
            "id": "b5",
            "a": "a5",
            "b": "a3",
            "order": 1
          }
        ],
        "sites": {
          "a3": "Electrophilic"
        }
      },
      "sites": {
        "left:a0": "Nucleophilic",
        "right:a3": "Electrophilic"
      },
      "prompt": "Select an electron donor on the left and an acceptor on the right.",
      "hint": "The donor supplies an electron pair. The acceptor is an electron-poor atom.",
      "explanation": "The donor supplies its available lone pair; the marked carbon in the other molecule can accept an electron pair.",
      "kind": "pair"
    },
    {
      "id": "pair-hard-6",
      "graph": {
        "name": "Electron donor",
        "atoms": [
          {
            "id": "a0",
            "e": "O",
            "h": 0,
            "lp": 3,
            "charge": -1,
            "x": 58.28767,
            "y": 230.82785
          },
          {
            "id": "a1",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 101.68523,
            "y": 175.9038
          },
          {
            "id": "a2",
            "e": "C",
            "h": 1,
            "lp": 0,
            "charge": 0,
            "x": 170.94963,
            "y": 186.02516
          },
          {
            "id": "a3",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 214.34719,
            "y": 131.1011
          },
          {
            "id": "a4",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 283.6116,
            "y": 141.22246
          },
          {
            "id": "a5",
            "e": "C",
            "h": 1,
            "lp": 0,
            "charge": 0,
            "x": 309.47845,
            "y": 206.26788
          },
          {
            "id": "a6",
            "e": "C",
            "h": 3,
            "lp": 0,
            "charge": 0,
            "x": 378.74286,
            "y": 216.38924
          },
          {
            "id": "a7",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 266.08089,
            "y": 261.19193
          },
          {
            "id": "a8",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 196.81648,
            "y": 251.07057
          }
        ],
        "bonds": [
          {
            "id": "b0",
            "a": "a0",
            "b": "a1",
            "order": 1
          },
          {
            "id": "b1",
            "a": "a1",
            "b": "a2",
            "order": 1
          },
          {
            "id": "b2",
            "a": "a2",
            "b": "a3",
            "order": 1
          },
          {
            "id": "b3",
            "a": "a3",
            "b": "a4",
            "order": 1
          },
          {
            "id": "b4",
            "a": "a4",
            "b": "a5",
            "order": 1
          },
          {
            "id": "b5",
            "a": "a5",
            "b": "a6",
            "order": 1
          },
          {
            "id": "b6",
            "a": "a5",
            "b": "a7",
            "order": 1
          },
          {
            "id": "b7",
            "a": "a7",
            "b": "a8",
            "order": 1
          },
          {
            "id": "b8",
            "a": "a8",
            "b": "a2",
            "order": 1
          }
        ],
        "sites": {
          "a0": "Nucleophilic"
        }
      },
      "secondGraph": {
        "name": "Electron acceptor",
        "atoms": [
          {
            "id": "a0",
            "e": "C",
            "h": 3,
            "lp": 0,
            "charge": 0,
            "x": 42.73466,
            "y": 177.08712
          },
          {
            "id": "a1",
            "e": "C",
            "h": 0,
            "lp": 0,
            "charge": 0,
            "x": 108.87844,
            "y": 200.0
          },
          {
            "id": "a2",
            "e": "O",
            "h": 0,
            "lp": 2,
            "charge": 0,
            "x": 122.1072,
            "y": 268.73864
          },
          {
            "id": "a3",
            "e": "O",
            "h": 0,
            "lp": 2,
            "charge": 0,
            "x": 161.79347,
            "y": 154.17424
          },
          {
            "id": "a4",
            "e": "C",
            "h": 1,
            "lp": 0,
            "charge": 0,
            "x": 227.93725,
            "y": 177.08712
          },
          {
            "id": "a5",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 280.85228,
            "y": 131.26136
          },
          {
            "id": "a6",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 346.99606,
            "y": 154.17424
          },
          {
            "id": "a7",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 360.22482,
            "y": 222.91288
          },
          {
            "id": "a8",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 307.30979,
            "y": 268.73864
          },
          {
            "id": "a9",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 241.16601,
            "y": 245.82576
          }
        ],
        "bonds": [
          {
            "id": "b0",
            "a": "a0",
            "b": "a1",
            "order": 1
          },
          {
            "id": "b1",
            "a": "a1",
            "b": "a2",
            "order": 2
          },
          {
            "id": "b2",
            "a": "a1",
            "b": "a3",
            "order": 1
          },
          {
            "id": "b3",
            "a": "a3",
            "b": "a4",
            "order": 1
          },
          {
            "id": "b4",
            "a": "a4",
            "b": "a5",
            "order": 1
          },
          {
            "id": "b5",
            "a": "a5",
            "b": "a6",
            "order": 1
          },
          {
            "id": "b6",
            "a": "a6",
            "b": "a7",
            "order": 1
          },
          {
            "id": "b7",
            "a": "a7",
            "b": "a8",
            "order": 1
          },
          {
            "id": "b8",
            "a": "a8",
            "b": "a9",
            "order": 1
          },
          {
            "id": "b9",
            "a": "a9",
            "b": "a4",
            "order": 1
          }
        ],
        "sites": {
          "a1": "Electrophilic"
        }
      },
      "sites": {
        "left:a0": "Nucleophilic",
        "right:a1": "Electrophilic"
      },
      "prompt": "Select an electron donor on the left and an acceptor on the right.",
      "hint": "The donor supplies an electron pair. The acceptor is an electron-poor atom.",
      "explanation": "The donor supplies its available lone pair; the marked carbon in the other molecule can accept an electron pair.",
      "kind": "pair"
    },
    {
      "id": "pair-hard-5",
      "graph": {
        "name": "Electron donor",
        "atoms": [
          {
            "id": "a0",
            "e": "O",
            "h": 0,
            "lp": 3,
            "charge": -1,
            "x": 220.0,
            "y": 287.5
          },
          {
            "id": "a1",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 159.37822,
            "y": 252.5
          },
          {
            "id": "a2",
            "e": "C",
            "h": 1,
            "lp": 0,
            "charge": 0,
            "x": 159.37822,
            "y": 182.5
          },
          {
            "id": "a3",
            "e": "C",
            "h": 3,
            "lp": 0,
            "charge": 0,
            "x": 98.75644,
            "y": 147.5
          },
          {
            "id": "a4",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 220.0,
            "y": 147.5
          },
          {
            "id": "a5",
            "e": "C",
            "h": 1,
            "lp": 0,
            "charge": 0,
            "x": 280.62178,
            "y": 182.5
          },
          {
            "id": "a6",
            "e": "C",
            "h": 3,
            "lp": 0,
            "charge": 0,
            "x": 341.24356,
            "y": 147.5
          },
          {
            "id": "a7",
            "e": "C",
            "h": 3,
            "lp": 0,
            "charge": 0,
            "x": 280.62178,
            "y": 252.5
          }
        ],
        "bonds": [
          {
            "id": "b0",
            "a": "a0",
            "b": "a1",
            "order": 1
          },
          {
            "id": "b1",
            "a": "a1",
            "b": "a2",
            "order": 1
          },
          {
            "id": "b2",
            "a": "a2",
            "b": "a3",
            "order": 1
          },
          {
            "id": "b3",
            "a": "a2",
            "b": "a4",
            "order": 1
          },
          {
            "id": "b4",
            "a": "a4",
            "b": "a5",
            "order": 1
          },
          {
            "id": "b5",
            "a": "a5",
            "b": "a6",
            "order": 1
          },
          {
            "id": "b6",
            "a": "a5",
            "b": "a7",
            "order": 1
          }
        ],
        "sites": {
          "a0": "Nucleophilic"
        }
      },
      "secondGraph": {
        "name": "Electron acceptor",
        "atoms": [
          {
            "id": "a0",
            "e": "Cl",
            "h": 0,
            "lp": 3,
            "charge": 0,
            "x": 115.78432,
            "y": 219.33678
          },
          {
            "id": "a1",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 166.74305,
            "y": 171.34503
          },
          {
            "id": "a2",
            "e": "C",
            "h": 1,
            "lp": 0,
            "charge": 0,
            "x": 233.78449,
            "y": 191.48072
          },
          {
            "id": "a3",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 301.91192,
            "y": 175.39801
          },
          {
            "id": "a4",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 281.77623,
            "y": 242.43945
          }
        ],
        "bonds": [
          {
            "id": "b0",
            "a": "a0",
            "b": "a1",
            "order": 1
          },
          {
            "id": "b1",
            "a": "a1",
            "b": "a2",
            "order": 1
          },
          {
            "id": "b2",
            "a": "a2",
            "b": "a3",
            "order": 1
          },
          {
            "id": "b3",
            "a": "a3",
            "b": "a4",
            "order": 1
          },
          {
            "id": "b4",
            "a": "a4",
            "b": "a2",
            "order": 1
          }
        ],
        "sites": {
          "a1": "Electrophilic"
        }
      },
      "sites": {
        "left:a0": "Nucleophilic",
        "right:a1": "Electrophilic"
      },
      "prompt": "Select an electron donor on the left and an acceptor on the right.",
      "hint": "The donor supplies an electron pair. The acceptor is an electron-poor atom.",
      "explanation": "The donor supplies its available lone pair; the marked carbon in the other molecule can accept an electron pair.",
      "kind": "pair"
    },
    {
      "id": "classify-hard-1",
      "graph": {
        "name": "Electron acceptor",
        "atoms": [
          {
            "id": "a0",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 1,
            "x": 302.81089,
            "y": 200.0
          },
          {
            "id": "a1",
            "e": "C",
            "h": 1,
            "lp": 0,
            "charge": 0,
            "x": 232.81089,
            "y": 200.0
          },
          {
            "id": "a2",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 172.18911,
            "y": 235.0
          },
          {
            "id": "a3",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 172.18911,
            "y": 165.0
          }
        ],
        "bonds": [
          {
            "id": "b0",
            "a": "a0",
            "b": "a1",
            "order": 1
          },
          {
            "id": "b1",
            "a": "a1",
            "b": "a2",
            "order": 1
          },
          {
            "id": "b2",
            "a": "a2",
            "b": "a3",
            "order": 1
          },
          {
            "id": "b3",
            "a": "a3",
            "b": "a1",
            "order": 1
          }
        ],
        "sites": {
          "a0": "Electrophilic"
        }
      },
      "marked": "a0",
      "answer": "Electrophilic",
      "prompt": "Classify the marked site.",
      "hint": "Ask whether this site can donate an electron pair, accept one, or neither.",
      "explanation": "This site is electron-poor and can accept an electron pair.",
      "kind": "classify"
    },
    {
      "id": "label-hard-16",
      "graph": {
        "name": "Electron donor",
        "atoms": [
          {
            "id": "a0",
            "e": "O",
            "h": 0,
            "lp": 3,
            "charge": -1,
            "x": 340.0,
            "y": 200.0
          },
          {
            "id": "a1",
            "e": "C",
            "h": 1,
            "lp": 0,
            "charge": 0,
            "x": 270.0,
            "y": 200.0
          },
          {
            "id": "a2",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 235.0,
            "y": 260.62178
          },
          {
            "id": "a3",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 165.0,
            "y": 260.62178
          },
          {
            "id": "a4",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 130.0,
            "y": 200.0
          },
          {
            "id": "a5",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 165.0,
            "y": 139.37822
          },
          {
            "id": "a6",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 235.0,
            "y": 139.37822
          }
        ],
        "bonds": [
          {
            "id": "b0",
            "a": "a0",
            "b": "a1",
            "order": 1
          },
          {
            "id": "b1",
            "a": "a1",
            "b": "a2",
            "order": 1
          },
          {
            "id": "b2",
            "a": "a2",
            "b": "a3",
            "order": 1
          },
          {
            "id": "b3",
            "a": "a3",
            "b": "a4",
            "order": 1
          },
          {
            "id": "b4",
            "a": "a4",
            "b": "a5",
            "order": 1
          },
          {
            "id": "b5",
            "a": "a5",
            "b": "a6",
            "order": 1
          },
          {
            "id": "b6",
            "a": "a6",
            "b": "a1",
            "order": 1
          }
        ],
        "sites": {
          "a0": "Nucleophilic"
        }
      },
      "sites": {
        "a0": "Nucleophilic"
      },
      "prompt": "Label the main nucleophilic and electrophilic sites.",
      "hint": "Focus on the main heavy-atom sites and C=C \u03c0 bonds. Carbonyl and nitrile carbons, and carbons bonded to leaving groups, can accept electron pairs.",
      "explanation": "Label the electron-pair donor or acceptor shown; a formal charge alone is not the complete test.",
      "kind": "label"
    },
    {
      "id": "label-hard-17",
      "graph": {
        "name": "Electron donor",
        "atoms": [
          {
            "id": "a0",
            "e": "S",
            "h": 0,
            "lp": 3,
            "charge": -1,
            "x": 255.0,
            "y": 200.0
          },
          {
            "id": "a1",
            "e": "C",
            "h": 3,
            "lp": 0,
            "charge": 0,
            "x": 185.0,
            "y": 200.0
          }
        ],
        "bonds": [
          {
            "id": "b0",
            "a": "a0",
            "b": "a1",
            "order": 1
          }
        ],
        "sites": {
          "a0": "Nucleophilic"
        }
      },
      "sites": {
        "a0": "Nucleophilic"
      },
      "prompt": "Label the main nucleophilic and electrophilic sites.",
      "hint": "Focus on the main heavy-atom sites and C=C \u03c0 bonds. Carbonyl and nitrile carbons, and carbons bonded to leaving groups, can accept electron pairs.",
      "explanation": "Label the electron-pair donor or acceptor shown; a formal charge alone is not the complete test.",
      "kind": "label"
    },
    {
      "id": "classify-hard-6",
      "graph": {
        "name": "Multifunctional compound",
        "atoms": [
          {
            "id": "a0",
            "e": "C",
            "x": 100,
            "y": 220,
            "h": 3,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a1",
            "e": "C",
            "x": 160.6217782649107,
            "y": 185,
            "h": 0,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a2",
            "e": "C",
            "x": 221.2435565298214,
            "y": 220,
            "h": 2,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a3",
            "e": "C",
            "x": 281.8653347947321,
            "y": 185,
            "h": 0,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a4",
            "e": "C",
            "x": 342.4871130596428,
            "y": 220,
            "h": 2,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a5",
            "e": "C",
            "x": 403.1088913245535,
            "y": 185,
            "h": 2,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a6",
            "e": "C",
            "x": 463.73066958946424,
            "y": 220,
            "h": 2,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a7",
            "e": "C",
            "x": 524.352447854375,
            "y": 185,
            "h": 2,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a8",
            "e": "O",
            "x": 160.62177826491066,
            "y": 115,
            "h": 0,
            "lp": 2,
            "charge": 0
          },
          {
            "id": "a9",
            "e": "O",
            "x": 584.9742261192857,
            "y": 220,
            "h": 0,
            "lp": 3,
            "charge": -1
          },
          {
            "id": "a10",
            "e": "O",
            "x": 281.8653347947321,
            "y": 115,
            "h": 0,
            "lp": 2,
            "charge": 0
          }
        ],
        "bonds": [
          {
            "id": "b0",
            "a": "a0",
            "b": "a1",
            "order": 1
          },
          {
            "id": "b1",
            "a": "a1",
            "b": "a2",
            "order": 1
          },
          {
            "id": "b2",
            "a": "a2",
            "b": "a3",
            "order": 1
          },
          {
            "id": "b3",
            "a": "a3",
            "b": "a4",
            "order": 1
          },
          {
            "id": "b4",
            "a": "a4",
            "b": "a5",
            "order": 1
          },
          {
            "id": "b5",
            "a": "a5",
            "b": "a6",
            "order": 1
          },
          {
            "id": "b6",
            "a": "a6",
            "b": "a7",
            "order": 1
          },
          {
            "id": "b7",
            "a": "a1",
            "b": "a8",
            "order": 2
          },
          {
            "id": "b8",
            "a": "a7",
            "b": "a9",
            "order": 1
          },
          {
            "id": "b9",
            "a": "a3",
            "b": "a10",
            "order": 2
          }
        ],
        "sites": {
          "a1": "Electrophilic",
          "a8": "Nucleophilic",
          "a9": "Nucleophilic",
          "a3": "Electrophilic",
          "a10": "Nucleophilic"
        }
      },
      "marked": "a0",
      "answer": "Neither",
      "prompt": "Classify the marked site.",
      "hint": "Ask whether this site can donate an electron pair, accept one, or neither.",
      "explanation": "This saturated carbon is neither a typical electron-pair donor nor acceptor in introductory polar mechanisms.",
      "kind": "classify"
    },
    {
      "id": "pair-hard-10",
      "graph": {
        "name": "Electron donor",
        "atoms": [
          {
            "id": "a0",
            "e": "S",
            "h": 0,
            "lp": 3,
            "charge": -1,
            "x": 280.62178,
            "y": 188.33333
          },
          {
            "id": "a1",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 220.0,
            "y": 223.33333
          },
          {
            "id": "a2",
            "e": "C",
            "h": 3,
            "lp": 0,
            "charge": 0,
            "x": 159.37822,
            "y": 188.33333
          }
        ],
        "bonds": [
          {
            "id": "b0",
            "a": "a0",
            "b": "a1",
            "order": 1
          },
          {
            "id": "b1",
            "a": "a1",
            "b": "a2",
            "order": 1
          }
        ],
        "sites": {
          "a0": "Nucleophilic"
        }
      },
      "secondGraph": {
        "name": "Electron acceptor",
        "atoms": [
          {
            "id": "a0",
            "e": "N",
            "h": 2,
            "lp": 1,
            "charge": 0,
            "x": 341.24356,
            "y": 160.0
          },
          {
            "id": "a1",
            "e": "C",
            "h": 0,
            "lp": 0,
            "charge": 0,
            "x": 280.62178,
            "y": 195.0
          },
          {
            "id": "a2",
            "e": "O",
            "h": 0,
            "lp": 2,
            "charge": 0,
            "x": 280.62178,
            "y": 265.0
          },
          {
            "id": "a3",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 220.0,
            "y": 160.0
          },
          {
            "id": "a4",
            "e": "C",
            "h": 0,
            "lp": 0,
            "charge": 0,
            "x": 159.37822,
            "y": 195.0
          },
          {
            "id": "a5",
            "e": "O",
            "h": 0,
            "lp": 2,
            "charge": 0,
            "x": 159.37822,
            "y": 265.0
          },
          {
            "id": "a6",
            "e": "C",
            "h": 3,
            "lp": 0,
            "charge": 0,
            "x": 98.75644,
            "y": 160.0
          }
        ],
        "bonds": [
          {
            "id": "b0",
            "a": "a0",
            "b": "a1",
            "order": 1
          },
          {
            "id": "b1",
            "a": "a1",
            "b": "a2",
            "order": 2
          },
          {
            "id": "b2",
            "a": "a1",
            "b": "a3",
            "order": 1
          },
          {
            "id": "b3",
            "a": "a3",
            "b": "a4",
            "order": 1
          },
          {
            "id": "b4",
            "a": "a4",
            "b": "a5",
            "order": 2
          },
          {
            "id": "b5",
            "a": "a4",
            "b": "a6",
            "order": 1
          }
        ],
        "sites": {
          "a1": "Electrophilic"
        }
      },
      "sites": {
        "left:a0": "Nucleophilic",
        "right:a1": "Electrophilic"
      },
      "prompt": "Select an electron donor on the left and an acceptor on the right.",
      "hint": "The donor supplies an electron pair. The acceptor is an electron-poor atom.",
      "explanation": "The donor supplies its available lone pair; the marked carbon in the other molecule can accept an electron pair.",
      "kind": "pair"
    },
    {
      "id": "label-hard-4",
      "graph": {
        "name": "Electron donor",
        "atoms": [
          {
            "id": "a0",
            "e": "S",
            "h": 0,
            "lp": 3,
            "charge": -1,
            "x": 340.0,
            "y": 200.0
          },
          {
            "id": "a1",
            "e": "C",
            "h": 1,
            "lp": 0,
            "charge": 0,
            "x": 270.0,
            "y": 200.0
          },
          {
            "id": "a2",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 235.0,
            "y": 260.62178
          },
          {
            "id": "a3",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 165.0,
            "y": 260.62178
          },
          {
            "id": "a4",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 130.0,
            "y": 200.0
          },
          {
            "id": "a5",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 165.0,
            "y": 139.37822
          },
          {
            "id": "a6",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 235.0,
            "y": 139.37822
          }
        ],
        "bonds": [
          {
            "id": "b0",
            "a": "a0",
            "b": "a1",
            "order": 1
          },
          {
            "id": "b1",
            "a": "a1",
            "b": "a2",
            "order": 1
          },
          {
            "id": "b2",
            "a": "a2",
            "b": "a3",
            "order": 1
          },
          {
            "id": "b3",
            "a": "a3",
            "b": "a4",
            "order": 1
          },
          {
            "id": "b4",
            "a": "a4",
            "b": "a5",
            "order": 1
          },
          {
            "id": "b5",
            "a": "a5",
            "b": "a6",
            "order": 1
          },
          {
            "id": "b6",
            "a": "a6",
            "b": "a1",
            "order": 1
          }
        ],
        "sites": {
          "a0": "Nucleophilic"
        }
      },
      "sites": {
        "a0": "Nucleophilic"
      },
      "prompt": "Label the main nucleophilic and electrophilic sites.",
      "hint": "Focus on the main heavy-atom sites and C=C \u03c0 bonds. Carbonyl and nitrile carbons, and carbons bonded to leaving groups, can accept electron pairs.",
      "explanation": "Label the electron-pair donor or acceptor shown; a formal charge alone is not the complete test.",
      "kind": "label"
    },
    {
      "id": "label-hard-7",
      "graph": {
        "name": "Electron acceptor",
        "atoms": [
          {
            "id": "a0",
            "e": "C",
            "h": 3,
            "lp": 0,
            "charge": 0,
            "x": 298.54059,
            "y": 139.37822
          },
          {
            "id": "a1",
            "e": "C",
            "h": 0,
            "lp": 0,
            "charge": 0,
            "x": 263.54059,
            "y": 200.0
          },
          {
            "id": "a2",
            "e": "O",
            "h": 0,
            "lp": 2,
            "charge": 0,
            "x": 298.54059,
            "y": 260.62178
          },
          {
            "id": "a3",
            "e": "C",
            "h": 1,
            "lp": 0,
            "charge": 0,
            "x": 193.54059,
            "y": 200.0
          },
          {
            "id": "a4",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 132.91881,
            "y": 235.0
          },
          {
            "id": "a5",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 132.91881,
            "y": 165.0
          }
        ],
        "bonds": [
          {
            "id": "b0",
            "a": "a0",
            "b": "a1",
            "order": 1
          },
          {
            "id": "b1",
            "a": "a1",
            "b": "a2",
            "order": 2
          },
          {
            "id": "b2",
            "a": "a1",
            "b": "a3",
            "order": 1
          },
          {
            "id": "b3",
            "a": "a3",
            "b": "a4",
            "order": 1
          },
          {
            "id": "b4",
            "a": "a4",
            "b": "a5",
            "order": 1
          },
          {
            "id": "b5",
            "a": "a5",
            "b": "a3",
            "order": 1
          }
        ],
        "sites": {
          "a1": "Electrophilic"
        }
      },
      "sites": {
        "a1": "Electrophilic"
      },
      "prompt": "Label the main nucleophilic and electrophilic sites.",
      "hint": "Focus on the main heavy-atom sites and C=C \u03c0 bonds. Carbonyl and nitrile carbons, and carbons bonded to leaving groups, can accept electron pairs.",
      "explanation": "Label the electron-pair donor or acceptor shown; a formal charge alone is not the complete test.",
      "kind": "label"
    },
    {
      "id": "label-hard-6",
      "graph": {
        "name": "Electron donor",
        "atoms": [
          {
            "id": "a0",
            "e": "N",
            "h": 1,
            "lp": 2,
            "charge": -1,
            "x": 280.62178,
            "y": 188.33333
          },
          {
            "id": "a1",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 220.0,
            "y": 223.33333
          },
          {
            "id": "a2",
            "e": "C",
            "h": 3,
            "lp": 0,
            "charge": 0,
            "x": 159.37822,
            "y": 188.33333
          }
        ],
        "bonds": [
          {
            "id": "b0",
            "a": "a0",
            "b": "a1",
            "order": 1
          },
          {
            "id": "b1",
            "a": "a1",
            "b": "a2",
            "order": 1
          }
        ],
        "sites": {
          "a0": "Nucleophilic"
        }
      },
      "sites": {
        "a0": "Nucleophilic"
      },
      "prompt": "Label the main nucleophilic and electrophilic sites.",
      "hint": "Focus on the main heavy-atom sites and C=C \u03c0 bonds. Carbonyl and nitrile carbons, and carbons bonded to leaving groups, can accept electron pairs.",
      "explanation": "Label the electron-pair donor or acceptor shown; a formal charge alone is not the complete test.",
      "kind": "label"
    },
    {
      "id": "classify-hard-5",
      "graph": {
        "name": "Electron donor",
        "atoms": [
          {
            "id": "a0",
            "e": "C",
            "h": 2,
            "lp": 1,
            "charge": -1,
            "x": 302.81089,
            "y": 200.0
          },
          {
            "id": "a1",
            "e": "C",
            "h": 1,
            "lp": 0,
            "charge": 0,
            "x": 232.81089,
            "y": 200.0
          },
          {
            "id": "a2",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 172.18911,
            "y": 235.0
          },
          {
            "id": "a3",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 172.18911,
            "y": 165.0
          }
        ],
        "bonds": [
          {
            "id": "b0",
            "a": "a0",
            "b": "a1",
            "order": 1
          },
          {
            "id": "b1",
            "a": "a1",
            "b": "a2",
            "order": 1
          },
          {
            "id": "b2",
            "a": "a2",
            "b": "a3",
            "order": 1
          },
          {
            "id": "b3",
            "a": "a3",
            "b": "a1",
            "order": 1
          }
        ],
        "sites": {
          "a0": "Nucleophilic"
        }
      },
      "marked": "a0",
      "answer": "Nucleophilic",
      "prompt": "Classify the marked site.",
      "hint": "Ask whether this site can donate an electron pair, accept one, or neither.",
      "explanation": "This site has an available lone pair to donate.",
      "kind": "classify"
    },
    {
      "id": "pair-hard-20",
      "graph": {
        "name": "Electron donor",
        "atoms": [
          {
            "id": "a0",
            "e": "C",
            "h": 2,
            "lp": 1,
            "charge": -1,
            "x": 340.0,
            "y": 200.0
          },
          {
            "id": "a1",
            "e": "C",
            "h": 1,
            "lp": 0,
            "charge": 0,
            "x": 270.0,
            "y": 200.0
          },
          {
            "id": "a2",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 235.0,
            "y": 260.62178
          },
          {
            "id": "a3",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 165.0,
            "y": 260.62178
          },
          {
            "id": "a4",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 130.0,
            "y": 200.0
          },
          {
            "id": "a5",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 165.0,
            "y": 139.37822
          },
          {
            "id": "a6",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 235.0,
            "y": 139.37822
          }
        ],
        "bonds": [
          {
            "id": "b0",
            "a": "a0",
            "b": "a1",
            "order": 1
          },
          {
            "id": "b1",
            "a": "a1",
            "b": "a2",
            "order": 1
          },
          {
            "id": "b2",
            "a": "a2",
            "b": "a3",
            "order": 1
          },
          {
            "id": "b3",
            "a": "a3",
            "b": "a4",
            "order": 1
          },
          {
            "id": "b4",
            "a": "a4",
            "b": "a5",
            "order": 1
          },
          {
            "id": "b5",
            "a": "a5",
            "b": "a6",
            "order": 1
          },
          {
            "id": "b6",
            "a": "a6",
            "b": "a1",
            "order": 1
          }
        ],
        "sites": {
          "a0": "Nucleophilic"
        }
      },
      "secondGraph": {
        "name": "Electron acceptor",
        "atoms": [
          {
            "id": "a0",
            "e": "C",
            "h": 3,
            "lp": 0,
            "charge": 0,
            "x": 327.21597,
            "y": 139.37822
          },
          {
            "id": "a1",
            "e": "C",
            "h": 0,
            "lp": 0,
            "charge": 0,
            "x": 292.21597,
            "y": 200.0
          },
          {
            "id": "a2",
            "e": "O",
            "h": 0,
            "lp": 2,
            "charge": 0,
            "x": 327.21597,
            "y": 260.62178
          },
          {
            "id": "a3",
            "e": "C",
            "h": 1,
            "lp": 0,
            "charge": 0,
            "x": 222.21597,
            "y": 200.0
          },
          {
            "id": "a4",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 181.07101,
            "y": 256.63119
          },
          {
            "id": "a5",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 114.49705,
            "y": 235.0
          },
          {
            "id": "a6",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 114.49705,
            "y": 165.0
          },
          {
            "id": "a7",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 181.07101,
            "y": 143.36881
          }
        ],
        "bonds": [
          {
            "id": "b0",
            "a": "a0",
            "b": "a1",
            "order": 1
          },
          {
            "id": "b1",
            "a": "a1",
            "b": "a2",
            "order": 2
          },
          {
            "id": "b2",
            "a": "a1",
            "b": "a3",
            "order": 1
          },
          {
            "id": "b3",
            "a": "a3",
            "b": "a4",
            "order": 1
          },
          {
            "id": "b4",
            "a": "a4",
            "b": "a5",
            "order": 1
          },
          {
            "id": "b5",
            "a": "a5",
            "b": "a6",
            "order": 1
          },
          {
            "id": "b6",
            "a": "a6",
            "b": "a7",
            "order": 1
          },
          {
            "id": "b7",
            "a": "a7",
            "b": "a3",
            "order": 1
          }
        ],
        "sites": {
          "a1": "Electrophilic"
        }
      },
      "sites": {
        "left:a0": "Nucleophilic",
        "right:a1": "Electrophilic"
      },
      "prompt": "Select an electron donor on the left and an acceptor on the right.",
      "hint": "The donor supplies an electron pair. The acceptor is an electron-poor atom.",
      "explanation": "The donor supplies its available lone pair; the marked carbon in the other molecule can accept an electron pair.",
      "kind": "pair"
    },
    {
      "id": "pair-hard-8",
      "graph": {
        "name": "Electron donor",
        "atoms": [
          {
            "id": "a0",
            "e": "C",
            "h": 0,
            "lp": 1,
            "charge": -1,
            "x": 255.0,
            "y": 200.0
          },
          {
            "id": "a1",
            "e": "N",
            "h": 0,
            "lp": 1,
            "charge": 0,
            "x": 185.0,
            "y": 200.0
          }
        ],
        "bonds": [
          {
            "id": "b0",
            "a": "a0",
            "b": "a1",
            "order": 3
          }
        ],
        "sites": {
          "a0": "Nucleophilic"
        }
      },
      "secondGraph": {
        "name": "Electron acceptor",
        "atoms": [
          {
            "id": "a0",
            "e": "O",
            "h": 0,
            "lp": 2,
            "charge": 0,
            "x": 341.24356,
            "y": 240.0
          },
          {
            "id": "a1",
            "e": "C",
            "h": 0,
            "lp": 0,
            "charge": 0,
            "x": 280.62178,
            "y": 205.0
          },
          {
            "id": "a2",
            "e": "Cl",
            "h": 0,
            "lp": 3,
            "charge": 0,
            "x": 280.62178,
            "y": 135.0
          },
          {
            "id": "a3",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 220.0,
            "y": 240.0
          },
          {
            "id": "a4",
            "e": "C",
            "h": 1,
            "lp": 0,
            "charge": 0,
            "x": 159.37822,
            "y": 205.0
          },
          {
            "id": "a5",
            "e": "C",
            "h": 3,
            "lp": 0,
            "charge": 0,
            "x": 98.75644,
            "y": 240.0
          },
          {
            "id": "a6",
            "e": "C",
            "h": 3,
            "lp": 0,
            "charge": 0,
            "x": 159.37822,
            "y": 135.0
          }
        ],
        "bonds": [
          {
            "id": "b0",
            "a": "a0",
            "b": "a1",
            "order": 2
          },
          {
            "id": "b1",
            "a": "a1",
            "b": "a2",
            "order": 1
          },
          {
            "id": "b2",
            "a": "a1",
            "b": "a3",
            "order": 1
          },
          {
            "id": "b3",
            "a": "a3",
            "b": "a4",
            "order": 1
          },
          {
            "id": "b4",
            "a": "a4",
            "b": "a5",
            "order": 1
          },
          {
            "id": "b5",
            "a": "a4",
            "b": "a6",
            "order": 1
          }
        ],
        "sites": {
          "a1": "Electrophilic"
        }
      },
      "sites": {
        "left:a0": "Nucleophilic",
        "right:a1": "Electrophilic"
      },
      "prompt": "Select an electron donor on the left and an acceptor on the right.",
      "hint": "The donor supplies an electron pair. The acceptor is an electron-poor atom.",
      "explanation": "The donor supplies its available lone pair; the marked carbon in the other molecule can accept an electron pair.",
      "kind": "pair"
    },
    {
      "id": "pair-hard-4",
      "graph": {
        "name": "Electron donor",
        "atoms": [
          {
            "id": "a0",
            "e": "N",
            "h": 2,
            "lp": 1,
            "charge": 0,
            "x": 340.0,
            "y": 200.0
          },
          {
            "id": "a1",
            "e": "C",
            "h": 1,
            "lp": 0,
            "charge": 0,
            "x": 270.0,
            "y": 200.0
          },
          {
            "id": "a2",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 235.0,
            "y": 260.62178
          },
          {
            "id": "a3",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 165.0,
            "y": 260.62178
          },
          {
            "id": "a4",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 130.0,
            "y": 200.0
          },
          {
            "id": "a5",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 165.0,
            "y": 139.37822
          },
          {
            "id": "a6",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 235.0,
            "y": 139.37822
          }
        ],
        "bonds": [
          {
            "id": "b0",
            "a": "a0",
            "b": "a1",
            "order": 1
          },
          {
            "id": "b1",
            "a": "a1",
            "b": "a2",
            "order": 1
          },
          {
            "id": "b2",
            "a": "a2",
            "b": "a3",
            "order": 1
          },
          {
            "id": "b3",
            "a": "a3",
            "b": "a4",
            "order": 1
          },
          {
            "id": "b4",
            "a": "a4",
            "b": "a5",
            "order": 1
          },
          {
            "id": "b5",
            "a": "a5",
            "b": "a6",
            "order": 1
          },
          {
            "id": "b6",
            "a": "a6",
            "b": "a1",
            "order": 1
          }
        ],
        "sites": {
          "a0": "Nucleophilic"
        }
      },
      "secondGraph": {
        "name": "Electron acceptor",
        "atoms": [
          {
            "id": "a0",
            "e": "Br",
            "h": 0,
            "lp": 3,
            "charge": 0,
            "x": 321.0363,
            "y": 200.0
          },
          {
            "id": "a1",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 260.41452,
            "y": 235.0
          },
          {
            "id": "a2",
            "e": "C",
            "h": 0,
            "lp": 0,
            "charge": 0,
            "x": 199.79274,
            "y": 200.0
          },
          {
            "id": "a3",
            "e": "C",
            "h": 3,
            "lp": 0,
            "charge": 0,
            "x": 164.79274,
            "y": 260.62178
          },
          {
            "id": "a4",
            "e": "C",
            "h": 3,
            "lp": 0,
            "charge": 0,
            "x": 234.79274,
            "y": 139.37822
          },
          {
            "id": "a5",
            "e": "C",
            "h": 3,
            "lp": 0,
            "charge": 0,
            "x": 139.17096,
            "y": 165.0
          }
        ],
        "bonds": [
          {
            "id": "b0",
            "a": "a0",
            "b": "a1",
            "order": 1
          },
          {
            "id": "b1",
            "a": "a1",
            "b": "a2",
            "order": 1
          },
          {
            "id": "b2",
            "a": "a2",
            "b": "a3",
            "order": 1
          },
          {
            "id": "b3",
            "a": "a2",
            "b": "a4",
            "order": 1
          },
          {
            "id": "b4",
            "a": "a2",
            "b": "a5",
            "order": 1
          }
        ],
        "sites": {
          "a1": "Electrophilic"
        }
      },
      "sites": {
        "left:a0": "Nucleophilic",
        "right:a1": "Electrophilic"
      },
      "prompt": "Select an electron donor on the left and an acceptor on the right.",
      "hint": "The donor supplies an electron pair. The acceptor is an electron-poor atom.",
      "explanation": "The donor supplies its available lone pair; the marked carbon in the other molecule can accept an electron pair.",
      "kind": "pair"
    },
    {
      "id": "classify-hard-9",
      "graph": {
        "name": "Multifunctional compound",
        "atoms": [
          {
            "id": "a0",
            "e": "C",
            "x": 100,
            "y": 220,
            "h": 3,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a1",
            "e": "C",
            "x": 160.6217782649107,
            "y": 185,
            "h": 0,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a2",
            "e": "C",
            "x": 221.2435565298214,
            "y": 220,
            "h": 2,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a3",
            "e": "C",
            "x": 281.8653347947321,
            "y": 185,
            "h": 0,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a4",
            "e": "C",
            "x": 342.4871130596428,
            "y": 220,
            "h": 2,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a5",
            "e": "C",
            "x": 403.1088913245535,
            "y": 185,
            "h": 2,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a6",
            "e": "C",
            "x": 463.73066958946424,
            "y": 220,
            "h": 2,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a7",
            "e": "C",
            "x": 524.352447854375,
            "y": 185,
            "h": 2,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a8",
            "e": "O",
            "x": 160.62177826491066,
            "y": 115,
            "h": 0,
            "lp": 2,
            "charge": 0
          },
          {
            "id": "a9",
            "e": "O",
            "x": 584.9742261192857,
            "y": 220,
            "h": 1,
            "lp": 2,
            "charge": 0
          },
          {
            "id": "a10",
            "e": "O",
            "x": 281.8653347947321,
            "y": 115,
            "h": 0,
            "lp": 2,
            "charge": 0
          }
        ],
        "bonds": [
          {
            "id": "b0",
            "a": "a0",
            "b": "a1",
            "order": 1
          },
          {
            "id": "b1",
            "a": "a1",
            "b": "a2",
            "order": 1
          },
          {
            "id": "b2",
            "a": "a2",
            "b": "a3",
            "order": 1
          },
          {
            "id": "b3",
            "a": "a3",
            "b": "a4",
            "order": 1
          },
          {
            "id": "b4",
            "a": "a4",
            "b": "a5",
            "order": 1
          },
          {
            "id": "b5",
            "a": "a5",
            "b": "a6",
            "order": 1
          },
          {
            "id": "b6",
            "a": "a6",
            "b": "a7",
            "order": 1
          },
          {
            "id": "b7",
            "a": "a1",
            "b": "a8",
            "order": 2
          },
          {
            "id": "b8",
            "a": "a7",
            "b": "a9",
            "order": 1
          },
          {
            "id": "b9",
            "a": "a3",
            "b": "a10",
            "order": 2
          }
        ],
        "sites": {
          "a1": "Electrophilic",
          "a8": "Nucleophilic",
          "a9": "Nucleophilic",
          "a3": "Electrophilic",
          "a10": "Nucleophilic"
        }
      },
      "marked": "a9",
      "answer": "Nucleophilic",
      "prompt": "Classify the marked site.",
      "hint": "Ask whether this site can donate an electron pair, accept one, or neither.",
      "explanation": "Oxygen can donate a lone pair to an electrophile.",
      "kind": "classify"
    },
    {
      "id": "label-hard-20",
      "graph": {
        "name": "Electron donor",
        "atoms": [
          {
            "id": "a0",
            "e": "N",
            "h": 2,
            "lp": 1,
            "charge": 0,
            "x": 316.99485,
            "y": 200.0
          },
          {
            "id": "a1",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 256.37307,
            "y": 235.0
          },
          {
            "id": "a2",
            "e": "C",
            "h": 1,
            "lp": 0,
            "charge": 0,
            "x": 195.75129,
            "y": 200.0
          },
          {
            "id": "a3",
            "e": "C",
            "h": 3,
            "lp": 0,
            "charge": 0,
            "x": 135.12951,
            "y": 235.0
          },
          {
            "id": "a4",
            "e": "C",
            "h": 3,
            "lp": 0,
            "charge": 0,
            "x": 195.75129,
            "y": 130.0
          }
        ],
        "bonds": [
          {
            "id": "b0",
            "a": "a0",
            "b": "a1",
            "order": 1
          },
          {
            "id": "b1",
            "a": "a1",
            "b": "a2",
            "order": 1
          },
          {
            "id": "b2",
            "a": "a2",
            "b": "a3",
            "order": 1
          },
          {
            "id": "b3",
            "a": "a2",
            "b": "a4",
            "order": 1
          }
        ],
        "sites": {
          "a0": "Nucleophilic"
        }
      },
      "sites": {
        "a0": "Nucleophilic"
      },
      "prompt": "Label the main nucleophilic and electrophilic sites.",
      "hint": "Focus on the main heavy-atom sites and C=C \u03c0 bonds. Carbonyl and nitrile carbons, and carbons bonded to leaving groups, can accept electron pairs.",
      "explanation": "Label the electron-pair donor or acceptor shown; a formal charge alone is not the complete test.",
      "kind": "label"
    },
    {
      "id": "label-hard-13",
      "graph": {
        "name": "Electron acceptor",
        "atoms": [
          {
            "id": "a0",
            "e": "C",
            "h": 3,
            "lp": 0,
            "charge": 0,
            "x": 298.54059,
            "y": 139.37822
          },
          {
            "id": "a1",
            "e": "C",
            "h": 1,
            "lp": 0,
            "charge": 0,
            "x": 263.54059,
            "y": 200.0
          },
          {
            "id": "a2",
            "e": "C",
            "h": 3,
            "lp": 0,
            "charge": 0,
            "x": 298.54059,
            "y": 260.62178
          },
          {
            "id": "a3",
            "e": "C",
            "h": 1,
            "lp": 0,
            "charge": 0,
            "x": 193.54059,
            "y": 200.0
          },
          {
            "id": "a4",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 132.91881,
            "y": 235.0
          },
          {
            "id": "a5",
            "e": "O",
            "h": 0,
            "lp": 2,
            "charge": 0,
            "x": 132.91881,
            "y": 165.0
          }
        ],
        "bonds": [
          {
            "id": "b0",
            "a": "a0",
            "b": "a1",
            "order": 1
          },
          {
            "id": "b1",
            "a": "a1",
            "b": "a2",
            "order": 1
          },
          {
            "id": "b2",
            "a": "a1",
            "b": "a3",
            "order": 1
          },
          {
            "id": "b3",
            "a": "a3",
            "b": "a4",
            "order": 1
          },
          {
            "id": "b4",
            "a": "a4",
            "b": "a5",
            "order": 1
          },
          {
            "id": "b5",
            "a": "a5",
            "b": "a3",
            "order": 1
          }
        ],
        "sites": {
          "a3": "Electrophilic"
        }
      },
      "sites": {
        "a3": "Electrophilic"
      },
      "prompt": "Label the main nucleophilic and electrophilic sites.",
      "hint": "Focus on the main heavy-atom sites and C=C \u03c0 bonds. Carbonyl and nitrile carbons, and carbons bonded to leaving groups, can accept electron pairs.",
      "explanation": "Label the electron-pair donor or acceptor shown; a formal charge alone is not the complete test.",
      "kind": "label"
    },
    {
      "id": "label-hard-8",
      "graph": {
        "name": "Electron donor",
        "atoms": [
          {
            "id": "a0",
            "e": "O",
            "h": 1,
            "lp": 2,
            "charge": 0,
            "x": 115.78432,
            "y": 219.33678
          },
          {
            "id": "a1",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 166.74305,
            "y": 171.34503
          },
          {
            "id": "a2",
            "e": "C",
            "h": 1,
            "lp": 0,
            "charge": 0,
            "x": 233.78449,
            "y": 191.48072
          },
          {
            "id": "a3",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 301.91192,
            "y": 175.39801
          },
          {
            "id": "a4",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 281.77623,
            "y": 242.43945
          }
        ],
        "bonds": [
          {
            "id": "b0",
            "a": "a0",
            "b": "a1",
            "order": 1
          },
          {
            "id": "b1",
            "a": "a1",
            "b": "a2",
            "order": 1
          },
          {
            "id": "b2",
            "a": "a2",
            "b": "a3",
            "order": 1
          },
          {
            "id": "b3",
            "a": "a3",
            "b": "a4",
            "order": 1
          },
          {
            "id": "b4",
            "a": "a4",
            "b": "a2",
            "order": 1
          }
        ],
        "sites": {
          "a0": "Nucleophilic"
        }
      },
      "sites": {
        "a0": "Nucleophilic"
      },
      "prompt": "Label the main nucleophilic and electrophilic sites.",
      "hint": "Focus on the main heavy-atom sites and C=C \u03c0 bonds. Carbonyl and nitrile carbons, and carbons bonded to leaving groups, can accept electron pairs.",
      "explanation": "Label the electron-pair donor or acceptor shown; a formal charge alone is not the complete test.",
      "kind": "label"
    },
    {
      "id": "label-hard-1",
      "graph": {
        "name": "Electron acceptor",
        "atoms": [
          {
            "id": "a0",
            "e": "Cl",
            "h": 0,
            "lp": 3,
            "charge": 0,
            "x": 115.78432,
            "y": 219.33678
          },
          {
            "id": "a1",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 166.74305,
            "y": 171.34503
          },
          {
            "id": "a2",
            "e": "C",
            "h": 1,
            "lp": 0,
            "charge": 0,
            "x": 233.78449,
            "y": 191.48072
          },
          {
            "id": "a3",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 301.91192,
            "y": 175.39801
          },
          {
            "id": "a4",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 281.77623,
            "y": 242.43945
          }
        ],
        "bonds": [
          {
            "id": "b0",
            "a": "a0",
            "b": "a1",
            "order": 1
          },
          {
            "id": "b1",
            "a": "a1",
            "b": "a2",
            "order": 1
          },
          {
            "id": "b2",
            "a": "a2",
            "b": "a3",
            "order": 1
          },
          {
            "id": "b3",
            "a": "a3",
            "b": "a4",
            "order": 1
          },
          {
            "id": "b4",
            "a": "a4",
            "b": "a2",
            "order": 1
          }
        ],
        "sites": {
          "a1": "Electrophilic"
        }
      },
      "sites": {
        "a1": "Electrophilic"
      },
      "prompt": "Label the main nucleophilic and electrophilic sites.",
      "hint": "Focus on the main heavy-atom sites and C=C \u03c0 bonds. Carbonyl and nitrile carbons, and carbons bonded to leaving groups, can accept electron pairs.",
      "explanation": "Label the electron-pair donor or acceptor shown; a formal charge alone is not the complete test.",
      "kind": "label"
    },
    {
      "id": "classify-hard-10",
      "graph": {
        "name": "Multifunctional compound",
        "atoms": [
          {
            "id": "a0",
            "e": "C",
            "x": 100,
            "y": 220,
            "h": 3,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a1",
            "e": "C",
            "x": 160.6217782649107,
            "y": 185,
            "h": 0,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a2",
            "e": "C",
            "x": 221.2435565298214,
            "y": 220,
            "h": 2,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a3",
            "e": "C",
            "x": 281.8653347947321,
            "y": 185,
            "h": 1,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a4",
            "e": "C",
            "x": 342.4871130596428,
            "y": 220,
            "h": 2,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a5",
            "e": "C",
            "x": 403.1088913245535,
            "y": 185,
            "h": 2,
            "lp": 0,
            "charge": 0
          },
          {
            "id": "a6",
            "e": "O",
            "x": 160.62177826491066,
            "y": 115,
            "h": 0,
            "lp": 2,
            "charge": 0
          },
          {
            "id": "a7",
            "e": "O",
            "x": 463.7306695894642,
            "y": 220,
            "h": 0,
            "lp": 3,
            "charge": -1
          },
          {
            "id": "a8",
            "e": "N",
            "x": 281.8653347947321,
            "y": 115,
            "h": 2,
            "lp": 1,
            "charge": 0
          }
        ],
        "bonds": [
          {
            "id": "b0",
            "a": "a0",
            "b": "a1",
            "order": 1
          },
          {
            "id": "b1",
            "a": "a1",
            "b": "a2",
            "order": 1
          },
          {
            "id": "b2",
            "a": "a2",
            "b": "a3",
            "order": 1
          },
          {
            "id": "b3",
            "a": "a3",
            "b": "a4",
            "order": 1
          },
          {
            "id": "b4",
            "a": "a4",
            "b": "a5",
            "order": 1
          },
          {
            "id": "b5",
            "a": "a1",
            "b": "a6",
            "order": 2
          },
          {
            "id": "b6",
            "a": "a5",
            "b": "a7",
            "order": 1
          },
          {
            "id": "b7",
            "a": "a3",
            "b": "a8",
            "order": 1
          }
        ],
        "sites": {
          "a1": "Electrophilic",
          "a6": "Nucleophilic",
          "a7": "Nucleophilic",
          "a8": "Nucleophilic"
        }
      },
      "marked": "a0",
      "answer": "Neither",
      "prompt": "Classify the marked site.",
      "hint": "Ask whether this site can donate an electron pair, accept one, or neither.",
      "explanation": "This saturated carbon is neither a typical electron-pair donor nor acceptor in introductory polar mechanisms.",
      "kind": "classify"
    },
    {
      "id": "classify-hard-18",
      "graph": {
        "name": "Electron donor",
        "atoms": [
          {
            "id": "a0",
            "e": "C",
            "h": 3,
            "lp": 0,
            "charge": 0,
            "x": 88.59979,
            "y": 221.17093
          },
          {
            "id": "a1",
            "e": "O",
            "h": 0,
            "lp": 2,
            "charge": 0,
            "x": 137.07387,
            "y": 170.67079
          },
          {
            "id": "a2",
            "e": "C",
            "h": 1,
            "lp": 0,
            "charge": 0,
            "x": 205.04531,
            "y": 187.40051
          },
          {
            "id": "a3",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 258.53254,
            "y": 142.24394
          },
          {
            "id": "a4",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 318.00746,
            "y": 179.15918
          },
          {
            "id": "a5",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 301.27774,
            "y": 247.13061
          },
          {
            "id": "a6",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 231.46329,
            "y": 252.22404
          }
        ],
        "bonds": [
          {
            "id": "b0",
            "a": "a0",
            "b": "a1",
            "order": 1
          },
          {
            "id": "b1",
            "a": "a1",
            "b": "a2",
            "order": 1
          },
          {
            "id": "b2",
            "a": "a2",
            "b": "a3",
            "order": 1
          },
          {
            "id": "b3",
            "a": "a3",
            "b": "a4",
            "order": 1
          },
          {
            "id": "b4",
            "a": "a4",
            "b": "a5",
            "order": 1
          },
          {
            "id": "b5",
            "a": "a5",
            "b": "a6",
            "order": 1
          },
          {
            "id": "b6",
            "a": "a6",
            "b": "a2",
            "order": 1
          }
        ],
        "sites": {
          "a1": "Nucleophilic"
        }
      },
      "marked": "a1",
      "answer": "Nucleophilic",
      "prompt": "Classify the marked site.",
      "hint": "Ask whether this site can donate an electron pair, accept one, or neither.",
      "explanation": "This site has an available lone pair to donate.",
      "kind": "classify"
    },
    {
      "id": "classify-hard-15",
      "graph": {
        "name": "Electron donor",
        "atoms": [
          {
            "id": "a0",
            "e": "N",
            "h": 2,
            "lp": 1,
            "charge": 0,
            "x": 316.99485,
            "y": 200.0
          },
          {
            "id": "a1",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 256.37307,
            "y": 165.0
          },
          {
            "id": "a2",
            "e": "C",
            "h": 0,
            "lp": 0,
            "charge": 0,
            "x": 195.75129,
            "y": 200.0
          },
          {
            "id": "a3",
            "e": "O",
            "h": 0,
            "lp": 2,
            "charge": 0,
            "x": 195.75129,
            "y": 270.0
          },
          {
            "id": "a4",
            "e": "C",
            "h": 3,
            "lp": 0,
            "charge": 0,
            "x": 135.12951,
            "y": 165.0
          }
        ],
        "bonds": [
          {
            "id": "b0",
            "a": "a0",
            "b": "a1",
            "order": 1
          },
          {
            "id": "b1",
            "a": "a1",
            "b": "a2",
            "order": 1
          },
          {
            "id": "b2",
            "a": "a2",
            "b": "a3",
            "order": 2
          },
          {
            "id": "b3",
            "a": "a2",
            "b": "a4",
            "order": 1
          }
        ],
        "sites": {
          "a0": "Nucleophilic"
        }
      },
      "marked": "a0",
      "answer": "Nucleophilic",
      "prompt": "Classify the marked site.",
      "hint": "Ask whether this site can donate an electron pair, accept one, or neither.",
      "explanation": "This site has an available lone pair to donate.",
      "kind": "classify"
    },
    {
      "id": "label-hard-14",
      "graph": {
        "name": "Electron acceptor",
        "atoms": [
          {
            "id": "a0",
            "e": "C",
            "h": 0,
            "lp": 0,
            "charge": 1,
            "x": 305.55556,
            "y": 200.0
          },
          {
            "id": "a1",
            "e": "C",
            "h": 3,
            "lp": 0,
            "charge": 0,
            "x": 340.55556,
            "y": 139.37822
          },
          {
            "id": "a2",
            "e": "C",
            "h": 3,
            "lp": 0,
            "charge": 0,
            "x": 340.55556,
            "y": 260.62178
          },
          {
            "id": "a3",
            "e": "C",
            "h": 1,
            "lp": 0,
            "charge": 0,
            "x": 235.55556,
            "y": 200.0
          },
          {
            "id": "a4",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 200.55556,
            "y": 260.62178
          },
          {
            "id": "a5",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 130.55556,
            "y": 260.62178
          },
          {
            "id": "a6",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 95.55556,
            "y": 200.0
          },
          {
            "id": "a7",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 130.55556,
            "y": 139.37822
          },
          {
            "id": "a8",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 200.55556,
            "y": 139.37822
          }
        ],
        "bonds": [
          {
            "id": "b0",
            "a": "a0",
            "b": "a1",
            "order": 1
          },
          {
            "id": "b1",
            "a": "a0",
            "b": "a2",
            "order": 1
          },
          {
            "id": "b2",
            "a": "a0",
            "b": "a3",
            "order": 1
          },
          {
            "id": "b3",
            "a": "a3",
            "b": "a4",
            "order": 1
          },
          {
            "id": "b4",
            "a": "a4",
            "b": "a5",
            "order": 1
          },
          {
            "id": "b5",
            "a": "a5",
            "b": "a6",
            "order": 1
          },
          {
            "id": "b6",
            "a": "a6",
            "b": "a7",
            "order": 1
          },
          {
            "id": "b7",
            "a": "a7",
            "b": "a8",
            "order": 1
          },
          {
            "id": "b8",
            "a": "a8",
            "b": "a3",
            "order": 1
          }
        ],
        "sites": {
          "a0": "Electrophilic"
        }
      },
      "sites": {
        "a0": "Electrophilic"
      },
      "prompt": "Label the main nucleophilic and electrophilic sites.",
      "hint": "Focus on the main heavy-atom sites and C=C \u03c0 bonds. Carbonyl and nitrile carbons, and carbons bonded to leaving groups, can accept electron pairs.",
      "explanation": "Label the electron-pair donor or acceptor shown; a formal charge alone is not the complete test.",
      "kind": "label"
    },
    {
      "id": "label-hard-15",
      "graph": {
        "name": "Electron donor",
        "atoms": [
          {
            "id": "a0",
            "e": "C",
            "h": 3,
            "lp": 0,
            "charge": 0,
            "x": 379.17633,
            "y": 197.74502
          },
          {
            "id": "a1",
            "e": "O",
            "h": 0,
            "lp": 2,
            "charge": 0,
            "x": 319.02612,
            "y": 161.94064
          },
          {
            "id": "a2",
            "e": "C",
            "h": 0,
            "lp": 0,
            "charge": 0,
            "x": 257.94352,
            "y": 196.13006
          },
          {
            "id": "a3",
            "e": "O",
            "h": 0,
            "lp": 2,
            "charge": 0,
            "x": 257.01113,
            "y": 266.12385
          },
          {
            "id": "a4",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 197.79332,
            "y": 160.32569
          },
          {
            "id": "a5",
            "e": "C",
            "h": 0,
            "lp": 0,
            "charge": 0,
            "x": 136.71072,
            "y": 194.51511
          },
          {
            "id": "a6",
            "e": "O",
            "h": 0,
            "lp": 2,
            "charge": 0,
            "x": 135.77833,
            "y": 264.5089
          },
          {
            "id": "a7",
            "e": "C",
            "h": 3,
            "lp": 0,
            "charge": 0,
            "x": 76.56052,
            "y": 158.71073
          }
        ],
        "bonds": [
          {
            "id": "b0",
            "a": "a0",
            "b": "a1",
            "order": 1
          },
          {
            "id": "b1",
            "a": "a1",
            "b": "a2",
            "order": 1
          },
          {
            "id": "b2",
            "a": "a2",
            "b": "a3",
            "order": 2
          },
          {
            "id": "b3",
            "a": "a2",
            "b": "a4",
            "order": 1
          },
          {
            "id": "b4",
            "a": "a4",
            "b": "a5",
            "order": 1
          },
          {
            "id": "b5",
            "a": "a5",
            "b": "a6",
            "order": 2
          },
          {
            "id": "b6",
            "a": "a5",
            "b": "a7",
            "order": 1
          }
        ],
        "sites": {
          "a1": "Nucleophilic"
        }
      },
      "sites": {
        "a1": "Nucleophilic"
      },
      "prompt": "Label the main nucleophilic and electrophilic sites.",
      "hint": "Focus on the main heavy-atom sites and C=C \u03c0 bonds. Carbonyl and nitrile carbons, and carbons bonded to leaving groups, can accept electron pairs.",
      "explanation": "Label the electron-pair donor or acceptor shown; a formal charge alone is not the complete test.",
      "kind": "label"
    },
    {
      "id": "label-hard-3",
      "graph": {
        "name": "Electron donor",
        "atoms": [
          {
            "id": "a0",
            "e": "O",
            "h": 0,
            "lp": 3,
            "charge": -1,
            "x": 321.0363,
            "y": 200.0
          },
          {
            "id": "a1",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 260.41452,
            "y": 235.0
          },
          {
            "id": "a2",
            "e": "C",
            "h": 0,
            "lp": 0,
            "charge": 0,
            "x": 199.79274,
            "y": 200.0
          },
          {
            "id": "a3",
            "e": "C",
            "h": 3,
            "lp": 0,
            "charge": 0,
            "x": 164.79274,
            "y": 260.62178
          },
          {
            "id": "a4",
            "e": "C",
            "h": 3,
            "lp": 0,
            "charge": 0,
            "x": 234.79274,
            "y": 139.37822
          },
          {
            "id": "a5",
            "e": "C",
            "h": 3,
            "lp": 0,
            "charge": 0,
            "x": 139.17096,
            "y": 165.0
          }
        ],
        "bonds": [
          {
            "id": "b0",
            "a": "a0",
            "b": "a1",
            "order": 1
          },
          {
            "id": "b1",
            "a": "a1",
            "b": "a2",
            "order": 1
          },
          {
            "id": "b2",
            "a": "a2",
            "b": "a3",
            "order": 1
          },
          {
            "id": "b3",
            "a": "a2",
            "b": "a4",
            "order": 1
          },
          {
            "id": "b4",
            "a": "a2",
            "b": "a5",
            "order": 1
          }
        ],
        "sites": {
          "a0": "Nucleophilic"
        }
      },
      "sites": {
        "a0": "Nucleophilic"
      },
      "prompt": "Label the main nucleophilic and electrophilic sites.",
      "hint": "Focus on the main heavy-atom sites and C=C \u03c0 bonds. Carbonyl and nitrile carbons, and carbons bonded to leaving groups, can accept electron pairs.",
      "explanation": "Label the electron-pair donor or acceptor shown; a formal charge alone is not the complete test.",
      "kind": "label"
    },
    {
      "id": "classify-hard-8",
      "graph": {
        "name": "Electron acceptor",
        "atoms": [
          {
            "id": "a0",
            "e": "O",
            "h": 0,
            "lp": 2,
            "charge": 0,
            "x": 115.78432,
            "y": 219.33678
          },
          {
            "id": "a1",
            "e": "C",
            "h": 1,
            "lp": 0,
            "charge": 0,
            "x": 166.74305,
            "y": 171.34503
          },
          {
            "id": "a2",
            "e": "C",
            "h": 1,
            "lp": 0,
            "charge": 0,
            "x": 233.78449,
            "y": 191.48072
          },
          {
            "id": "a3",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 301.91192,
            "y": 175.39801
          },
          {
            "id": "a4",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 281.77623,
            "y": 242.43945
          }
        ],
        "bonds": [
          {
            "id": "b0",
            "a": "a0",
            "b": "a1",
            "order": 2
          },
          {
            "id": "b1",
            "a": "a1",
            "b": "a2",
            "order": 1
          },
          {
            "id": "b2",
            "a": "a2",
            "b": "a3",
            "order": 1
          },
          {
            "id": "b3",
            "a": "a3",
            "b": "a4",
            "order": 1
          },
          {
            "id": "b4",
            "a": "a4",
            "b": "a2",
            "order": 1
          }
        ],
        "sites": {
          "a1": "Electrophilic"
        }
      },
      "marked": "a1",
      "answer": "Electrophilic",
      "prompt": "Classify the marked site.",
      "hint": "Ask whether this site can donate an electron pair, accept one, or neither.",
      "explanation": "This site is electron-poor and can accept an electron pair.",
      "kind": "classify"
    },
    {
      "id": "pair-hard-1",
      "graph": {
        "name": "Electron donor",
        "atoms": [
          {
            "id": "a0",
            "e": "O",
            "h": 0,
            "lp": 3,
            "charge": -1,
            "x": 88.59979,
            "y": 221.17093
          },
          {
            "id": "a1",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 137.07387,
            "y": 170.67079
          },
          {
            "id": "a2",
            "e": "C",
            "h": 1,
            "lp": 0,
            "charge": 0,
            "x": 205.04531,
            "y": 187.40051
          },
          {
            "id": "a3",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 258.53254,
            "y": 142.24394
          },
          {
            "id": "a4",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 318.00746,
            "y": 179.15918
          },
          {
            "id": "a5",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 301.27774,
            "y": 247.13061
          },
          {
            "id": "a6",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 231.46329,
            "y": 252.22404
          }
        ],
        "bonds": [
          {
            "id": "b0",
            "a": "a0",
            "b": "a1",
            "order": 1
          },
          {
            "id": "b1",
            "a": "a1",
            "b": "a2",
            "order": 1
          },
          {
            "id": "b2",
            "a": "a2",
            "b": "a3",
            "order": 1
          },
          {
            "id": "b3",
            "a": "a3",
            "b": "a4",
            "order": 1
          },
          {
            "id": "b4",
            "a": "a4",
            "b": "a5",
            "order": 1
          },
          {
            "id": "b5",
            "a": "a5",
            "b": "a6",
            "order": 1
          },
          {
            "id": "b6",
            "a": "a6",
            "b": "a2",
            "order": 1
          }
        ],
        "sites": {
          "a0": "Nucleophilic"
        }
      },
      "secondGraph": {
        "name": "Electron acceptor",
        "atoms": [
          {
            "id": "a0",
            "e": "O",
            "h": 0,
            "lp": 2,
            "charge": 0,
            "x": 298.54059,
            "y": 139.37822
          },
          {
            "id": "a1",
            "e": "C",
            "h": 0,
            "lp": 0,
            "charge": 0,
            "x": 263.54059,
            "y": 200.0
          },
          {
            "id": "a2",
            "e": "Cl",
            "h": 0,
            "lp": 3,
            "charge": 0,
            "x": 298.54059,
            "y": 260.62178
          },
          {
            "id": "a3",
            "e": "C",
            "h": 1,
            "lp": 0,
            "charge": 0,
            "x": 193.54059,
            "y": 200.0
          },
          {
            "id": "a4",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 132.91881,
            "y": 235.0
          },
          {
            "id": "a5",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 132.91881,
            "y": 165.0
          }
        ],
        "bonds": [
          {
            "id": "b0",
            "a": "a0",
            "b": "a1",
            "order": 2
          },
          {
            "id": "b1",
            "a": "a1",
            "b": "a2",
            "order": 1
          },
          {
            "id": "b2",
            "a": "a1",
            "b": "a3",
            "order": 1
          },
          {
            "id": "b3",
            "a": "a3",
            "b": "a4",
            "order": 1
          },
          {
            "id": "b4",
            "a": "a4",
            "b": "a5",
            "order": 1
          },
          {
            "id": "b5",
            "a": "a5",
            "b": "a3",
            "order": 1
          }
        ],
        "sites": {
          "a1": "Electrophilic"
        }
      },
      "sites": {
        "left:a0": "Nucleophilic",
        "right:a1": "Electrophilic"
      },
      "prompt": "Select an electron donor on the left and an acceptor on the right.",
      "hint": "The donor supplies an electron pair. The acceptor is an electron-poor atom.",
      "explanation": "The donor supplies its available lone pair; the marked carbon in the other molecule can accept an electron pair.",
      "kind": "pair"
    },
    {
      "id": "pair-hard-12",
      "graph": {
        "name": "Electron donor",
        "atoms": [
          {
            "id": "a0",
            "e": "O",
            "h": 0,
            "lp": 3,
            "charge": -1,
            "x": 76.02865,
            "y": 221.91032
          },
          {
            "id": "a1",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 123.50674,
            "y": 170.47268
          },
          {
            "id": "a2",
            "e": "C",
            "h": 1,
            "lp": 0,
            "charge": 0,
            "x": 191.79209,
            "y": 185.87109
          },
          {
            "id": "a3",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 239.27018,
            "y": 134.43345
          },
          {
            "id": "a4",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 307.55553,
            "y": 149.83186
          },
          {
            "id": "a5",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 328.36278,
            "y": 216.66791
          },
          {
            "id": "a6",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 280.88469,
            "y": 268.10555
          },
          {
            "id": "a7",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 212.59934,
            "y": 252.70714
          }
        ],
        "bonds": [
          {
            "id": "b0",
            "a": "a0",
            "b": "a1",
            "order": 1
          },
          {
            "id": "b1",
            "a": "a1",
            "b": "a2",
            "order": 1
          },
          {
            "id": "b2",
            "a": "a2",
            "b": "a3",
            "order": 1
          },
          {
            "id": "b3",
            "a": "a3",
            "b": "a4",
            "order": 1
          },
          {
            "id": "b4",
            "a": "a4",
            "b": "a5",
            "order": 1
          },
          {
            "id": "b5",
            "a": "a5",
            "b": "a6",
            "order": 1
          },
          {
            "id": "b6",
            "a": "a6",
            "b": "a7",
            "order": 1
          },
          {
            "id": "b7",
            "a": "a7",
            "b": "a2",
            "order": 1
          }
        ],
        "sites": {
          "a0": "Nucleophilic"
        }
      },
      "secondGraph": {
        "name": "Electron acceptor",
        "atoms": [
          {
            "id": "a0",
            "e": "O",
            "h": 0,
            "lp": 2,
            "charge": 0,
            "x": 45.51646,
            "y": 201.862
          },
          {
            "id": "a1",
            "e": "C",
            "h": 1,
            "lp": 0,
            "charge": 0,
            "x": 113.28925,
            "y": 219.37913
          },
          {
            "id": "a2",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 162.34592,
            "y": 169.44474
          },
          {
            "id": "a3",
            "e": "C",
            "h": 1,
            "lp": 0,
            "charge": 0,
            "x": 230.1187,
            "y": 186.96187
          },
          {
            "id": "a4",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 284.1262,
            "y": 142.42884
          },
          {
            "id": "a5",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 343.16886,
            "y": 180.03156
          },
          {
            "id": "a6",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 325.65173,
            "y": 247.80435
          },
          {
            "id": "a7",
            "e": "C",
            "h": 2,
            "lp": 0,
            "charge": 0,
            "x": 255.78289,
            "y": 252.08751
          }
        ],
        "bonds": [
          {
            "id": "b0",
            "a": "a0",
            "b": "a1",
            "order": 2
          },
          {
            "id": "b1",
            "a": "a1",
            "b": "a2",
            "order": 1
          },
          {
            "id": "b2",
            "a": "a2",
            "b": "a3",
            "order": 1
          },
          {
            "id": "b3",
            "a": "a3",
            "b": "a4",
            "order": 1
          },
          {
            "id": "b4",
            "a": "a4",
            "b": "a5",
            "order": 1
          },
          {
            "id": "b5",
            "a": "a5",
            "b": "a6",
            "order": 1
          },
          {
            "id": "b6",
            "a": "a6",
            "b": "a7",
            "order": 1
          },
          {
            "id": "b7",
            "a": "a7",
            "b": "a3",
            "order": 1
          }
        ],
        "sites": {
          "a1": "Electrophilic"
        }
      },
      "sites": {
        "left:a0": "Nucleophilic",
        "right:a1": "Electrophilic"
      },
      "prompt": "Select an electron donor on the left and an acceptor on the right.",
      "hint": "The donor supplies an electron pair. The acceptor is an electron-poor atom.",
      "explanation": "The donor supplies its available lone pair; the marked carbon in the other molecule can accept an electron pair.",
      "kind": "pair"
    }
  ]
};
if(typeof module!=="undefined")module.exports=MECHANISM_BANK;

;
/* mechanism.js */
(function(){
'use strict';
if(new URLSearchParams(location.search).get('task')==='quiz'&&!new URLSearchParams(location.search).has('_quiz'))return;
const byId=id=>document.getElementById(id),escape=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const state={level:'easy',index:0,answers:new Map(),solved:new Set(),tool:'Nucleophilic'};
const current=()=>MECHANISM_BANK[state.level][state.index];
const total=Object.values(MECHANISM_BANK).reduce((n,qs)=>n+qs.length,0);
const measure=document.createElement('canvas').getContext('2d');measure.font='26px Arial';
function labelWidth(text){let width=0;for(const part of text.split(/(\d+)/).filter(Boolean)){measure.font=/^\d+$/.test(part)?'18px Arial':'26px Arial';width+=measure.measureText(part).width;}measure.font='26px Arial';return width;}
function labelMarkup(text){let lowered=false;return text.split(/(\d+)/).filter(Boolean).map(part=>{if(/^\d+$/.test(part)){lowered=true;return `<tspan font-size="18" dy="5">${part}</tspan>`;}const dy=lowered?' dy="-5"':'';lowered=false;return `<tspan${dy}>${escape(part)}</tspan>`;}).join('');}
function atomLabel(g,a){
 if(a.e==='C'&&!a.charge&&a.h===3)return {text:'Me',prefix:'',group:true};
 if(a.e==='C'&&!a.charge)return {text:'',prefix:''};
 const ns=g.bonds.filter(b=>b.a===a.id||b.b===a.id).map(b=>g.atoms.find(n=>n.id===(b.a===a.id?b.b:b.a)));
 const hyd=a.h?'H'+(a.h>1?String(a.h):''):'';
 const prefix=hyd&&ns.length&&ns.reduce((s,n)=>s+n.x-a.x,0)>1?hyd:'';
 return {text:prefix?prefix+a.e:a.e+hyd,prefix};
}
function model(g){
 const atoms=g.atoms.map(a=>{const label=atomLabel(g,a),prefix=labelWidth(label.prefix),core=label.group?labelWidth(label.text):measure.measureText(a.e).width,full=labelWidth(label.text);return {...a,...label,left:label.text?prefix+core/2+4:0,right:label.text?full-prefix-core/2+4:0,top:label.text?18:0,bottom:label.text?20:0};});
 const lookup=new Map(atoms.map(a=>[a.id,a]));
 const bounds={left:Math.min(...atoms.map(a=>a.x-a.left))-28,right:Math.max(...atoms.map(a=>a.x+a.right))+28,top:Math.min(...atoms.map(a=>a.y-a.top))-28,bottom:Math.max(...atoms.map(a=>a.y+a.bottom))+28};
 return {atoms,lookup,bounds};
}
function trim(a,ux,uy){if(!a.text)return 0;return Math.min(Math.abs(ux)>1e-6?(ux<0?a.left:a.right)/Math.abs(ux):Infinity,Math.abs(uy)>1e-6?20/Math.abs(uy):Infinity);}
function distanceToSegment(p,a,b){const dx=b.x-a.x,dy=b.y-a.y,t=Math.max(0,Math.min(1,((p.x-a.x)*dx+(p.y-a.y)*dy)/(dx*dx+dy*dy)));return Math.hypot(p.x-a.x-t*dx,p.y-a.y-t*dy);}
function marker(a){return {x:a.x+(a.right-a.left)/2,y:a.y,rx:Math.max(22,(a.left+a.right)/2+5),ry:23};}
function openDirection(g,atoms,lookup,target,caption=false){
 const ring=caption?marker(target):null,origin=ring||target;
 const angles=[Math.PI/2,-Math.PI/2,Math.PI,0,Math.PI*3/4,-Math.PI*3/4,Math.PI/4,-Math.PI/4];
 const reach=angle=>{const ux=Math.cos(angle),uy=Math.sin(angle);return caption?1/Math.sqrt(ux*ux/(ring.rx*ring.rx)+uy*uy/(ring.ry*ring.ry)):target.text?trim(target,ux,uy):target.id?4:0;};
 let best;
 for(const angle of angles){const ux=Math.cos(angle),uy=Math.sin(angle),gap=reach(angle)+(caption?8+10*Math.abs(ux)+8*Math.abs(uy):12),end={x:origin.x+ux*gap,y:origin.y+uy*gap},start={x:end.x+ux*30,y:end.y+uy*30};let penalty=0;
  const points=caption?[end,...[-10,10].flatMap(x=>[-8,8].map(y=>({x:end.x+x,y:end.y+y})))]:Array.from({length:7},(_,i)=>({x:end.x+ux*i*5,y:end.y+uy*i*5}));
  for(const point of points){for(const a of atoms){if(a.id!==target.id){const dx=Math.max(a.x-a.left-point.x,0,point.x-a.x-a.right),dy=Math.max(a.y-a.top-point.y,0,point.y-a.y-a.bottom);penalty+=Math.max(0,12-Math.hypot(dx,dy))*10;}if(a.charge)penalty+=Math.max(0,16-Math.hypot(point.x-(a.x+a.right+8),point.y-(a.y-20)))*12;}
   for(const b of g.bonds)penalty+=Math.max(0,12-distanceToSegment(point,lookup.get(b.a),lookup.get(b.b)))*5;
  }
  if(!best||penalty<best.penalty-.01)best={angle,ux,uy,end,start,penalty};
 }
 return best;
}
function selected(q,key){return state.answers.get(q.id)?.sites?.[key];}
function drawing(g,q,prefix=''){
 const {atoms,lookup,bounds}=model(g),locked=state.solved.has(q.id),isMarked=q.kind==='classify';
 let svg='';const include=(x,y,pad=12)=>{bounds.left=Math.min(bounds.left,x-pad);bounds.right=Math.max(bounds.right,x+pad);bounds.top=Math.min(bounds.top,y-pad);bounds.bottom=Math.max(bounds.bottom,y+pad);};

 for(const b of g.bonds){const a=lookup.get(b.a),c=lookup.get(b.b),length=Math.hypot(c.x-a.x,c.y-a.y),ux=(c.x-a.x)/length,uy=(c.y-a.y)/length,sa=trim(a,ux,uy),sc=trim(c,-ux,-uy);
  for(const off of b.order===1?[0]:b.order===2?[-3.4,3.4]:[-5,0,5])svg+=`<path class="mechanism-bond" stroke="#172532" stroke-width="2" fill="none" d="M ${a.x+ux*sa-uy*off} ${a.y+uy*sa+ux*off} L ${c.x-ux*sc-uy*off} ${c.y-uy*sc+ux*off}"/>`;
 }
 for(const a of atoms){
  if(a.text){const tx=a.x-labelWidth(a.prefix)-(a.group?labelWidth(a.text):measure.measureText(a.e).width)/2;svg+=`<text class="mechanism-atom" font-family="Arial,sans-serif" font-size="26" fill="#172532" x="${tx}" y="${a.y+9}">${labelMarkup(a.text)}</text>`;}
  if(a.charge){const x=a.x+a.right+8,y=a.y-20;include(x,y,12);svg+=`<g class="mechanism-charge" stroke="#172532" stroke-width="1.4" fill="white" aria-label="${a.charge>0?'Positive':'Negative'} charge"><circle cx="${x}" cy="${y}" r="8"/><path fill="none" d="M ${x-3.5} ${y} H ${x+3.5}${a.charge>0?` M ${x} ${y-3.5} V ${y+3.5}`:''}"/></g>`;}
 }
 // All atoms and pi bonds are selectable; no correct-site hints are shown before selection.
 if(!isMarked){
  for(const b of g.bonds.filter(b=>b.order>1)){const a=lookup.get(b.a),c=lookup.get(b.b),key=prefix+b.id,value=selected(q,key);svg+=`<g class="site-target ${value?'site-'+value.toLowerCase():''}" role="button" tabindex="${locked?-1:0}" data-site="${key}" aria-label="${b.order===2?'Double':'Triple'} bond between atoms ${g.atoms.indexOf(a)+1||g.atoms.findIndex(x=>x.id===a.id)+1} and ${g.atoms.findIndex(x=>x.id===c.id)+1}${value?', labelled '+value:''}" aria-pressed="${Boolean(value)}"><path class="pi-hit" fill="none" stroke="#ffffff" stroke-opacity="0" stroke-width="20" d="M ${a.x+20*(c.x-a.x)/70} ${a.y+20*(c.y-a.y)/70} L ${c.x-20*(c.x-a.x)/70} ${c.y-20*(c.y-a.y)/70}"/>${value?`<path class="pi-selection" fill="none" stroke="${value==='Nucleophilic'?'#1265c6':'#b34614'}" stroke-width="13" opacity=".25" d="M ${a.x} ${a.y} L ${c.x} ${c.y}"/>`:''}</g>`;}
  for(const a of atoms){const key=prefix+a.id,value=selected(q,key),spot=value?openDirection(g,atoms,lookup,a,true).end:null; if(spot)include(spot.x,spot.y,18);svg+=`<g class="site-target ${value?'site-'+value.toLowerCase():''}" role="button" tabindex="${locked?-1:0}" data-site="${key}" aria-label="Atom ${g.atoms.findIndex(x=>x.id===a.id)+1}: ${escape(a.e)}${value?', labelled '+value:''}" aria-pressed="${Boolean(value)}"><circle class="atom-hit" fill="#ffffff" fill-opacity="0" cx="${a.x}" cy="${a.y}" r="20"/>${value?`<ellipse class="atom-selection" fill="none" stroke="${value==='Nucleophilic'?'#1265c6':'#b34614'}" stroke-width="2" cx="${a.x+(a.right-a.left)/2}" cy="${a.y}" rx="${Math.max(22,(a.left+a.right)/2+5)}" ry="23"/><text class="site-caption" font-family="Arial,sans-serif" font-size="15" text-anchor="middle" fill="${value==='Nucleophilic'?'#1265c6':'#b34614'}" x="${spot.x}" y="${spot.y+5}">${value==='Nucleophilic'?'Nu':'E'}</text>`:''}</g>`;}
 }
 if(isMarked){let target=lookup.get(q.marked);if(!target){const b=g.bonds.find(b=>b.id===q.marked),a=lookup.get(b.a),c=lookup.get(b.b);target={x:(a.x+c.x)/2,y:(a.y+c.y)/2};}
  const {ux,uy,end,start}=openDirection(g,atoms,lookup,target);include(start.x,start.y,10);include(end.x,end.y,10);svg+=`<path class="marked-site-arrow" stroke="#c54c19" stroke-width="2.5" fill="none" stroke-linejoin="round" stroke-linecap="round" d="M ${start.x} ${start.y} L ${end.x} ${end.y} M ${end.x+ux*8-uy*5.5} ${end.y+uy*8+ux*5.5} L ${end.x} ${end.y} L ${end.x+ux*8+uy*5.5} ${end.y+uy*8-ux*5.5}"/>`;
 }

 const opening=`<svg xmlns="http://www.w3.org/2000/svg" class="mechanism-structure" width="${bounds.right-bounds.left}" height="${bounds.bottom-bounds.top}" viewBox="${bounds.left} ${bounds.top} ${bounds.right-bounds.left} ${bounds.bottom-bounds.top}" style="width:${bounds.right-bounds.left}px;max-width:100%" role="group" aria-label="${escape(g.name)}. ${isMarked?'Classify the site indicated by the arrow.':'Select atoms or pi bonds to label their roles.'}">`;
 return opening+svg+'</svg>';
}
function getAnswer(q=current()){return state.answers.get(q.id)||{choice:'',sites:{},none:false};}
function canonical(q,key){const isRight=key.startsWith('right:'),prefix=q.kind==='pair'?(isRight?'right:':'left:'):'',id=key.slice(prefix.length),g=isRight?q.secondGraph:q.graph;if(q.kind==='pair')return key;
 const bonds=g.bonds.filter(b=>b.order>1&&(b.a===id||b.b===id)&&g.sites[b.id]==='Nucleophilic'&&!g.sites[id]);return bonds.length===1?bonds[0].id:key;
}
function grade(q,a){if(q.kind==='classify')return a.choice===q.answer;const expected=q.sites,keys=Object.keys(expected);if(!keys.length)return Boolean(a.none)&&!Object.keys(a.sites).length;if(a.none)return false;return Object.keys(a.sites).length===keys.length&&keys.every(k=>a.sites[k]===expected[k]);}
function message(text,kind='hint'){byId('m-feedback').textContent=text;byId('m-feedback').dataset.state=kind;}
function render(){
 const q=current(),qs=MECHANISM_BANK[state.level],a=getAnswer(q),locked=state.solved.has(q.id);
 byId('m-count').textContent=`Question ${state.index+1} of ${qs.length}`;byId('m-score').textContent=`Completed: ${state.solved.size} / ${total}`;byId('m-progress').style.width=100*qs.filter(q=>state.solved.has(q.id)).length/qs.length+'%';byId('m-prompt').textContent=q.prompt;
 document.querySelectorAll('[data-m-level]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.mLevel===state.level)));
 byId('m-question').innerHTML=qs.map((_,i)=>`<option value="${i}">Question ${i+1}</option>`).join('');byId('m-question').value=state.index;
 byId('m-diagram').innerHTML=q.kind==='pair'?`<div class="mechanism-pair"><div>${drawing(q.graph,q,'left:')}</div><div>${drawing(q.secondGraph,q,'right:')}</div></div>`:drawing(q.graph,q);
 byId('m-tools').hidden=q.kind==='classify';byId('m-choice').hidden=q.kind!=='classify';byId('m-none-wrap').hidden=q.kind!=='label';byId('m-none').checked=a.none;byId('m-none').disabled=locked;
 document.querySelectorAll('[name="m-classification"]').forEach(r=>{r.checked=r.value===a.choice;r.disabled=locked;});
 document.querySelectorAll('[data-m-tool]').forEach(b=>{b.setAttribute('aria-pressed',String(b.dataset.mTool===state.tool));b.disabled=locked;});
 byId('m-help').textContent=q.kind==='classify'?'':q.kind==='pair'?'Choose a label, then select an atom.':'Choose a label, then click atoms or π bonds. Click a labelled site again to remove it.';
 document.querySelectorAll('[data-site]').forEach(el=>{const select=()=>{if(locked)return;const key=canonical(q,el.dataset.site),next={...getAnswer(),sites:{...getAnswer().sites},none:false};if(next.sites[key]===state.tool)delete next.sites[key];else next.sites[key]=state.tool;state.answers.set(q.id,next);render();};el.addEventListener('click',select);el.addEventListener('keydown',event=>{if(event.key==='Enter'||event.key===' '){event.preventDefault();const key=el.dataset.site;select();document.querySelector(`[data-site="${key}"]`)?.focus();}});});
 byId('m-check').disabled=locked;byId('m-clear').disabled=locked;byId('m-previous').disabled=state.index===0;byId('m-next').disabled=state.index===qs.length-1;message(locked?'Correct. '+q.explanation:'',locked?'correct':'hint');
}
document.querySelectorAll('[name="m-classification"]').forEach(r=>r.addEventListener('change',()=>state.answers.set(current().id,{...getAnswer(),choice:r.value})));
document.querySelectorAll('[data-m-tool]').forEach(b=>b.addEventListener('click',()=>{state.tool=b.dataset.mTool;document.querySelectorAll('[data-m-tool]').forEach(t=>t.setAttribute('aria-pressed',String(t.dataset.mTool===state.tool)));}));
document.querySelectorAll('[data-m-level]').forEach(b=>b.addEventListener('click',()=>{state.level=b.dataset.mLevel;state.index=0;render();}));
byId('m-question').addEventListener('change',e=>{state.index=Number(e.target.value);render();});
byId('m-none').addEventListener('change',e=>{state.answers.set(current().id,{...getAnswer(),none:e.target.checked,sites:{}});render();});
byId('m-hint').addEventListener('click',()=>message('Hint: '+current().hint));
byId('m-clear').addEventListener('click',()=>{if(!state.solved.has(current().id)){state.answers.delete(current().id);render();}});
byId('m-check').addEventListener('click',()=>{const q=current(),a=getAnswer();if(state.solved.has(q.id))return;if(q.kind==='classify'?!a.choice:!a.none&&!Object.keys(a.sites).length){message('Choose your answer before checking.');return;}if(grade(q,a)){state.solved.add(q.id);render();}else message('Incorrect—try again. Hint: '+q.hint,'incorrect');});
byId('m-previous').addEventListener('click',()=>{if(state.index>0){state.index--;render();}});byId('m-next').addEventListener('click',()=>{if(state.index<MECHANISM_BANK[state.level].length-1){state.index++;render();}});
if(typeof globalThis!=='undefined'&&globalThis.__MECHANISM_TEST__)globalThis.mechanismApi={drawing,model,canonical,grade,state,render,getAnswer};
render();
globalThis.practiceHintContext=()=>({question:current(),type:'mechanism101'});;(() => {
const name = 'mechanism';
const ownBindings=new Set(["atomLabel", "byId", "canonical", "current", "distanceToSegment", "drawing", "escape", "getAnswer", "grade", "labelMarkup", "labelWidth", "marker", "measure", "message", "model", "openDirection", "render", "selected", "state", "total", "trim"]);
const own=k=>ownBindings.has(k)||name==='alcohols'&&safe(()=>mechanism)&&['level','index','placed','selected','locked','done','questions','current','begin','draw'].includes(k);
const safe = fn => { try { return fn(); } catch { return undefined; } };
const st = () => own('state') && typeof state === 'object' && state ? state : {};
const getList = () => safe(() => {
 if (name==='prediction') return qs();
 if (['hydrohalogenation-choice','alkene-stability','zaitsev-hofmann','e2-orientation'].includes(name)) return bank;
 if (name==='alcohols' && !mechanism) return qs();
 if (name==='newman'&&mode==='energy') return active().map((q,j)=>({...q,energyGoal:j%2===0?'lowest':'highest',energyConversion:j%4<2}));
 if (own('active') && typeof active === 'function') return active();
 if (own('activeBank') && typeof activeBank === 'function') return activeBank();
 if (own('questions') && typeof questions === 'function') return questions();
 if (own('list') && typeof list === 'function') return list();
 if (own('qs') && typeof qs === 'function') return qs();
 if (name === 'mechanism') return MECHANISM_BANK[state.level];
 if (name === 'functional-groups') return bank.map((_, i) => bank[mode === 'identify' ? i : findOrder[i]]);
 if (own('questions') && typeof questions !== 'undefined' && Array.isArray(questions)) return questions;
 if (own('bank') && typeof bank !== 'undefined' && Array.isArray(bank)) return bank;
 return [];
}) || [];
const getQuestion = () => safe(() => {
 if (own('whole') && typeof whole === 'function') return whole();
 if (own('baseQuestion') && typeof baseQuestion === 'function') return baseQuestion();
 if (name === 'alcohols' && !mechanism) return q();
 if (own('current') && typeof current === 'function') return current();
 return getList()[own('index') && typeof index === 'number' ? index : st().index || 0];
});
const context = () => ({
 task:safe(() => own('task') && typeof task !== 'undefined' ? task : undefined),
 mode:safe(() => own('mode') && typeof mode !== 'undefined' ? mode : st().mode),
 topic:safe(() => own('topic') && typeof topic !== 'undefined' ? topic : undefined),
 family:safe(() => own('family') && typeof family === 'string' ? family : undefined),
 level:safe(() => own('difficulty') && typeof difficulty === 'string' ? difficulty : undefined)||safe(() => own('lev') && typeof lev === 'string' ? lev : undefined)||safe(() => own('level') && typeof level === 'string' ? level : undefined)||st().level,
 index:safe(() => name === 'alcohols' && !mechanism ? pos : own('index') && typeof index === 'number' ? index : st().index || 0)
});
const correct = () => safe(() => {
 const q=getQuestion(), id=q?.id, c=context(), keys=[id,c.mode+':'+id,c.mode+'/'+c.level+'/'+id];
 for(const set of [safe(()=>own('done')?done:null),safe(()=>own('completed')?completed:null),safe(()=>own('finished')?finished:null),st().solved,safe(()=>own('solved')?solved:null)])
  if(set instanceof Set && keys.some(k=>set.has(k))) return true;
 if(own('results') && typeof results !== 'undefined' && results instanceof Map && keys.some(k=>results.get(k)===true)) return true;
 if(own('answered') && typeof answered === 'boolean') return answered;
 return false;
}) || false;
const refresh = () => safe(() => {
 if (own('beginQuestion') && typeof beginQuestion === 'function') return beginQuestion(context().index);
 if (own('begin') && typeof begin === 'function') return name==='radicals' ? begin() : begin(context().index);
 if (own('show') && typeof show === 'function') return show(context().index);
 if (own('update') && typeof update === 'function') return update();
 if (own('render') && typeof render === 'function') return render();
 if (own('draw') && typeof draw === 'function') return draw();
});
const api={name, question:getQuestion, list:getList, context, correct, refresh};
api.quizGo=(quizLevel,raw,quizContext={})=>{safe(()=>{if(quizContext.mode&&own('mode')&&typeof mode==='string')mode=quizContext.mode;});safe(()=>{if(quizContext.topic&&own('topic')&&typeof topic==='string')topic=quizContext.topic;});safe(()=>{if(quizContext.mode&&own('state')&&typeof state==='object'&&state&&'mode'in state)state.mode=quizContext.mode;});safe(()=>{if(own('level')&&typeof level==='string')level=quizLevel;});safe(()=>{if(own('lev')&&typeof lev==='string')lev=quizLevel;});safe(()=>{if(own('difficulty')&&typeof difficulty==='string')difficulty=quizLevel;});safe(()=>{if(own('state')&&typeof state==='object'&&state&&'level'in state)state.level=quizLevel;});const i=getList().findIndex(q=>String(q.id)===raw||globalThis.OrgoProgress?.id(q,context())?.endsWith('/'+raw));if(i<0)return false;safe(()=>{if(own('index')&&typeof index==='number')index=i;});safe(()=>{if(own('pos')&&typeof pos==='number')pos=i;});safe(()=>{if(own('state')&&typeof state==='object'&&state&&'index'in state)state.index=i;});refresh();return true;};
api.quizPaint=()=>{if(name==='newman')safe(()=>renderSlots());if(name==='naming')safe(()=>renderCanvas());if(name==='chirality-geometry-v14'){safe(()=>answerButtons());safe(()=>renderCountSelections());}};
api.quizChoices=()=>safe(()=>{const q=getQuestion();let list;if(own('choices')&&Array.isArray(choices))list=choices;if(['alcohol-preparation','williamson'].includes(name)&&!isDrawing&&!isMechanism)list=A.options(q,task);if(!list&&Array.isArray(q.options))list=q.options;if(!list)return null;const model=globalThis.OrgoQuizChoice.model(list,q.answer);return model.some(o=>o.correct)?model:null;});
const env={get results(){return own('results')?safe(()=>results):undefined},set results(v){safe(()=>{results=v})},get done(){return own('done')?safe(()=>done):undefined},get completed(){return own('completed')?safe(()=>completed):undefined},get finished(){return own('finished')?safe(()=>finished):undefined},get additionLayout(){return safe(()=>additionLayout)},set additionLayout(v){safe(()=>{additionLayout=v})},get additionMarkup(){return safe(()=>additionMarkup)},set additionMarkup(v){safe(()=>{additionMarkup=v})},get answer(){return own('answer')?safe(()=>answer):undefined},set answer(v){safe(()=>{answer=v})},get fischerControls(){return safe(()=>fischerControls)},set fischerControls(v){safe(()=>{fischerControls=v})},get layoutGraph(){return safe(()=>layoutGraph)},set layoutGraph(v){safe(()=>{layoutGraph=v})},get priorityControls(){return safe(()=>priorityControls)},set priorityControls(v){safe(()=>{priorityControls=v})},get renderMechanism(){return safe(()=>renderMechanism)},set renderMechanism(v){safe(()=>{renderMechanism=v})},get renderReaction(){return safe(()=>renderReaction)},set renderReaction(v){safe(()=>{renderReaction=v})},name,getQuestion,context,refresh,st, get checkRoles(){return safe(()=>checkRoles)},get select(){return safe(()=>select)},get identify(){return safe(()=>identify)},get check(){return safe(()=>check)},get locKey(){return safe(()=>locKey)},get targetForMove(){return safe(()=>targetForMove)},get current(){return safe(()=>current)},set current(v){safe(()=>{current=v})},get state(){return own('state')?safe(()=>state):undefined},set state(v){safe(()=>{state=v})},get selected(){return own('selected')?safe(()=>selected):undefined},set selected(v){safe(()=>{selected=v})},get placed(){return own('placed')?safe(()=>placed):undefined},set placed(v){safe(()=>{placed=v})},get solved(){return own('solved')?safe(()=>own('solved')?solved:null):undefined},set solved(v){safe(()=>{solved=v})},get rolesDone(){return own('rolesDone')?safe(()=>rolesDone):undefined},set rolesDone(v){safe(()=>{rolesDone=v})},get hintMark(){return safe(()=>hintMark)},set hintMark(v){safe(()=>{hintMark=v})},get board(){return safe(()=>board)},set board(v){safe(()=>{board=v})},get layouts(){return safe(()=>layouts)},set layouts(v){safe(()=>{layouts=v})},get draw(){return safe(()=>draw)},set draw(v){safe(()=>{draw=v})},get render(){return safe(()=>render)},set render(v){safe(()=>{render=v})},get additionBondMoves(){return safe(()=>additionBondMoves)},set additionBondMoves(v){safe(()=>{additionBondMoves=v})},get mechanism(){return safe(()=>mechanism)},set mechanism(v){safe(()=>{mechanism=v})},get isDrawing(){return safe(()=>isDrawing)},set isDrawing(v){safe(()=>{isDrawing=v})},get isStart(){return safe(()=>isStart)},set isStart(v){safe(()=>{isStart=v})},get isMechanism(){return safe(()=>isMechanism)},set isMechanism(v){safe(()=>{isMechanism=v})},get A(){return safe(()=>A)},set A(v){safe(()=>{A=v})},get model(){return safe(()=>model)},set model(v){safe(()=>{model=v})},get drawMechanism(){return safe(()=>drawMechanism)},set drawMechanism(v){safe(()=>{drawMechanism=v})},get mechanismState(){return safe(()=>mechanismState)},set mechanismState(v){safe(()=>{mechanismState=v})},get mechanismModel(){return safe(()=>mechanismModel)},set mechanismModel(v){safe(()=>{mechanismModel=v})},get task(){return safe(()=>task)},set task(v){safe(()=>{task=v})},get mode(){return safe(()=>mode)},set mode(v){safe(()=>{mode=v})},get expected(){return safe(()=>expected)},set expected(v){safe(()=>{expected=v})},get correctEnergy(){return safe(()=>correctEnergy)},set correctEnergy(v){safe(()=>{correctEnergy=v})},get drawSawhorse(){return safe(()=>drawSawhorse)},set drawSawhorse(v){safe(()=>{drawSawhorse=v})},get drawNewman(){return safe(()=>drawNewman)},set drawNewman(v){safe(()=>{drawNewman=v})},get energyTarget(){return safe(()=>energyTarget)},set energyTarget(v){safe(()=>{energyTarget=v})},get drawChair(){return safe(()=>drawChair)},set drawChair(v){safe(()=>{drawChair=v})},get bestChairs(){return safe(()=>bestChairs)},set bestChairs(v){safe(()=>{bestChairs=v})},get position(){return safe(()=>position)},set position(v){safe(()=>{position=v})},get info(){return safe(()=>info)},set info(v){safe(()=>{info=v})},get members(){return safe(()=>members)},set members(v){safe(()=>{members=v})},get key(){return safe(()=>key)},set key(v){safe(()=>{key=v})},get markup(){return safe(()=>markup)},set markup(v){safe(()=>{markup=v})},get priorityText(){return safe(()=>priorityText)},set priorityText(v){safe(()=>{priorityText=v})},get fischerExpectedAnswers(){return safe(()=>fischerExpectedAnswers)},set fischerExpectedAnswers(v){safe(()=>{fischerExpectedAnswers=v})},get countStage(){return own('countStage')?safe(()=>countStage):undefined},set countStage(v){safe(()=>{countStage=v})},get selectedCenters(){return own('selectedCenters')?safe(()=>selectedCenters):undefined},set selectedCenters(v){safe(()=>{selectedCenters=v})},get renderCountSelections(){return safe(()=>renderCountSelections)},set renderCountSelections(v){safe(()=>{renderCountSelections=v})},get molecularGraph(){return safe(()=>molecularGraph)},set molecularGraph(v){safe(()=>{molecularGraph=v})},get identified(){return own('identified')?safe(()=>identified):undefined},set identified(v){safe(()=>{identified=v})},get level(){return safe(()=>level)},set level(v){safe(()=>{level=v})},get reverse(){return safe(()=>reverse)},set reverse(v){safe(()=>{reverse=v})},get choices(){return safe(()=>choices)},set choices(v){safe(()=>{choices=v})},get drafts(){return own('drafts')?safe(()=>drafts):undefined},set drafts(v){safe(()=>{drafts=v})},get answers(){return own('answers')?safe(()=>answers):undefined},set answers(v){safe(()=>{answers=v})},get responses(){return own('responses')?safe(()=>responses):undefined},set responses(v){safe(()=>{responses=v})},get selections(){return own('selections')?safe(()=>selections):undefined},set selections(v){safe(()=>{selections=v})},get states(){return own('states')?safe(()=>states):undefined},set states(v){safe(()=>{states=v})},get fresh(){return safe(()=>fresh)},set fresh(v){safe(()=>{fresh=v})},get answered(){return own('answered')?safe(()=>answered):undefined},set answered(v){safe(()=>{answered=v})},get locked(){return own('locked')?safe(()=>locked):undefined},set locked(v){safe(()=>{locked=v})},get nodes(){return own('nodes')?safe(()=>nodes):undefined},set nodes(v){safe(()=>{nodes=v})},get edges(){return own('edges')?safe(()=>edges):undefined},set edges(v){safe(()=>{edges=v})},get editor(){return safe(()=>editor)},set editor(v){safe(()=>{editor=v})},get sn2Drawing(){return safe(()=>sn2Drawing)},set sn2Drawing(v){safe(()=>{sn2Drawing=v})}};
globalThis.OrgoProgress?.installAnswer(api,env);if(globalThis.__ORGO_TEST__)api.testEnvironment=env;
globalThis.OrgoChoiceOrder?.install(api);
if (globalThis.OrgoProgress) globalThis.OrgoProgress.register(api);
globalThis.OrgoQuizEngine?.register(api,env);
})();

})();

;
/* chemical-typography.js */
/* Presentation only: preserve question data, answers, graph coordinates and input values. */
(()=>{'use strict';const subs='₀₁₂₃₄₅₆₇₈₉',supers='⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻ⁿ',normal='0123456789+-n',pattern=/([₀₁₂₃₄₅₆₇₈₉]+|[⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻ⁿ]+)/g;
function parts(value){const result=[];let end=0;for(const m of value.matchAll(pattern)){if(m.index>end)result.push({text:value.slice(end,m.index)});const sub=subs.includes(m[0][0]);result.push({kind:sub?'sub':'sup',text:[...m[0]].map(c=>sub?String(subs.indexOf(c)):normal[supers.indexOf(c)]).join('')});end=m.index+m[0].length;}if(end<value.length)result.push({text:value.slice(end)});return result;}
globalThis.ChemTypography={parts};if(typeof MutationObserver==='undefined'||!document.body||!document.createTreeWalker)return;
const svgNS='http://www.w3.org/2000/svg',skip='script,style,textarea,input,select,option,code,pre,sub,sup,[contenteditable]:not([contenteditable="false"]),[data-chemical-index],tspan[baseline-shift]';
function format(node){const parent=node.parentElement;if(!parent||parent.closest(skip)||!/[₀-₉⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻ⁿ]/.test(node.nodeValue))return;const svg=parent.namespaceURI===svgNS;if(svg&&!['text','tspan'].includes(parent.localName))return;const fragment=document.createDocumentFragment();for(const part of parts(node.nodeValue)){if(!part.kind){fragment.appendChild(document.createTextNode(part.text));continue;}const el=svg?document.createElementNS(svgNS,'tspan'):document.createElement(part.kind);el.setAttribute('data-chemical-index',part.kind);if(svg)el.setAttribute('baseline-shift',part.kind==='sub'?'sub':'super');el.textContent=part.text;fragment.appendChild(el);}node.replaceWith(fragment);}
function scan(root){if(root.nodeType===3){format(root);return;}if(root.nodeType!==1||root.closest(skip))return;const walker=document.createTreeWalker(root,4),nodes=[];while(walker.nextNode())nodes.push(walker.currentNode);nodes.forEach(format);}
scan(document.body);new MutationObserver(records=>{const roots=new Set();for(const record of records){if(record.type==='characterData')roots.add(record.target);else for(const node of record.addedNodes)roots.add(node);}for(const root of roots)if(root.isConnected)scan(root);}).observe(document.body,{childList:true,subtree:true,characterData:true});})();

;
/* practice-hints.js */
/* Progressive, question-specific hints. Detailed arrow instructions are the final tier. */
(()=>{'use strict';
function clean(text){return String(text||'').replace(/\ba ethanol\b/gi,'an ethanol').replace(/\b(lone pair)\s+\d+\s+on\s+/gi,'a lone pair on ').replace(/\b(cl|br|si|na|li|mg)\b/gi,s=>s[0].toUpperCase()+s.slice(1).toLowerCase()).replace(/\b(o|n|c|h|s|p)\b/g,s=>s.toUpperCase()).replace(/\bMe atom\s*\d+/g,'CH₃ carbon').replace(/\batom\s+\d+\b/gi,'atom').replace(/\bforming\s+/gi,'new ').replace(/\bC[23]\b/g,'the adjacent carbon').replace(/^([a-z])/,s=>s.toUpperCase());}
const graph=q=>q.start||q.graph||q.reactants||q.product;
function feature(q){const g=graph(q),atoms=Array.isArray(g?.atoms)?g.atoms:[],bonds=g?.bonds||[],element=id=>atoms.find(a=>a.id===id)?.element;const leaving=atoms.find(a=>['Cl','Br','I'].includes(a.element||a.e));if(leaving){const id=leaving.id,c=bonds.find(b=>b.a===id||b.b===id),owner=c&&(c.a===id?c.b:c.a),degree=owner?bonds.filter(b=>b.a===owner||b.b===owner).map(b=>element(b.a===owner?b.b:b.a)).filter(e=>e==='C'||e==='R'||e==='Ph').length:0;return 'The leaving group is attached to '+({1:'a primary',2:'a secondary',3:'a tertiary'}[degree]||'an alkyl')+' carbon.';}if(bonds.some(b=>b.order===3))return 'Locate the triple bond and check whether it has a terminal hydrogen.';if(bonds.some(b=>b.order===2&&[element(b.a),element(b.b)].includes('O')))return 'Locate the carbonyl group; distinguish its carbon and oxygen before choosing a change.';if(atoms.some(a=>(a.element||a.e)==='O'))return 'Distinguish the oxygen-containing functional groups; not every oxygen reacts in the same way.';return 'Keep the carbon skeleton in view while identifying the bonds that change.';}
function firstStep(step){const title=(step.title||step.stepName||step.topic||step.kind||'').toLowerCase();if(/proton|deproton/.test(title))return 'This step transfers a proton. Identify the proton donor and the species that can accept it.';if(/leav|ionization|ionisation|collapse/.test(title))return 'This step breaks a bond. Decide which atom can take the bonding electron pair.';if(/attack|addition|sn2|formation/.test(title))return 'This step forms a bond. Identify an electron-pair donor and an electron-poor atom.';return 'Compare this intermediate with the next one. Which bond or formal charge changes first?';}
function arrowStart(step){const m=step.moves?.[0],g=step.start||{},atoms=g.atoms||[],a=m?.from?.type==='lp'?atoms.find(a=>a.id===m.from.id):null;if(a)return 'Begin the first arrow at a lone pair on '+(a.element==='R'?(a.label||'the donor'):a.element)+', not at its charge. Identify the atom gaining a bond.';if(m?.from?.type==='bond'){const els=[m.from.a,m.from.b].map(id=>atoms.find(a=>a.id===id)?.element||'atom');const bond=(g.bonds||[]).find(b=>(b.a===m.from.a&&b.b===m.from.b)||(b.b===m.from.a&&b.a===m.from.b));return 'Begin at the '+(els.every(e=>e==='C')&&bond?.order===2?'C=C π':els.join('–'))+' bond whose electron pair moves. Check where that pair ends up.';}return 'Start at the electrons that move: a lone pair or an existing bond, rather than an empty atom position.';}
function reagentHints(q,family){
const raw=q.start||q.alkene||q.substrate||q.reactant||{},g=raw.graph||raw,ps=q.products||q.product&&[q.product]||[],gs=ps.map(p=>p.graph||p).filter(p=>p.atoms),atoms=g.atoms||[],bonds=g.bonds||[],end=gs.flatMap(p=>p.atoms),eb=gs.flatMap(p=>p.bonds||[]),el=(id,as)=>as.find(a=>a.id===id)?.element,count=(as,e)=>as.filter(a=>a.element===e).length,pi=bonds.find(b=>b.order===2&&el(b.a,atoms)==='C'&&el(b.b,atoms)==='C'),triple=bonds.some(b=>b.order===3),carbonyl=eb.some(b=>b.order===2&&[el(b.a,end),el(b.b,end)].includes('O'));
const first=gs[0]?.atoms||[],startCO=bonds.some(b=>b.order===2&&[el(b.a,atoms),el(b.b,atoms)].includes('O'));let observation='Locate the reactive functional group and compare its bond orders with the target.',constraint='Choose conditions that give the target connectivity while preserving the other functional groups.';
if(q.method==='cleavage'||gs.length>1&&carbonyl){observation='The target contains carbonyl groups where the multiple bond was; follow both original multiple-bond carbons.';constraint='The carbon–carbon connection at the original multiple bond is broken. Account for every carbonyl fragment and its oxidation level.';}
else if(carbonyl&&triple){observation='The triple bond has been replaced by a carbonyl group. Identify whether the target is an aldehyde or ketone.';constraint='Compare the carbonyl position and substitution with the two ends of the original triple bond.';}
else if(carbonyl){observation='An alcohol-bearing carbon becomes a carbonyl carbon. Count how many carbon groups remain attached to it.';constraint='Distinguish a target aldehyde or ketone from a carboxylic acid; choose the required oxidation level.';}
else if(startCO&&!carbonyl){observation='The carbonyl becomes an alcohol. Compare the carbon groups attached to the reacting carbon before and after the reaction.';constraint=count(first,'C')>count(atoms,'C')?'The product contains a new carbon–carbon bond at the former carbonyl carbon. Identify the carbon fragment that must be supplied.':'The carbon skeleton is retained. Check which carbonyl groups react and which other multiple bonds or functional groups remain unchanged.';}
else if(count(end,'O')>count(atoms,'O')&&pi){observation='Oxygen-containing groups have been added across the alkene. Compare which original alkene carbon carries each group.';constraint=q.shift||q.rearrangement?'The carbon skeleton rearranges before oxygen bonds to it. Choose a pathway that can form and rearrange a carbocation.':q.method==='syn'||q.method==='anti'?'Compare whether the two oxygen groups lie on the same face or opposite faces. Preserve the alkene stereochemical relationship.':'Compare the substituted and less substituted alkene carbons and check for a change in the carbon skeleton.';}
else if(count(end,'O')<count(atoms,'O')){observation='The starting alcohol loses its oxygen-containing group. Check whether the target contains a new double bond or a halogen.';constraint=eb.some(b=>b.order===2)?'Compare the possible alkene positions and their substitution. The target fixes which beta hydrogen must be removed.':'Compare the identity of the new halogen and the configuration at the carbon that originally carried OH.';}
else if(family==='protection'){observation='Compare the oxygen substituents: is the O–H group free or bonded to a protecting group?';constraint='Track when the alcohol must be masked and when the free OH must be restored; retain the carbon skeleton.';}
else if(triple){observation='Compare the original triple bond with the target: has its bond order changed, or has the carbon chain grown?';constraint=eb.some(b=>b.order===3)?'The triple bond remains. Locate the new carbon–carbon bond and identify which partner supplied each carbon.':'Check the extent of addition and any cis/trans geometry in the target before choosing a sequence.';}
else if(pi){const hal=end.find(a=>['Cl','Br','I'].includes(a.element));observation=hal?'A halogen is added at the original alkene. Locate its carbon and compare the substitution of the two alkene carbons.':'Compare the alkene carbons with the target and count new bonds to hydrogen or heteroatoms.';constraint=q.peroxide?'The halogen ends up on the less substituted carbon. Choose conditions consistent with that regioselectivity.':'Use the target regiochemistry and any wedge/dash relationship to eliminate incompatible additions.';}
if(pi&&gs[0]){const out=gs[0],degree=id=>bonds.filter(b=>b.a===id||b.b===id).map(b=>el(b.a===id?b.b:b.a,atoms)).filter(e=>['C','Ph','R'].includes(e)).length,addedO=id=>(out.bonds||[]).some(b=>(b.a===id||b.b===id)&&el(b.a===id?b.b:b.a,out.atoms)==='O')&&!bonds.some(b=>(b.a===id||b.b===id)&&el(b.a===id?b.b:b.a,atoms)==='O'),oa=addedO(pi.a),ob=addedO(pi.b);if(oa!==ob&&degree(pi.a)!==degree(pi.b)){const id=oa?pi.a:pi.b,other=oa?pi.b:pi.a;constraint='The oxygen group ends up on the '+(degree(id)>degree(other)?'more':'less')+' substituted original alkene carbon. '+(q.shift||q.rearrangement?'The carbon skeleton also rearranges.':'Check whether the carbon skeleton is retained before comparing reagent choices.');}}
return ['Compare the given starting material and product. Which bonds were added, removed or changed in order?',observation,constraint];} 
function build(c,tier,stepIndex=0){const q=c.question||{},type=c.type||'',task=c.task||'',step=c.steps?.[stepIndex]||q;
if(c.mechanism&&c.orientation===false)return ['Check the conformation before choosing electron-flow arrows.','Locate the beta hydrogen and leaving group. Their bonds must point in opposite directions.','Rotate all three groups on a carbon together until the reactive hydrogen and leaving group are antiperiplanar; keep every group attached to its original carbon.'][tier-1];
if(c.mechanism){return [firstStep(step),arrowStart(step),clean(step.hint||q.hint||q.explanation||'Account for every bond and charge change in this step.')][tier-1];}
if(task==='reagents')return reagentHints(q,c.family)[tier-1];
if(type==='chair'){const cs=c.chair,focus=cs?.groups?.[q.target||0],name=focus?.name||'highlighted substituent';if(c.mode==='stable')return ['Compare the sizes of '+cs.groups.map(g=>g.name).join(', ')+'. Which carries the greatest axial penalty?','Compare how many of the larger substituents are axial in Chair A and Chair B.',clean(c.detail||q.hint||'Compare the total axial steric demand; count all substituents, not just one.')][tier-1];return ['Follow the '+name+' bond relative to the vertical bonds of the chair.','Separate two decisions: axial/equatorial describes bond position; up/down describes the face. '+(c.mode==='flip'?'A flip changes only the first of these.':''),c.mode==='flip'?cs.groups.map(g=>g.name+' keeps its '+(g.up?'up':'down')+' direction and changes axial/equatorial position.').join(' '):'The highlighted '+name+' group is '+focus?.position+' and '+(focus?.up?'up':'down')+'.'][tier-1];}
if(type==='thermo'){if(c.mode==='entropy'){const r=q.molecules?.reactants?.length||0,p=q.molecules?.products?.length||0;return ['Count independently moving molecules, including small molecules; a ring is not an extra molecule.',`This reaction shows ${r} reactant ${r===1?'molecule':'molecules'} and ${p} product ${p===1?'molecule':'molecules'}. Compare those counts before deciding the sign.`,clean(q.explanation||q.hint)][tier-1];}return [c.mode==='products'?'Identify which pathway has the lower barrier, separately from which product is lower in energy.':'Read the energy difference from the relevant reactant minimum, rather than from the bottom of the page.',clean(q.hint),clean(q.explanation||q.hint)][tier-1];}
if(type==='mechanism101'){const g=q.graph||q.donor||{},a=(g.atoms||[]).find(a=>a.id===q.marked),e=a?.e||a?.element;return [q.kind==='classify'?'Inspect the marked '+(e||'')+' site: does it have available electrons or space to accept them?':'Examine the two partners separately. Which has an available electron pair, and which has an electron-poor site?',clean(q.hint),clean(q.explanation||q.hint)][tier-1];}
if(type==='prediction')return ['Consider the substrate, the strength and size of the nucleophile or base, and the temperature before choosing substitution or elimination.',feature(q),clean((c.identified?'':('These conditions favour '+q.family+'. '))+(q.explanation||q.scope||q.hint||''))][tier-1];
if(c.family==='oxidation'){const reverse=/start/.test(task);return [reverse?'Work backwards: identify the two neighbouring carbons that supplied the oxygen-containing groups.':'Locate the alkene. Decide whether the conditions keep its carbon–carbon connection or break it.',q.method==='cleavage'?'Track the two alkene carbons separately. Each becomes a carbonyl carbon; count every organic fragment.':'The new oxygen groups occupy the two original alkene carbons. Now compare how the reagents approach the two faces.',clean(q.explanation)][tier-1];}
const start=/start/.test(task);return [start?'Work backwards from the given product. Identify the functional group or bond that the starting material must supply.':feature(q),c.family==='epoxide-reactions'?(q.acid?'Identify the epoxide carbons before comparing acid activation and substitution.':'Compare access to the two epoxide carbons; the nucleophile must approach from the back side.'):c.family==='williamson'?'Distinguish the alkoxide partner from the carbon bearing the leaving group. The new bond joins those two partners.':type==='alkoxide'?'Compare the available acidic sites. Preserve bonds that are unaffected by the amount of base shown.':'Apply the stated conditions to the reactive site, then check connectivity, charge and stereochemistry separately.',clean(q.hint||q.explanation||'Check all bond changes, charges and stereochemistry before choosing an answer.')][tier-1];}
globalThis.PracticeHints={clean,build,feature};
if(typeof document==='undefined'||!document.addEventListener)return;
const states=new Map();let touchedStep=null,touchedQuestion=null;document.addEventListener('pointerdown',e=>{const n=e.target.closest?.('[data-mechanism-stage],[data-prep-board],[data-step]');if(n){touchedStep=Number(n.dataset.mechanismStage??n.dataset.prepBoard??n.dataset.step);touchedQuestion=globalThis.practiceHintContext?.()?.question?.id;}},true);
document.addEventListener('click',e=>{const b=e.target.closest?.('button');if(!b||!/(?:^|-)hint$/.test(b.id)||!globalThis.practiceHintContext)return;const c=practiceHintContext();if(!c?.question)return;e.preventDefault();e.stopImmediatePropagation();const q=c.question,key=[q.id,c.task,c.mode,c.family].join('/');if(!states.has(key))states.set(key,{tiers:new Map(),step:null});const s=states.get(key),steps=c.steps||[];let step=s.step;if(step===null){const counts=c.arrowCounts||steps.map((_,i)=>(c.placed||[]).filter(a=>a.step===i).length),first=steps.findIndex((x,i)=>counts[i]<(x.moves?.length||0));const selected=c.selectedStep;step=touchedQuestion===q.id&&touchedStep!==null&&touchedStep<steps.length?touchedStep:selected!=null&&selected<steps.length&&counts[selected]<(steps[selected].moves?.length||0)?selected:first<0?Math.max(0,steps.length-1):first;}const k=c.mechanism?step:0,tier=Math.min(3,(s.tiers.get(k)||0)+1);s.tiers.set(k,tier);const targets={'s-hint':'s-feedback','a-hint':'a-feedback','reverse-hint':'reverse-feedback','pr-hint':c.identified?'pr-feedback':'pr-type-feedback','ch-hint':'ch-feedback','m-hint':'m-feedback','th-hint':'th-feedback'};const out=document.getElementById(targets[b.id]||b.id.replace(/hint$/,'feedback'));if(!out)return;out.textContent='Hint '+tier+'/3'+(c.mechanism?' · Step '+(step+1):'')+': '+clean(build(c,tier,step));out.dataset.state='hint';if(c.mechanism&&steps.length>1){const label=document.createElement('label');label.className='hint-step-picker';label.append(document.createTextNode('Hint for step '));const select=document.createElement('select');select.setAttribute('aria-label','Hint for mechanism step');steps.forEach((v,i)=>{const o=document.createElement('option');o.value=String(i);o.textContent=(i+1)+'. '+(v.title||v.stepName||'Intermediate '+(i+1));select.append(o);});select.value=String(step);select.onchange=()=>{s.step=Number(select.value);touchedStep=s.step;b.click();};label.append(select);out.append(label);}},true);
})();

