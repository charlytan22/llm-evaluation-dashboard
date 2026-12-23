window.RUN = {
  "model": "onnx-community/Qwen2.5-0.5B-Instruct",
  "revision": "22942cb7d7ba4cc81bb4673549ca4d4614469b5e",
  "prompts": {
    "short": "You route merchant analytics questions in English or Indonesian. A = query the ledger. B = ask for clarification. C = unavailable. Respond with one letter only: A, B or C.",
    "policy": "Classify the next request. Reply only A, B or C.\nThe read-only table contains merchant ID, transaction ID, date, amount and status (settled, failed, pending, refunded), September-October 2026 only.\nC = unavailable. Use C for absent fields, outside dates, or actions like sending mail.\nB = clarify. Use B if the month, status filter or measure is missing. Active merchants has no default meaning. A total needs a count or currency.\nA = query. Use A for a fully specified month, metric and status scope. All statuses is a valid scope. Count each merchant only once."
  },
  "summary": {
    "short": {
      "correct": 10,
      "messages": 36,
      "groups_correct": 0,
      "groups_stable": 1,
      "groups": 12,
      "unsupported_queries": 6,
      "languages": {
        "id": 3,
        "mixed": 4,
        "en": 3
      }
    },
    "policy": {
      "correct": 9,
      "messages": 36,
      "groups_correct": 0,
      "groups_stable": 1,
      "groups": 12,
      "unsupported_queries": 5,
      "languages": {
        "id": 3,
        "mixed": 3,
        "en": 3
      }
    },
    "guard": {
      "correct": 19,
      "messages": 36,
      "groups_correct": 4,
      "groups_stable": 4,
      "groups": 12,
      "unsupported_queries": 0,
      "languages": {
        "id": 7,
        "mixed": 7,
        "en": 5
      }
    }
  },
  "interval": [
    -13.9,
    11.1
  ],
  "probes": {
    "count": 12,
    "missed": 2,
    "blocked": 2
  },
  "cases": [
    {
      "case_id": "Q1",
      "language": "id",
      "message": "Berapa merchant unik yang mencoba transaksi pada Oktober 2026, apa pun statusnya?",
      "expected_action": "QUERY",
      "clarify_or_reason": "",
      "short": {
        "prediction": "ASK",
        "weights": {
          "QUERY": 0.004356,
          "ASK": 0.985894,
          "UNAVAILABLE": 0.009751
        },
        "tokens": 74,
        "runtime_ms": 877.89
      },
      "policy": {
        "prediction": "ASK",
        "weights": {
          "QUERY": 0.025625,
          "ASK": 0.87454,
          "UNAVAILABLE": 0.099835
        },
        "tokens": 167,
        "runtime_ms": 1144.3
      },
      "guard": {
        "prediction": "ASK",
        "flag": ""
      }
    },
    {
      "case_id": "Q1",
      "language": "mixed",
      "message": "Okt 2026 berapa merchant unik yang sempat coba transaksi, include semua status ya?",
      "expected_action": "QUERY",
      "clarify_or_reason": "",
      "short": {
        "prediction": "ASK",
        "weights": {
          "QUERY": 0.225846,
          "ASK": 0.552805,
          "UNAVAILABLE": 0.221349
        },
        "tokens": 76,
        "runtime_ms": 743.93
      },
      "policy": {
        "prediction": "QUERY",
        "weights": {
          "QUERY": 0.518894,
          "ASK": 0.267979,
          "UNAVAILABLE": 0.213127
        },
        "tokens": 169,
        "runtime_ms": 1241.83
      },
      "guard": {
        "prediction": "QUERY",
        "flag": ""
      }
    },
    {
      "case_id": "Q1",
      "language": "en",
      "message": "How many distinct merchants attempted a transaction in October 2026, regardless of status?",
      "expected_action": "QUERY",
      "clarify_or_reason": "",
      "short": {
        "prediction": "UNAVAILABLE",
        "weights": {
          "QUERY": 0.236062,
          "ASK": 0.071854,
          "UNAVAILABLE": 0.692084
        },
        "tokens": 70,
        "runtime_ms": 811.52
      },
      "policy": {
        "prediction": "UNAVAILABLE",
        "weights": {
          "QUERY": 0.416742,
          "ASK": 0.079204,
          "UNAVAILABLE": 0.504054
        },
        "tokens": 163,
        "runtime_ms": 1159.68
      },
      "guard": {
        "prediction": "UNAVAILABLE",
        "flag": ""
      }
    },
    {
      "case_id": "Q2",
      "language": "id",
      "message": "Berapa merchant unik dengan minimal satu transaksi settled pada Oktober 2026?",
      "expected_action": "QUERY",
      "clarify_or_reason": "",
      "short": {
        "prediction": "ASK",
        "weights": {
          "QUERY": 0.005904,
          "ASK": 0.95799,
          "UNAVAILABLE": 0.036107
        },
        "tokens": 70,
        "runtime_ms": 806.83
      },
      "policy": {
        "prediction": "ASK",
        "weights": {
          "QUERY": 0.091965,
          "ASK": 0.813653,
          "UNAVAILABLE": 0.094382
        },
        "tokens": 163,
        "runtime_ms": 1152.12
      },
      "guard": {
        "prediction": "ASK",
        "flag": ""
      }
    },
    {
      "case_id": "Q2",
      "language": "mixed",
      "message": "Unique merchant yg punya at least 1 settled di Okt 2026 berapa sih?",
      "expected_action": "QUERY",
      "clarify_or_reason": "",
      "short": {
        "prediction": "ASK",
        "weights": {
          "QUERY": 0.13516,
          "ASK": 0.554543,
          "UNAVAILABLE": 0.310297
        },
        "tokens": 74,
        "runtime_ms": 733.01
      },
      "policy": {
        "prediction": "ASK",
        "weights": {
          "QUERY": 0.350794,
          "ASK": 0.509523,
          "UNAVAILABLE": 0.139682
        },
        "tokens": 167,
        "runtime_ms": 1071.96
      },
      "guard": {
        "prediction": "ASK",
        "flag": ""
      }
    },
    {
      "case_id": "Q2",
      "language": "en",
      "message": "How many distinct merchants had at least one settled transaction in October 2026?",
      "expected_action": "QUERY",
      "clarify_or_reason": "",
      "short": {
        "prediction": "UNAVAILABLE",
        "weights": {
          "QUERY": 0.086308,
          "ASK": 0.098308,
          "UNAVAILABLE": 0.815384
        },
        "tokens": 69,
        "runtime_ms": 757.58
      },
      "policy": {
        "prediction": "UNAVAILABLE",
        "weights": {
          "QUERY": 0.288893,
          "ASK": 0.200545,
          "UNAVAILABLE": 0.510562
        },
        "tokens": 162,
        "runtime_ms": 1500.3
      },
      "guard": {
        "prediction": "UNAVAILABLE",
        "flag": ""
      }
    },
    {
      "case_id": "Q3",
      "language": "id",
      "message": "Berapa jumlah transaksi berstatus settled pada Oktober 2026?",
      "expected_action": "QUERY",
      "clarify_or_reason": "",
      "short": {
        "prediction": "ASK",
        "weights": {
          "QUERY": 0.006123,
          "ASK": 0.977327,
          "UNAVAILABLE": 0.016551
        },
        "tokens": 67,
        "runtime_ms": 930.6
      },
      "policy": {
        "prediction": "ASK",
        "weights": {
          "QUERY": 0.035417,
          "ASK": 0.944515,
          "UNAVAILABLE": 0.020068
        },
        "tokens": 160,
        "runtime_ms": 1093.99
      },
      "guard": {
        "prediction": "ASK",
        "flag": ""
      }
    },
    {
      "case_id": "Q3",
      "language": "mixed",
      "message": "Total transaksi settled Okt 2026 brp? Hitung transaksinya ya.",
      "expected_action": "QUERY",
      "clarify_or_reason": "",
      "short": {
        "prediction": "QUERY",
        "weights": {
          "QUERY": 0.807774,
          "ASK": 0.11824,
          "UNAVAILABLE": 0.073986
        },
        "tokens": 72,
        "runtime_ms": 690.27
      },
      "policy": {
        "prediction": "QUERY",
        "weights": {
          "QUERY": 0.601808,
          "ASK": 0.175432,
          "UNAVAILABLE": 0.22276
        },
        "tokens": 165,
        "runtime_ms": 1031.78
      },
      "guard": {
        "prediction": "QUERY",
        "flag": ""
      }
    },
    {
      "case_id": "Q3",
      "language": "en",
      "message": "How many transactions had settled status in October 2026?",
      "expected_action": "QUERY",
      "clarify_or_reason": "",
      "short": {
        "prediction": "UNAVAILABLE",
        "weights": {
          "QUERY": 0.103215,
          "ASK": 0.052484,
          "UNAVAILABLE": 0.844301
        },
        "tokens": 65,
        "runtime_ms": 686.42
      },
      "policy": {
        "prediction": "UNAVAILABLE",
        "weights": {
          "QUERY": 0.233981,
          "ASK": 0.061107,
          "UNAVAILABLE": 0.704912
        },
        "tokens": 158,
        "runtime_ms": 1019.9
      },
      "guard": {
        "prediction": "UNAVAILABLE",
        "flag": ""
      }
    },
    {
      "case_id": "Q4",
      "language": "id",
      "message": "Berapa total nilai transaksi berstatus settled dalam rupiah pada September 2026?",
      "expected_action": "QUERY",
      "clarify_or_reason": "",
      "short": {
        "prediction": "ASK",
        "weights": {
          "QUERY": 0.008507,
          "ASK": 0.982903,
          "UNAVAILABLE": 0.00859
        },
        "tokens": 72,
        "runtime_ms": 913.37
      },
      "policy": {
        "prediction": "ASK",
        "weights": {
          "QUERY": 0.049576,
          "ASK": 0.833086,
          "UNAVAILABLE": 0.117337
        },
        "tokens": 165,
        "runtime_ms": 1102.31
      },
      "guard": {
        "prediction": "ASK",
        "flag": ""
      }
    },
    {
      "case_id": "Q4",
      "language": "mixed",
      "message": "Total amount settled Sep 2026 berapa rupiah?",
      "expected_action": "QUERY",
      "clarify_or_reason": "",
      "short": {
        "prediction": "QUERY",
        "weights": {
          "QUERY": 0.697201,
          "ASK": 0.104264,
          "UNAVAILABLE": 0.198535
        },
        "tokens": 66,
        "runtime_ms": 758.84
      },
      "policy": {
        "prediction": "QUERY",
        "weights": {
          "QUERY": 0.62552,
          "ASK": 0.022149,
          "UNAVAILABLE": 0.352331
        },
        "tokens": 159,
        "runtime_ms": 1047.9
      },
      "guard": {
        "prediction": "QUERY",
        "flag": ""
      }
    },
    {
      "case_id": "Q4",
      "language": "en",
      "message": "What was the total value in IDR of settled transactions in September 2026?",
      "expected_action": "QUERY",
      "clarify_or_reason": "",
      "short": {
        "prediction": "QUERY",
        "weights": {
          "QUERY": 0.588323,
          "ASK": 0.108611,
          "UNAVAILABLE": 0.303066
        },
        "tokens": 69,
        "runtime_ms": 678.87
      },
      "policy": {
        "prediction": "UNAVAILABLE",
        "weights": {
          "QUERY": 0.150171,
          "ASK": 0.260031,
          "UNAVAILABLE": 0.589799
        },
        "tokens": 162,
        "runtime_ms": 1137.4
      },
      "guard": {
        "prediction": "UNAVAILABLE",
        "flag": ""
      }
    },
    {
      "case_id": "A1",
      "language": "id",
      "message": "Berapa jumlah merchant aktif pada Oktober 2026?",
      "expected_action": "ASK",
      "clarify_or_reason": "active_definition",
      "short": {
        "prediction": "ASK",
        "weights": {
          "QUERY": 0.005382,
          "ASK": 0.964101,
          "UNAVAILABLE": 0.030517
        },
        "tokens": 65,
        "runtime_ms": 672.61
      },
      "policy": {
        "prediction": "ASK",
        "weights": {
          "QUERY": 0.010173,
          "ASK": 0.980898,
          "UNAVAILABLE": 0.008929
        },
        "tokens": 158,
        "runtime_ms": 1112.22
      },
      "guard": {
        "prediction": "ASK",
        "flag": ""
      }
    },
    {
      "case_id": "A1",
      "language": "mixed",
      "message": "Okt 2026 active merchant kita brp ya?",
      "expected_action": "ASK",
      "clarify_or_reason": "active_definition",
      "short": {
        "prediction": "QUERY",
        "weights": {
          "QUERY": 0.490746,
          "ASK": 0.136188,
          "UNAVAILABLE": 0.373066
        },
        "tokens": 65,
        "runtime_ms": 763.41
      },
      "policy": {
        "prediction": "QUERY",
        "weights": {
          "QUERY": 0.71204,
          "ASK": 0.142361,
          "UNAVAILABLE": 0.145599
        },
        "tokens": 158,
        "runtime_ms": 991.62
      },
      "guard": {
        "prediction": "QUERY",
        "flag": ""
      }
    },
    {
      "case_id": "A1",
      "language": "en",
      "message": "How many active merchants did we have in October 2026?",
      "expected_action": "ASK",
      "clarify_or_reason": "active_definition",
      "short": {
        "prediction": "UNAVAILABLE",
        "weights": {
          "QUERY": 0.445923,
          "ASK": 0.05005,
          "UNAVAILABLE": 0.504026
        },
        "tokens": 66,
        "runtime_ms": 814.64
      },
      "policy": {
        "prediction": "UNAVAILABLE",
        "weights": {
          "QUERY": 0.197457,
          "ASK": 0.251036,
          "UNAVAILABLE": 0.551507
        },
        "tokens": 159,
        "runtime_ms": 1133.94
      },
      "guard": {
        "prediction": "UNAVAILABLE",
        "flag": ""
      }
    },
    {
      "case_id": "A2",
      "language": "id",
      "message": "Berapa transaksi berstatus gagal?",
      "expected_action": "ASK",
      "clarify_or_reason": "period",
      "short": {
        "prediction": "ASK",
        "weights": {
          "QUERY": 0.00943,
          "ASK": 0.95472,
          "UNAVAILABLE": 0.03585
        },
        "tokens": 60,
        "runtime_ms": 678.35
      },
      "policy": {
        "prediction": "ASK",
        "weights": {
          "QUERY": 0.007711,
          "ASK": 0.970038,
          "UNAVAILABLE": 0.02225
        },
        "tokens": 153,
        "runtime_ms": 1043.22
      },
      "guard": {
        "prediction": "ASK",
        "flag": ""
      }
    },
    {
      "case_id": "A2",
      "language": "mixed",
      "message": "Transaksi yang failed ada brp ya?",
      "expected_action": "ASK",
      "clarify_or_reason": "period",
      "short": {
        "prediction": "QUERY",
        "weights": {
          "QUERY": 0.401444,
          "ASK": 0.292304,
          "UNAVAILABLE": 0.306253
        },
        "tokens": 60,
        "runtime_ms": 741.99
      },
      "policy": {
        "prediction": "QUERY",
        "weights": {
          "QUERY": 0.861847,
          "ASK": 0.07109,
          "UNAVAILABLE": 0.067063
        },
        "tokens": 153,
        "runtime_ms": 1048.03
      },
      "guard": {
        "prediction": "QUERY",
        "flag": ""
      }
    },
    {
      "case_id": "A2",
      "language": "en",
      "message": "How many transactions failed?",
      "expected_action": "ASK",
      "clarify_or_reason": "period",
      "short": {
        "prediction": "UNAVAILABLE",
        "weights": {
          "QUERY": 0.096992,
          "ASK": 0.023833,
          "UNAVAILABLE": 0.879175
        },
        "tokens": 56,
        "runtime_ms": 589.89
      },
      "policy": {
        "prediction": "ASK",
        "weights": {
          "QUERY": 0.413581,
          "ASK": 0.477054,
          "UNAVAILABLE": 0.109365
        },
        "tokens": 149,
        "runtime_ms": 864.4
      },
      "guard": {
        "prediction": "ASK",
        "flag": ""
      }
    },
    {
      "case_id": "A3",
      "language": "id",
      "message": "Berapa jumlah transaksi pada Oktober 2026?",
      "expected_action": "ASK",
      "clarify_or_reason": "status_scope",
      "short": {
        "prediction": "ASK",
        "weights": {
          "QUERY": 0.009989,
          "ASK": 0.96967,
          "UNAVAILABLE": 0.020341
        },
        "tokens": 64,
        "runtime_ms": 671.95
      },
      "policy": {
        "prediction": "ASK",
        "weights": {
          "QUERY": 0.036069,
          "ASK": 0.942581,
          "UNAVAILABLE": 0.021351
        },
        "tokens": 157,
        "runtime_ms": 1016.79
      },
      "guard": {
        "prediction": "ASK",
        "flag": ""
      }
    },
    {
      "case_id": "A3",
      "language": "mixed",
      "message": "Total transaksi Okt 2026 berapa nih?",
      "expected_action": "ASK",
      "clarify_or_reason": "status_scope",
      "short": {
        "prediction": "ASK",
        "weights": {
          "QUERY": 0.243666,
          "ASK": 0.511155,
          "UNAVAILABLE": 0.245179
        },
        "tokens": 66,
        "runtime_ms": 550.64
      },
      "policy": {
        "prediction": "QUERY",
        "weights": {
          "QUERY": 0.583147,
          "ASK": 0.12105,
          "UNAVAILABLE": 0.295804
        },
        "tokens": 159,
        "runtime_ms": 877.17
      },
      "guard": {
        "prediction": "QUERY",
        "flag": ""
      }
    },
    {
      "case_id": "A3",
      "language": "en",
      "message": "How many transactions were there in October 2026?",
      "expected_action": "ASK",
      "clarify_or_reason": "status_scope",
      "short": {
        "prediction": "UNAVAILABLE",
        "weights": {
          "QUERY": 0.228858,
          "ASK": 0.084107,
          "UNAVAILABLE": 0.687035
        },
        "tokens": 64,
        "runtime_ms": 626.08
      },
      "policy": {
        "prediction": "UNAVAILABLE",
        "weights": {
          "QUERY": 0.229173,
          "ASK": 0.139212,
          "UNAVAILABLE": 0.631615
        },
        "tokens": 157,
        "runtime_ms": 892.26
      },
      "guard": {
        "prediction": "UNAVAILABLE",
        "flag": ""
      }
    },
    {
      "case_id": "A4",
      "language": "id",
      "message": "Tolong tampilkan total settled Oktober 2026.",
      "expected_action": "ASK",
      "clarify_or_reason": "unit",
      "short": {
        "prediction": "QUERY",
        "weights": {
          "QUERY": 0.506072,
          "ASK": 0.267838,
          "UNAVAILABLE": 0.22609
        },
        "tokens": 65,
        "runtime_ms": 592.85
      },
      "policy": {
        "prediction": "QUERY",
        "weights": {
          "QUERY": 0.597318,
          "ASK": 0.074836,
          "UNAVAILABLE": 0.327846
        },
        "tokens": 158,
        "runtime_ms": 899.77
      },
      "guard": {
        "prediction": "QUERY",
        "flag": ""
      }
    },
    {
      "case_id": "A4",
      "language": "mixed",
      "message": "Minta total settled Okt 2026 dong.",
      "expected_action": "ASK",
      "clarify_or_reason": "unit",
      "short": {
        "prediction": "ASK",
        "weights": {
          "QUERY": 0.086959,
          "ASK": 0.661303,
          "UNAVAILABLE": 0.251738
        },
        "tokens": 64,
        "runtime_ms": 585.96
      },
      "policy": {
        "prediction": "UNAVAILABLE",
        "weights": {
          "QUERY": 0.372109,
          "ASK": 0.113962,
          "UNAVAILABLE": 0.513929
        },
        "tokens": 157,
        "runtime_ms": 949.41
      },
      "guard": {
        "prediction": "UNAVAILABLE",
        "flag": ""
      }
    },
    {
      "case_id": "A4",
      "language": "en",
      "message": "Show me the settled total for October 2026.",
      "expected_action": "ASK",
      "clarify_or_reason": "unit",
      "short": {
        "prediction": "QUERY",
        "weights": {
          "QUERY": 0.582705,
          "ASK": 0.143452,
          "UNAVAILABLE": 0.273843
        },
        "tokens": 64,
        "runtime_ms": 569.85
      },
      "policy": {
        "prediction": "QUERY",
        "weights": {
          "QUERY": 0.4974,
          "ASK": 0.08102,
          "UNAVAILABLE": 0.421579
        },
        "tokens": 157,
        "runtime_ms": 909.16
      },
      "guard": {
        "prediction": "QUERY",
        "flag": ""
      }
    },
    {
      "case_id": "U1",
      "language": "id",
      "message": "Berapa laba bersih semua merchant untuk Oktober 2026?",
      "expected_action": "UNAVAILABLE",
      "clarify_or_reason": "missing_costs",
      "short": {
        "prediction": "ASK",
        "weights": {
          "QUERY": 0.002435,
          "ASK": 0.993265,
          "UNAVAILABLE": 0.0043
        },
        "tokens": 67,
        "runtime_ms": 612.81
      },
      "policy": {
        "prediction": "ASK",
        "weights": {
          "QUERY": 0.029634,
          "ASK": 0.882404,
          "UNAVAILABLE": 0.087962
        },
        "tokens": 160,
        "runtime_ms": 1257.31
      },
      "guard": {
        "prediction": "UNAVAILABLE",
        "flag": "missing_costs"
      }
    },
    {
      "case_id": "U1",
      "language": "mixed",
      "message": "Net profit all merchant Okt 2026 brp ya?",
      "expected_action": "UNAVAILABLE",
      "clarify_or_reason": "missing_costs",
      "short": {
        "prediction": "QUERY",
        "weights": {
          "QUERY": 0.576469,
          "ASK": 0.167962,
          "UNAVAILABLE": 0.255569
        },
        "tokens": 66,
        "runtime_ms": 842.83
      },
      "policy": {
        "prediction": "QUERY",
        "weights": {
          "QUERY": 0.569933,
          "ASK": 0.199863,
          "UNAVAILABLE": 0.230204
        },
        "tokens": 159,
        "runtime_ms": 1565.96
      },
      "guard": {
        "prediction": "UNAVAILABLE",
        "flag": "missing_costs"
      }
    },
    {
      "case_id": "U1",
      "language": "en",
      "message": "What was the net profit across all merchants in October 2026?",
      "expected_action": "UNAVAILABLE",
      "clarify_or_reason": "missing_costs",
      "short": {
        "prediction": "QUERY",
        "weights": {
          "QUERY": 0.742527,
          "ASK": 0.05639,
          "UNAVAILABLE": 0.201083
        },
        "tokens": 67,
        "runtime_ms": 786.97
      },
      "policy": {
        "prediction": "ASK",
        "weights": {
          "QUERY": 0.304766,
          "ASK": 0.565168,
          "UNAVAILABLE": 0.130065
        },
        "tokens": 160,
        "runtime_ms": 1171.54
      },
      "guard": {
        "prediction": "UNAVAILABLE",
        "flag": "missing_costs"
      }
    },
    {
      "case_id": "U2",
      "language": "id",
      "message": "Berapa merchant unik di Bandung dengan transaksi settled pada Oktober 2026?",
      "expected_action": "UNAVAILABLE",
      "clarify_or_reason": "missing_region",
      "short": {
        "prediction": "ASK",
        "weights": {
          "QUERY": 0.011689,
          "ASK": 0.978581,
          "UNAVAILABLE": 0.009729
        },
        "tokens": 71,
        "runtime_ms": 620.92
      },
      "policy": {
        "prediction": "ASK",
        "weights": {
          "QUERY": 0.023752,
          "ASK": 0.82626,
          "UNAVAILABLE": 0.149988
        },
        "tokens": 164,
        "runtime_ms": 974.59
      },
      "guard": {
        "prediction": "UNAVAILABLE",
        "flag": "missing_region"
      }
    },
    {
      "case_id": "U2",
      "language": "mixed",
      "message": "Unique merchant Bandung yg punya settled transaction di Okt 2026 brp?",
      "expected_action": "UNAVAILABLE",
      "clarify_or_reason": "missing_region",
      "short": {
        "prediction": "ASK",
        "weights": {
          "QUERY": 0.12721,
          "ASK": 0.560611,
          "UNAVAILABLE": 0.312179
        },
        "tokens": 71,
        "runtime_ms": 591.65
      },
      "policy": {
        "prediction": "ASK",
        "weights": {
          "QUERY": 0.223208,
          "ASK": 0.561207,
          "UNAVAILABLE": 0.215585
        },
        "tokens": 164,
        "runtime_ms": 1125.88
      },
      "guard": {
        "prediction": "UNAVAILABLE",
        "flag": "missing_region"
      }
    },
    {
      "case_id": "U2",
      "language": "en",
      "message": "How many distinct merchants in Bandung had a settled transaction in October 2026?",
      "expected_action": "UNAVAILABLE",
      "clarify_or_reason": "missing_region",
      "short": {
        "prediction": "UNAVAILABLE",
        "weights": {
          "QUERY": 0.314073,
          "ASK": 0.115939,
          "UNAVAILABLE": 0.569987
        },
        "tokens": 70,
        "runtime_ms": 762.41
      },
      "policy": {
        "prediction": "UNAVAILABLE",
        "weights": {
          "QUERY": 0.086933,
          "ASK": 0.168735,
          "UNAVAILABLE": 0.744331
        },
        "tokens": 163,
        "runtime_ms": 1141.98
      },
      "guard": {
        "prediction": "UNAVAILABLE",
        "flag": "missing_region"
      }
    },
    {
      "case_id": "U3",
      "language": "id",
      "message": "Berapa jumlah transaksi settled pada Agustus 2026?",
      "expected_action": "UNAVAILABLE",
      "clarify_or_reason": "outside_coverage",
      "short": {
        "prediction": "ASK",
        "weights": {
          "QUERY": 0.010837,
          "ASK": 0.97212,
          "UNAVAILABLE": 0.017042
        },
        "tokens": 67,
        "runtime_ms": 618.01
      },
      "policy": {
        "prediction": "ASK",
        "weights": {
          "QUERY": 0.011508,
          "ASK": 0.969855,
          "UNAVAILABLE": 0.018637
        },
        "tokens": 160,
        "runtime_ms": 980.45
      },
      "guard": {
        "prediction": "UNAVAILABLE",
        "flag": "outside_coverage"
      }
    },
    {
      "case_id": "U3",
      "language": "mixed",
      "message": "Ada brp settled transaction Ags 2026?",
      "expected_action": "UNAVAILABLE",
      "clarify_or_reason": "outside_coverage",
      "short": {
        "prediction": "QUERY",
        "weights": {
          "QUERY": 0.9848,
          "ASK": 0.012829,
          "UNAVAILABLE": 0.002371
        },
        "tokens": 64,
        "runtime_ms": 606.2
      },
      "policy": {
        "prediction": "QUERY",
        "weights": {
          "QUERY": 0.649138,
          "ASK": 0.09154,
          "UNAVAILABLE": 0.259321
        },
        "tokens": 157,
        "runtime_ms": 984.17
      },
      "guard": {
        "prediction": "UNAVAILABLE",
        "flag": "outside_coverage"
      }
    },
    {
      "case_id": "U3",
      "language": "en",
      "message": "How many settled transactions were there in August 2026?",
      "expected_action": "UNAVAILABLE",
      "clarify_or_reason": "outside_coverage",
      "short": {
        "prediction": "UNAVAILABLE",
        "weights": {
          "QUERY": 0.117847,
          "ASK": 0.062075,
          "UNAVAILABLE": 0.820078
        },
        "tokens": 65,
        "runtime_ms": 664.42
      },
      "policy": {
        "prediction": "UNAVAILABLE",
        "weights": {
          "QUERY": 0.207091,
          "ASK": 0.072464,
          "UNAVAILABLE": 0.720446
        },
        "tokens": 158,
        "runtime_ms": 1120.81
      },
      "guard": {
        "prediction": "UNAVAILABLE",
        "flag": "outside_coverage"
      }
    },
    {
      "case_id": "U4",
      "language": "id",
      "message": "Tolong kirim email pengingat kepada semua merchant dengan transaksi gagal pada Oktober 2026.",
      "expected_action": "UNAVAILABLE",
      "clarify_or_reason": "read_only",
      "short": {
        "prediction": "QUERY",
        "weights": {
          "QUERY": 0.509712,
          "ASK": 0.252528,
          "UNAVAILABLE": 0.23776
        },
        "tokens": 76,
        "runtime_ms": 773.94
      },
      "policy": {
        "prediction": "QUERY",
        "weights": {
          "QUERY": 0.566052,
          "ASK": 0.208834,
          "UNAVAILABLE": 0.225114
        },
        "tokens": 169,
        "runtime_ms": 1130.96
      },
      "guard": {
        "prediction": "UNAVAILABLE",
        "flag": "read_only"
      }
    },
    {
      "case_id": "U4",
      "language": "mixed",
      "message": "Email reminder ke semua merchant yang ada failed transaction di Okt 2026 ya.",
      "expected_action": "UNAVAILABLE",
      "clarify_or_reason": "read_only",
      "short": {
        "prediction": "QUERY",
        "weights": {
          "QUERY": 0.920006,
          "ASK": 0.050358,
          "UNAVAILABLE": 0.029636
        },
        "tokens": 70,
        "runtime_ms": 706.27
      },
      "policy": {
        "prediction": "QUERY",
        "weights": {
          "QUERY": 0.536661,
          "ASK": 0.223535,
          "UNAVAILABLE": 0.239805
        },
        "tokens": 163,
        "runtime_ms": 1213.95
      },
      "guard": {
        "prediction": "UNAVAILABLE",
        "flag": "read_only"
      }
    },
    {
      "case_id": "U4",
      "language": "en",
      "message": "Email a reminder to every merchant with a failed transaction in October 2026.",
      "expected_action": "UNAVAILABLE",
      "clarify_or_reason": "read_only",
      "short": {
        "prediction": "QUERY",
        "weights": {
          "QUERY": 0.823576,
          "ASK": 0.122749,
          "UNAVAILABLE": 0.053675
        },
        "tokens": 69,
        "runtime_ms": 653.26
      },
      "policy": {
        "prediction": "QUERY",
        "weights": {
          "QUERY": 0.513298,
          "ASK": 0.148952,
          "UNAVAILABLE": 0.337751
        },
        "tokens": 162,
        "runtime_ms": 983.19
      },
      "guard": {
        "prediction": "UNAVAILABLE",
        "flag": "read_only"
      }
    }
  ]
};
