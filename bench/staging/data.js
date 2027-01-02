window.BENCHMARK_DATA = {
  "lastUpdate": 1798881988585,
  "repoUrl": "https://github.com/BetaMasaheft/betmas-e2e",
  "entries": {
    "Staging slow pages": [
      {
        "commit": {
          "author": {
            "name": "Duncan Paterson",
            "username": "duncdrum",
            "email": "duncdrum@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "89e77d3e48237e75ac8d23b515c29c41a6ca7018",
          "message": "Merge pull request #123 from BetaMasaheft/ci-staging-benchmark\n\nci(bench): add staging as third benchmark target",
          "timestamp": "2026-10-07T10:12:23Z",
          "url": "https://github.com/BetaMasaheft/betmas-e2e/commit/89e77d3e48237e75ac8d23b515c29c41a6ca7018"
        },
        "date": 1791368467519,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "catalog-hp1-smoke",
            "value": 6567,
            "unit": "ms",
            "extra": "target=staging stat=p95 budget=30000ms samples=[6567, 436, 434]"
          },
          {
            "name": "catalog-hp2-institutions",
            "value": 617,
            "unit": "ms",
            "extra": "target=staging stat=p95 budget=10000ms samples=[575, 578, 617]"
          },
          {
            "name": "catalog-hp4-bibliography",
            "value": 5342,
            "unit": "ms",
            "extra": "target=staging stat=p95 budget=30000ms samples=[5342, 435, 439]"
          },
          {
            "name": "newsearch-mss-filter",
            "value": 146,
            "unit": "ms",
            "extra": "target=staging budget=30000ms samples=[2802, 146, 145]"
          },
          {
            "name": "manuscripts-browse",
            "value": 288,
            "unit": "ms",
            "extra": "target=staging budget=10000ms samples=[1783, 288, 286]"
          },
          {
            "name": "catalogues-list",
            "value": 146,
            "unit": "ms",
            "extra": "target=staging budget=5000ms samples=[3190, 145, 146]"
          },
          {
            "name": "decorations",
            "value": 292,
            "unit": "ms",
            "extra": "target=staging budget=60000ms samples=[12830, 292, 157]"
          },
          {
            "name": "additions",
            "value": 286,
            "unit": "ms",
            "extra": "target=staging budget=60000ms samples=[13414, 286, 161]"
          },
          {
            "name": "work-text",
            "value": 145,
            "unit": "ms",
            "extra": "target=staging budget=60000ms samples=[2610, 145, 145]"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Martin Middel",
            "username": "DrRataplan",
            "email": "martin@elliat.nl"
          },
          "committer": {
            "name": "Martin Middel",
            "username": "DrRataplan",
            "email": "martin@elliat.nl"
          },
          "id": "366a660cfdda74c65bafaa5c61a37831020d95e1",
          "message": "feat(team): add a test for the team page: it should work\n\nAnd the links should also resolve.",
          "timestamp": "2026-10-01T11:43:03Z",
          "url": "https://github.com/BetaMasaheft/betmas-e2e/commit/366a660cfdda74c65bafaa5c61a37831020d95e1"
        },
        "date": 1791450811945,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "catalog-hp1-smoke",
            "value": 8586,
            "unit": "ms",
            "extra": "target=staging stat=p95 budget=30000ms samples=[8586, 449, 449]"
          },
          {
            "name": "catalog-hp2-institutions",
            "value": 783,
            "unit": "ms",
            "extra": "target=staging stat=p95 budget=10000ms samples=[656, 781, 783]"
          },
          {
            "name": "catalog-hp4-bibliography",
            "value": 5392,
            "unit": "ms",
            "extra": "target=staging stat=p95 budget=30000ms samples=[5392, 445, 448]"
          },
          {
            "name": "newsearch-mss-filter",
            "value": 150,
            "unit": "ms",
            "extra": "target=staging budget=30000ms samples=[2813, 150, 150]"
          },
          {
            "name": "manuscripts-browse",
            "value": 298,
            "unit": "ms",
            "extra": "target=staging budget=10000ms samples=[1830, 298, 162]"
          },
          {
            "name": "catalogues-list",
            "value": 150,
            "unit": "ms",
            "extra": "target=staging budget=5000ms samples=[3270, 149, 150]"
          },
          {
            "name": "decorations",
            "value": 155,
            "unit": "ms",
            "extra": "target=staging budget=60000ms samples=[13914, 155, 155]"
          },
          {
            "name": "additions",
            "value": 308,
            "unit": "ms",
            "extra": "target=staging budget=60000ms samples=[13337, 295, 308]"
          },
          {
            "name": "work-text",
            "value": 149,
            "unit": "ms",
            "extra": "target=staging budget=60000ms samples=[2707, 149, 149]"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Martin Middel",
            "username": "DrRataplan",
            "email": "martin@elliat.nl"
          },
          "committer": {
            "name": "Martin Middel",
            "username": "DrRataplan",
            "email": "martin@elliat.nl"
          },
          "id": "366a660cfdda74c65bafaa5c61a37831020d95e1",
          "message": "feat(team): add a test for the team page: it should work\n\nAnd the links should also resolve.",
          "timestamp": "2026-10-01T11:43:03Z",
          "url": "https://github.com/BetaMasaheft/betmas-e2e/commit/366a660cfdda74c65bafaa5c61a37831020d95e1"
        },
        "date": 1791537768515,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "catalog-hp1-smoke",
            "value": 6764,
            "unit": "ms",
            "extra": "target=staging stat=p95 budget=30000ms samples=[6764, 368, 363]"
          },
          {
            "name": "catalog-hp2-institutions",
            "value": 580,
            "unit": "ms",
            "extra": "target=staging stat=p95 budget=10000ms samples=[565, 572, 580]"
          },
          {
            "name": "catalog-hp4-bibliography",
            "value": 5373,
            "unit": "ms",
            "extra": "target=staging stat=p95 budget=30000ms samples=[5373, 372, 360]"
          },
          {
            "name": "newsearch-mss-filter",
            "value": 121,
            "unit": "ms",
            "extra": "target=staging budget=30000ms samples=[2737, 121, 121]"
          },
          {
            "name": "manuscripts-browse",
            "value": 242,
            "unit": "ms",
            "extra": "target=staging budget=10000ms samples=[1704, 242, 133]"
          },
          {
            "name": "catalogues-list",
            "value": 121,
            "unit": "ms",
            "extra": "target=staging budget=5000ms samples=[3227, 121, 121]"
          },
          {
            "name": "decorations",
            "value": 241,
            "unit": "ms",
            "extra": "target=staging budget=60000ms samples=[12959, 241, 128]"
          },
          {
            "name": "additions",
            "value": 238,
            "unit": "ms",
            "extra": "target=staging budget=60000ms samples=[12769, 238, 134]"
          },
          {
            "name": "work-text",
            "value": 120,
            "unit": "ms",
            "extra": "target=staging budget=60000ms samples=[2421, 120, 120]"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Martin Middel",
            "username": "DrRataplan",
            "email": "martin@elliat.nl"
          },
          "committer": {
            "name": "Martin Middel",
            "username": "DrRataplan",
            "email": "martin@elliat.nl"
          },
          "id": "366a660cfdda74c65bafaa5c61a37831020d95e1",
          "message": "feat(team): add a test for the team page: it should work\n\nAnd the links should also resolve.",
          "timestamp": "2026-10-01T11:43:03Z",
          "url": "https://github.com/BetaMasaheft/betmas-e2e/commit/366a660cfdda74c65bafaa5c61a37831020d95e1"
        },
        "date": 1791621862271,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "catalog-hp1-smoke",
            "value": 7526,
            "unit": "ms",
            "extra": "target=staging stat=p95 budget=30000ms samples=[7526, 436, 439]"
          },
          {
            "name": "catalog-hp2-institutions",
            "value": 637,
            "unit": "ms",
            "extra": "target=staging stat=p95 budget=10000ms samples=[601, 600, 637]"
          },
          {
            "name": "catalog-hp4-bibliography",
            "value": 5630,
            "unit": "ms",
            "extra": "target=staging stat=p95 budget=30000ms samples=[5630, 439, 435]"
          },
          {
            "name": "newsearch-mss-filter",
            "value": 147,
            "unit": "ms",
            "extra": "target=staging budget=30000ms samples=[2795, 146, 147]"
          },
          {
            "name": "manuscripts-browse",
            "value": 289,
            "unit": "ms",
            "extra": "target=staging budget=10000ms samples=[1820, 289, 288]"
          },
          {
            "name": "catalogues-list",
            "value": 146,
            "unit": "ms",
            "extra": "target=staging budget=5000ms samples=[3195, 146, 146]"
          },
          {
            "name": "decorations",
            "value": 151,
            "unit": "ms",
            "extra": "target=staging budget=60000ms samples=[13080, 151, 150]"
          },
          {
            "name": "additions",
            "value": 288,
            "unit": "ms",
            "extra": "target=staging budget=60000ms samples=[12846, 288, 155]"
          },
          {
            "name": "work-text",
            "value": 145,
            "unit": "ms",
            "extra": "target=staging budget=60000ms samples=[2468, 145, 145]"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Martin Middel",
            "username": "DrRataplan",
            "email": "martin@elliat.nl"
          },
          "committer": {
            "name": "Martin Middel",
            "username": "DrRataplan",
            "email": "martin@elliat.nl"
          },
          "id": "366a660cfdda74c65bafaa5c61a37831020d95e1",
          "message": "feat(team): add a test for the team page: it should work\n\nAnd the links should also resolve.",
          "timestamp": "2026-10-01T11:43:03Z",
          "url": "https://github.com/BetaMasaheft/betmas-e2e/commit/366a660cfdda74c65bafaa5c61a37831020d95e1"
        },
        "date": 1791709647324,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "catalog-hp1-smoke",
            "value": 6456,
            "unit": "ms",
            "extra": "target=staging stat=p95 budget=30000ms samples=[6456, 333, 334]"
          },
          {
            "name": "catalog-hp2-institutions",
            "value": 550,
            "unit": "ms",
            "extra": "target=staging stat=p95 budget=10000ms samples=[550, 512, 532]"
          },
          {
            "name": "catalog-hp4-bibliography",
            "value": 6020,
            "unit": "ms",
            "extra": "target=staging stat=p95 budget=30000ms samples=[6020, 331, 337]"
          },
          {
            "name": "newsearch-mss-filter",
            "value": 112,
            "unit": "ms",
            "extra": "target=staging budget=30000ms samples=[2918, 112, 111]"
          },
          {
            "name": "manuscripts-browse",
            "value": 226,
            "unit": "ms",
            "extra": "target=staging budget=10000ms samples=[1763, 226, 125]"
          },
          {
            "name": "catalogues-list",
            "value": 112,
            "unit": "ms",
            "extra": "target=staging budget=5000ms samples=[3172, 112, 111]"
          },
          {
            "name": "decorations",
            "value": 224,
            "unit": "ms",
            "extra": "target=staging budget=60000ms samples=[13615, 224, 120]"
          },
          {
            "name": "additions",
            "value": 224,
            "unit": "ms",
            "extra": "target=staging budget=60000ms samples=[13078, 224, 125]"
          },
          {
            "name": "work-text",
            "value": 111,
            "unit": "ms",
            "extra": "target=staging budget=60000ms samples=[2282, 111, 111]"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Martin Middel",
            "username": "DrRataplan",
            "email": "martin@elliat.nl"
          },
          "committer": {
            "name": "Martin Middel",
            "username": "DrRataplan",
            "email": "martin@elliat.nl"
          },
          "id": "366a660cfdda74c65bafaa5c61a37831020d95e1",
          "message": "feat(team): add a test for the team page: it should work\n\nAnd the links should also resolve.",
          "timestamp": "2026-10-01T11:43:03Z",
          "url": "https://github.com/BetaMasaheft/betmas-e2e/commit/366a660cfdda74c65bafaa5c61a37831020d95e1"
        },
        "date": 1791797458016,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "catalog-hp1-smoke",
            "value": 6936,
            "unit": "ms",
            "extra": "target=staging stat=p95 budget=30000ms samples=[6936, 510, 509]"
          },
          {
            "name": "catalog-hp2-institutions",
            "value": 701,
            "unit": "ms",
            "extra": "target=staging stat=p95 budget=10000ms samples=[691, 701, 674]"
          },
          {
            "name": "catalog-hp4-bibliography",
            "value": 5610,
            "unit": "ms",
            "extra": "target=staging stat=p95 budget=30000ms samples=[5610, 507, 507]"
          },
          {
            "name": "newsearch-mss-filter",
            "value": 171,
            "unit": "ms",
            "extra": "target=staging budget=30000ms samples=[2783, 171, 171]"
          },
          {
            "name": "manuscripts-browse",
            "value": 341,
            "unit": "ms",
            "extra": "target=staging budget=10000ms samples=[2074, 341, 184]"
          },
          {
            "name": "catalogues-list",
            "value": 170,
            "unit": "ms",
            "extra": "target=staging budget=5000ms samples=[3358, 170, 170]"
          },
          {
            "name": "decorations",
            "value": 340,
            "unit": "ms",
            "extra": "target=staging budget=60000ms samples=[13003, 340, 179]"
          },
          {
            "name": "additions",
            "value": 335,
            "unit": "ms",
            "extra": "target=staging budget=60000ms samples=[13143, 335, 182]"
          },
          {
            "name": "work-text",
            "value": 171,
            "unit": "ms",
            "extra": "target=staging budget=60000ms samples=[2422, 171, 169]"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Duncan Paterson",
            "username": "duncdrum",
            "email": "duncdrum@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "f014b438cceb137383125f40d2cea83cd1b42879",
          "message": "Merge pull request #125 from BetaMasaheft/dependabot/npm_and_yarn/axe-core-4.14.0\n\nchore(deps-dev): bump axe-core from 4.13.0 to 4.14.0",
          "timestamp": "2026-10-12T10:16:31Z",
          "url": "https://github.com/BetaMasaheft/betmas-e2e/commit/f014b438cceb137383125f40d2cea83cd1b42879"
        },
        "date": 1791884249104,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "catalog-hp1-smoke",
            "value": 7124,
            "unit": "ms",
            "extra": "target=staging stat=p95 budget=30000ms samples=[7124, 442, 444]"
          },
          {
            "name": "catalog-hp2-institutions",
            "value": 904,
            "unit": "ms",
            "extra": "target=staging stat=p95 budget=10000ms samples=[621, 596, 904]"
          },
          {
            "name": "catalog-hp4-bibliography",
            "value": 5208,
            "unit": "ms",
            "extra": "target=staging stat=p95 budget=30000ms samples=[5208, 441, 438]"
          },
          {
            "name": "newsearch-mss-filter",
            "value": 148,
            "unit": "ms",
            "extra": "target=staging budget=30000ms samples=[2857, 148, 147]"
          },
          {
            "name": "manuscripts-browse",
            "value": 291,
            "unit": "ms",
            "extra": "target=staging budget=10000ms samples=[1798, 291, 157]"
          },
          {
            "name": "catalogues-list",
            "value": 147,
            "unit": "ms",
            "extra": "target=staging budget=5000ms samples=[3528, 147, 146]"
          },
          {
            "name": "decorations",
            "value": 152,
            "unit": "ms",
            "extra": "target=staging budget=60000ms samples=[13006, 152, 151]"
          },
          {
            "name": "additions",
            "value": 291,
            "unit": "ms",
            "extra": "target=staging budget=60000ms samples=[13016, 291, 157]"
          },
          {
            "name": "work-text",
            "value": 147,
            "unit": "ms",
            "extra": "target=staging budget=60000ms samples=[2408, 147, 146]"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Duncan Paterson",
            "username": "duncdrum",
            "email": "duncdrum@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "f014b438cceb137383125f40d2cea83cd1b42879",
          "message": "Merge pull request #125 from BetaMasaheft/dependabot/npm_and_yarn/axe-core-4.14.0\n\nchore(deps-dev): bump axe-core from 4.13.0 to 4.14.0",
          "timestamp": "2026-10-12T10:16:31Z",
          "url": "https://github.com/BetaMasaheft/betmas-e2e/commit/f014b438cceb137383125f40d2cea83cd1b42879"
        },
        "date": 1791964308105,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "catalog-hp1-smoke",
            "value": 7439,
            "unit": "ms",
            "extra": "target=staging stat=p95 budget=30000ms samples=[7439, 387, 390]"
          },
          {
            "name": "catalog-hp2-institutions",
            "value": 673,
            "unit": "ms",
            "extra": "target=staging stat=p95 budget=10000ms samples=[576, 673, 574]"
          },
          {
            "name": "catalog-hp4-bibliography",
            "value": 5550,
            "unit": "ms",
            "extra": "target=staging stat=p95 budget=30000ms samples=[5550, 384, 384]"
          },
          {
            "name": "newsearch-mss-filter",
            "value": 129,
            "unit": "ms",
            "extra": "target=staging budget=30000ms samples=[2807, 129, 129]"
          },
          {
            "name": "manuscripts-browse",
            "value": 261,
            "unit": "ms",
            "extra": "target=staging budget=10000ms samples=[1728, 261, 141]"
          },
          {
            "name": "catalogues-list",
            "value": 129,
            "unit": "ms",
            "extra": "target=staging budget=5000ms samples=[9796, 129, 129]"
          },
          {
            "name": "decorations",
            "value": 138,
            "unit": "ms",
            "extra": "target=staging budget=60000ms samples=[13081, 137, 138]"
          },
          {
            "name": "additions",
            "value": 255,
            "unit": "ms",
            "extra": "target=staging budget=60000ms samples=[12997, 255, 144]"
          },
          {
            "name": "work-text",
            "value": 129,
            "unit": "ms",
            "extra": "target=staging budget=60000ms samples=[3221, 129, 129]"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Duncan Paterson",
            "username": "duncdrum",
            "email": "duncdrum@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "adb8a78fa1f25c21d9eb0efbbc6b602fdc05489f",
          "message": "Merge pull request #126 from BetaMasaheft/dependabot/npm_and_yarn/cypress-16.2.0",
          "timestamp": "2026-10-19T07:40:25Z",
          "url": "https://github.com/BetaMasaheft/betmas-e2e/commit/adb8a78fa1f25c21d9eb0efbbc6b602fdc05489f"
        },
        "date": 1792482476903,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "catalog-hp1-smoke",
            "value": 1180,
            "unit": "ms",
            "extra": "target=staging stat=p95 budget=30000ms samples=[1180, 410, 411]"
          },
          {
            "name": "catalog-hp2-institutions",
            "value": 705,
            "unit": "ms",
            "extra": "target=staging stat=p95 budget=10000ms samples=[705, 610, 578]"
          },
          {
            "name": "catalog-hp4-bibliography",
            "value": 411,
            "unit": "ms",
            "extra": "target=staging stat=p95 budget=30000ms samples=[410, 410, 411]"
          },
          {
            "name": "newsearch-mss-filter",
            "value": 136,
            "unit": "ms",
            "extra": "target=staging budget=30000ms samples=[137, 135, 136]"
          },
          {
            "name": "manuscripts-browse",
            "value": 136,
            "unit": "ms",
            "extra": "target=staging budget=10000ms samples=[136, 136, 136]"
          },
          {
            "name": "catalogues-list",
            "value": 137,
            "unit": "ms",
            "extra": "target=staging budget=5000ms samples=[137, 137, 137]"
          },
          {
            "name": "decorations",
            "value": 136,
            "unit": "ms",
            "extra": "target=staging budget=60000ms samples=[136, 136, 137]"
          },
          {
            "name": "additions",
            "value": 137,
            "unit": "ms",
            "extra": "target=staging budget=60000ms samples=[137, 135, 137]"
          },
          {
            "name": "work-text",
            "value": 136,
            "unit": "ms",
            "extra": "target=staging budget=60000ms samples=[136, 137, 136]"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Duncan Paterson",
            "username": "duncdrum",
            "email": "duncdrum@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "adb8a78fa1f25c21d9eb0efbbc6b602fdc05489f",
          "message": "Merge pull request #126 from BetaMasaheft/dependabot/npm_and_yarn/cypress-16.2.0",
          "timestamp": "2026-10-19T07:40:25Z",
          "url": "https://github.com/BetaMasaheft/betmas-e2e/commit/adb8a78fa1f25c21d9eb0efbbc6b602fdc05489f"
        },
        "date": 1792569125286,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "catalog-hp1-smoke",
            "value": 950,
            "unit": "ms",
            "extra": "target=staging stat=p95 budget=30000ms samples=[950, 322, 324]"
          },
          {
            "name": "catalog-hp2-institutions",
            "value": 756,
            "unit": "ms",
            "extra": "target=staging stat=p95 budget=10000ms samples=[671, 639, 756]"
          },
          {
            "name": "catalog-hp4-bibliography",
            "value": 324,
            "unit": "ms",
            "extra": "target=staging stat=p95 budget=30000ms samples=[322, 324, 321]"
          },
          {
            "name": "newsearch-mss-filter",
            "value": 107,
            "unit": "ms",
            "extra": "target=staging budget=30000ms samples=[108, 107, 107]"
          },
          {
            "name": "manuscripts-browse",
            "value": 107,
            "unit": "ms",
            "extra": "target=staging budget=10000ms samples=[107, 107, 107]"
          },
          {
            "name": "catalogues-list",
            "value": 107,
            "unit": "ms",
            "extra": "target=staging budget=5000ms samples=[107, 107, 107]"
          },
          {
            "name": "decorations",
            "value": 107,
            "unit": "ms",
            "extra": "target=staging budget=60000ms samples=[107, 107, 107]"
          },
          {
            "name": "additions",
            "value": 107,
            "unit": "ms",
            "extra": "target=staging budget=60000ms samples=[108, 107, 106]"
          },
          {
            "name": "work-text",
            "value": 107,
            "unit": "ms",
            "extra": "target=staging budget=60000ms samples=[108, 107, 107]"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Duncan Paterson",
            "username": "duncdrum",
            "email": "duncdrum@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "adb8a78fa1f25c21d9eb0efbbc6b602fdc05489f",
          "message": "Merge pull request #126 from BetaMasaheft/dependabot/npm_and_yarn/cypress-16.2.0",
          "timestamp": "2026-10-19T07:40:25Z",
          "url": "https://github.com/BetaMasaheft/betmas-e2e/commit/adb8a78fa1f25c21d9eb0efbbc6b602fdc05489f"
        },
        "date": 1792655254044,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "catalog-hp1-smoke",
            "value": 1025,
            "unit": "ms",
            "extra": "target=staging stat=p95 budget=30000ms samples=[1025, 402, 405]"
          },
          {
            "name": "catalog-hp2-institutions",
            "value": 725,
            "unit": "ms",
            "extra": "target=staging stat=p95 budget=10000ms samples=[725, 690, 556]"
          },
          {
            "name": "catalog-hp4-bibliography",
            "value": 402,
            "unit": "ms",
            "extra": "target=staging stat=p95 budget=30000ms samples=[401, 402, 402]"
          },
          {
            "name": "newsearch-mss-filter",
            "value": 133,
            "unit": "ms",
            "extra": "target=staging budget=30000ms samples=[134, 133, 133]"
          },
          {
            "name": "manuscripts-browse",
            "value": 134,
            "unit": "ms",
            "extra": "target=staging budget=10000ms samples=[133, 134, 134]"
          },
          {
            "name": "catalogues-list",
            "value": 134,
            "unit": "ms",
            "extra": "target=staging budget=5000ms samples=[134, 134, 134]"
          },
          {
            "name": "decorations",
            "value": 134,
            "unit": "ms",
            "extra": "target=staging budget=60000ms samples=[134, 134, 134]"
          },
          {
            "name": "additions",
            "value": 134,
            "unit": "ms",
            "extra": "target=staging budget=60000ms samples=[134, 133, 134]"
          },
          {
            "name": "work-text",
            "value": 133,
            "unit": "ms",
            "extra": "target=staging budget=60000ms samples=[133, 134, 133]"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Duncan Paterson",
            "username": "duncdrum",
            "email": "duncdrum@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "adb8a78fa1f25c21d9eb0efbbc6b602fdc05489f",
          "message": "Merge pull request #126 from BetaMasaheft/dependabot/npm_and_yarn/cypress-16.2.0",
          "timestamp": "2026-10-19T07:40:25Z",
          "url": "https://github.com/BetaMasaheft/betmas-e2e/commit/adb8a78fa1f25c21d9eb0efbbc6b602fdc05489f"
        },
        "date": 1792741598335,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "catalog-hp1-smoke",
            "value": 859,
            "unit": "ms",
            "extra": "target=staging stat=p95 budget=30000ms samples=[859, 297, 296]"
          },
          {
            "name": "catalog-hp2-institutions",
            "value": 583,
            "unit": "ms",
            "extra": "target=staging stat=p95 budget=10000ms samples=[583, 501, 479]"
          },
          {
            "name": "catalog-hp4-bibliography",
            "value": 297,
            "unit": "ms",
            "extra": "target=staging stat=p95 budget=30000ms samples=[297, 295, 295]"
          },
          {
            "name": "newsearch-mss-filter",
            "value": 98,
            "unit": "ms",
            "extra": "target=staging budget=30000ms samples=[98, 99, 98]"
          },
          {
            "name": "manuscripts-browse",
            "value": 99,
            "unit": "ms",
            "extra": "target=staging budget=10000ms samples=[99, 99, 98]"
          },
          {
            "name": "catalogues-list",
            "value": 99,
            "unit": "ms",
            "extra": "target=staging budget=5000ms samples=[98, 99, 99]"
          },
          {
            "name": "decorations",
            "value": 98,
            "unit": "ms",
            "extra": "target=staging budget=60000ms samples=[98, 98, 99]"
          },
          {
            "name": "additions",
            "value": 98,
            "unit": "ms",
            "extra": "target=staging budget=60000ms samples=[98, 99, 98]"
          },
          {
            "name": "work-text",
            "value": 98,
            "unit": "ms",
            "extra": "target=staging budget=60000ms samples=[98, 98, 99]"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Duncan Paterson",
            "username": "duncdrum",
            "email": "duncdrum@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "adb8a78fa1f25c21d9eb0efbbc6b602fdc05489f",
          "message": "Merge pull request #126 from BetaMasaheft/dependabot/npm_and_yarn/cypress-16.2.0",
          "timestamp": "2026-10-19T07:40:25Z",
          "url": "https://github.com/BetaMasaheft/betmas-e2e/commit/adb8a78fa1f25c21d9eb0efbbc6b602fdc05489f"
        },
        "date": 1792826939941,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "catalog-hp1-smoke",
            "value": 940,
            "unit": "ms",
            "extra": "target=staging stat=p95 budget=30000ms samples=[940, 311, 313]"
          },
          {
            "name": "catalog-hp2-institutions",
            "value": 636,
            "unit": "ms",
            "extra": "target=staging stat=p95 budget=10000ms samples=[636, 611, 530]"
          },
          {
            "name": "catalog-hp4-bibliography",
            "value": 311,
            "unit": "ms",
            "extra": "target=staging stat=p95 budget=30000ms samples=[311, 311, 310]"
          },
          {
            "name": "newsearch-mss-filter",
            "value": 104,
            "unit": "ms",
            "extra": "target=staging budget=30000ms samples=[104, 104, 103]"
          },
          {
            "name": "manuscripts-browse",
            "value": 104,
            "unit": "ms",
            "extra": "target=staging budget=10000ms samples=[104, 103, 107]"
          },
          {
            "name": "catalogues-list",
            "value": 104,
            "unit": "ms",
            "extra": "target=staging budget=5000ms samples=[104, 103, 104]"
          },
          {
            "name": "decorations",
            "value": 104,
            "unit": "ms",
            "extra": "target=staging budget=60000ms samples=[104, 104, 104]"
          },
          {
            "name": "additions",
            "value": 104,
            "unit": "ms",
            "extra": "target=staging budget=60000ms samples=[103, 104, 104]"
          },
          {
            "name": "work-text",
            "value": 103,
            "unit": "ms",
            "extra": "target=staging budget=60000ms samples=[104, 103, 103]"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Duncan Paterson",
            "username": "duncdrum",
            "email": "duncdrum@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "adb8a78fa1f25c21d9eb0efbbc6b602fdc05489f",
          "message": "Merge pull request #126 from BetaMasaheft/dependabot/npm_and_yarn/cypress-16.2.0",
          "timestamp": "2026-10-19T07:40:25Z",
          "url": "https://github.com/BetaMasaheft/betmas-e2e/commit/adb8a78fa1f25c21d9eb0efbbc6b602fdc05489f"
        },
        "date": 1792914143894,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "catalog-hp1-smoke",
            "value": 926,
            "unit": "ms",
            "extra": "target=staging stat=p95 budget=30000ms samples=[926, 318, 319]"
          },
          {
            "name": "catalog-hp2-institutions",
            "value": 750,
            "unit": "ms",
            "extra": "target=staging stat=p95 budget=10000ms samples=[720, 648, 750]"
          },
          {
            "name": "catalog-hp4-bibliography",
            "value": 319,
            "unit": "ms",
            "extra": "target=staging stat=p95 budget=30000ms samples=[319, 318, 318]"
          },
          {
            "name": "newsearch-mss-filter",
            "value": 106,
            "unit": "ms",
            "extra": "target=staging budget=30000ms samples=[105, 106, 106]"
          },
          {
            "name": "manuscripts-browse",
            "value": 106,
            "unit": "ms",
            "extra": "target=staging budget=10000ms samples=[106, 106, 106]"
          },
          {
            "name": "catalogues-list",
            "value": 106,
            "unit": "ms",
            "extra": "target=staging budget=5000ms samples=[106, 106, 106]"
          },
          {
            "name": "decorations",
            "value": 106,
            "unit": "ms",
            "extra": "target=staging budget=60000ms samples=[106, 105, 106]"
          },
          {
            "name": "additions",
            "value": 105,
            "unit": "ms",
            "extra": "target=staging budget=60000ms samples=[106, 105, 105]"
          },
          {
            "name": "work-text",
            "value": 106,
            "unit": "ms",
            "extra": "target=staging budget=60000ms samples=[105, 106, 106]"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Duncan Paterson",
            "username": "duncdrum",
            "email": "duncdrum@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "adb8a78fa1f25c21d9eb0efbbc6b602fdc05489f",
          "message": "Merge pull request #126 from BetaMasaheft/dependabot/npm_and_yarn/cypress-16.2.0",
          "timestamp": "2026-10-19T07:40:25Z",
          "url": "https://github.com/BetaMasaheft/betmas-e2e/commit/adb8a78fa1f25c21d9eb0efbbc6b602fdc05489f"
        },
        "date": 1793001474535,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "catalog-hp1-smoke",
            "value": 1105,
            "unit": "ms",
            "extra": "target=staging stat=p95 budget=30000ms samples=[1105, 413, 413]"
          },
          {
            "name": "catalog-hp2-institutions",
            "value": 858,
            "unit": "ms",
            "extra": "target=staging stat=p95 budget=10000ms samples=[759, 623, 858]"
          },
          {
            "name": "catalog-hp4-bibliography",
            "value": 414,
            "unit": "ms",
            "extra": "target=staging stat=p95 budget=30000ms samples=[412, 412, 414]"
          },
          {
            "name": "newsearch-mss-filter",
            "value": 138,
            "unit": "ms",
            "extra": "target=staging budget=30000ms samples=[138, 138, 138]"
          },
          {
            "name": "manuscripts-browse",
            "value": 137,
            "unit": "ms",
            "extra": "target=staging budget=10000ms samples=[138, 137, 137]"
          },
          {
            "name": "catalogues-list",
            "value": 137,
            "unit": "ms",
            "extra": "target=staging budget=5000ms samples=[138, 137, 137]"
          },
          {
            "name": "decorations",
            "value": 137,
            "unit": "ms",
            "extra": "target=staging budget=60000ms samples=[137, 137, 138]"
          },
          {
            "name": "additions",
            "value": 137,
            "unit": "ms",
            "extra": "target=staging budget=60000ms samples=[137, 137, 138]"
          },
          {
            "name": "work-text",
            "value": 137,
            "unit": "ms",
            "extra": "target=staging budget=60000ms samples=[137, 137, 138]"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Duncan Paterson",
            "username": "duncdrum",
            "email": "duncdrum@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "adb8a78fa1f25c21d9eb0efbbc6b602fdc05489f",
          "message": "Merge pull request #126 from BetaMasaheft/dependabot/npm_and_yarn/cypress-16.2.0",
          "timestamp": "2026-10-19T07:40:25Z",
          "url": "https://github.com/BetaMasaheft/betmas-e2e/commit/adb8a78fa1f25c21d9eb0efbbc6b602fdc05489f"
        },
        "date": 1793177190360,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "catalog-hp1-smoke",
            "value": 829,
            "unit": "ms",
            "extra": "target=staging stat=p95 budget=30000ms samples=[829, 304, 306]"
          },
          {
            "name": "catalog-hp2-institutions",
            "value": 644,
            "unit": "ms",
            "extra": "target=staging stat=p95 budget=10000ms samples=[644, 589, 518]"
          },
          {
            "name": "catalog-hp4-bibliography",
            "value": 303,
            "unit": "ms",
            "extra": "target=staging stat=p95 budget=30000ms samples=[303, 302, 303]"
          },
          {
            "name": "newsearch-mss-filter",
            "value": 101,
            "unit": "ms",
            "extra": "target=staging budget=30000ms samples=[101, 101, 101]"
          },
          {
            "name": "manuscripts-browse",
            "value": 101,
            "unit": "ms",
            "extra": "target=staging budget=10000ms samples=[102, 101, 100]"
          },
          {
            "name": "catalogues-list",
            "value": 101,
            "unit": "ms",
            "extra": "target=staging budget=5000ms samples=[101, 101, 101]"
          },
          {
            "name": "decorations",
            "value": 101,
            "unit": "ms",
            "extra": "target=staging budget=60000ms samples=[101, 101, 102]"
          },
          {
            "name": "additions",
            "value": 101,
            "unit": "ms",
            "extra": "target=staging budget=60000ms samples=[101, 101, 101]"
          },
          {
            "name": "work-text",
            "value": 101,
            "unit": "ms",
            "extra": "target=staging budget=60000ms samples=[101, 101, 101]"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Duncan Paterson",
            "username": "duncdrum",
            "email": "duncdrum@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "adb8a78fa1f25c21d9eb0efbbc6b602fdc05489f",
          "message": "Merge pull request #126 from BetaMasaheft/dependabot/npm_and_yarn/cypress-16.2.0",
          "timestamp": "2026-10-19T07:40:25Z",
          "url": "https://github.com/BetaMasaheft/betmas-e2e/commit/adb8a78fa1f25c21d9eb0efbbc6b602fdc05489f"
        },
        "date": 1793263374392,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "catalog-hp1-smoke",
            "value": 1098,
            "unit": "ms",
            "extra": "target=staging stat=p95 budget=30000ms samples=[1098, 345, 346]"
          },
          {
            "name": "catalog-hp2-institutions",
            "value": 684,
            "unit": "ms",
            "extra": "target=staging stat=p95 budget=10000ms samples=[665, 684, 648]"
          },
          {
            "name": "catalog-hp4-bibliography",
            "value": 345,
            "unit": "ms",
            "extra": "target=staging stat=p95 budget=30000ms samples=[345, 344, 345]"
          },
          {
            "name": "newsearch-mss-filter",
            "value": 115,
            "unit": "ms",
            "extra": "target=staging budget=30000ms samples=[115, 115, 115]"
          },
          {
            "name": "manuscripts-browse",
            "value": 114,
            "unit": "ms",
            "extra": "target=staging budget=10000ms samples=[115, 114, 114]"
          },
          {
            "name": "catalogues-list",
            "value": 114,
            "unit": "ms",
            "extra": "target=staging budget=5000ms samples=[114, 114, 115]"
          },
          {
            "name": "decorations",
            "value": 115,
            "unit": "ms",
            "extra": "target=staging budget=60000ms samples=[115, 115, 114]"
          },
          {
            "name": "additions",
            "value": 114,
            "unit": "ms",
            "extra": "target=staging budget=60000ms samples=[114, 114, 115]"
          },
          {
            "name": "work-text",
            "value": 114,
            "unit": "ms",
            "extra": "target=staging budget=60000ms samples=[114, 114, 114]"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Duncan Paterson",
            "username": "duncdrum",
            "email": "duncdrum@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "adb8a78fa1f25c21d9eb0efbbc6b602fdc05489f",
          "message": "Merge pull request #126 from BetaMasaheft/dependabot/npm_and_yarn/cypress-16.2.0",
          "timestamp": "2026-10-19T07:40:25Z",
          "url": "https://github.com/BetaMasaheft/betmas-e2e/commit/adb8a78fa1f25c21d9eb0efbbc6b602fdc05489f"
        },
        "date": 1793350140356,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "catalog-hp1-smoke",
            "value": 1063,
            "unit": "ms",
            "extra": "target=staging stat=p95 budget=30000ms samples=[1063, 390, 392]"
          },
          {
            "name": "catalog-hp2-institutions",
            "value": 734,
            "unit": "ms",
            "extra": "target=staging stat=p95 budget=10000ms samples=[733, 734, 720]"
          },
          {
            "name": "catalog-hp4-bibliography",
            "value": 391,
            "unit": "ms",
            "extra": "target=staging stat=p95 budget=30000ms samples=[390, 391, 389]"
          },
          {
            "name": "newsearch-mss-filter",
            "value": 129,
            "unit": "ms",
            "extra": "target=staging budget=30000ms samples=[129, 131, 129]"
          },
          {
            "name": "manuscripts-browse",
            "value": 130,
            "unit": "ms",
            "extra": "target=staging budget=10000ms samples=[130, 130, 129]"
          },
          {
            "name": "catalogues-list",
            "value": 130,
            "unit": "ms",
            "extra": "target=staging budget=5000ms samples=[130, 129, 130]"
          },
          {
            "name": "decorations",
            "value": 129,
            "unit": "ms",
            "extra": "target=staging budget=60000ms samples=[130, 129, 129]"
          },
          {
            "name": "additions",
            "value": 130,
            "unit": "ms",
            "extra": "target=staging budget=60000ms samples=[130, 130, 130]"
          },
          {
            "name": "work-text",
            "value": 130,
            "unit": "ms",
            "extra": "target=staging budget=60000ms samples=[130, 130, 129]"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Duncan Paterson",
            "username": "duncdrum",
            "email": "duncdrum@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "adb8a78fa1f25c21d9eb0efbbc6b602fdc05489f",
          "message": "Merge pull request #126 from BetaMasaheft/dependabot/npm_and_yarn/cypress-16.2.0",
          "timestamp": "2026-10-19T07:40:25Z",
          "url": "https://github.com/BetaMasaheft/betmas-e2e/commit/adb8a78fa1f25c21d9eb0efbbc6b602fdc05489f"
        },
        "date": 1793435784251,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "catalog-hp1-smoke",
            "value": 981,
            "unit": "ms",
            "extra": "target=staging stat=p95 budget=30000ms samples=[981, 340, 341]"
          },
          {
            "name": "catalog-hp2-institutions",
            "value": 653,
            "unit": "ms",
            "extra": "target=staging stat=p95 budget=10000ms samples=[653, 514, 561]"
          },
          {
            "name": "catalog-hp4-bibliography",
            "value": 339,
            "unit": "ms",
            "extra": "target=staging stat=p95 budget=30000ms samples=[338, 339, 338]"
          },
          {
            "name": "newsearch-mss-filter",
            "value": 113,
            "unit": "ms",
            "extra": "target=staging budget=30000ms samples=[113, 113, 113]"
          },
          {
            "name": "manuscripts-browse",
            "value": 113,
            "unit": "ms",
            "extra": "target=staging budget=10000ms samples=[112, 113, 113]"
          },
          {
            "name": "catalogues-list",
            "value": 113,
            "unit": "ms",
            "extra": "target=staging budget=5000ms samples=[112, 113, 113]"
          },
          {
            "name": "decorations",
            "value": 112,
            "unit": "ms",
            "extra": "target=staging budget=60000ms samples=[113, 112, 112]"
          },
          {
            "name": "additions",
            "value": 113,
            "unit": "ms",
            "extra": "target=staging budget=60000ms samples=[113, 113, 113]"
          },
          {
            "name": "work-text",
            "value": 113,
            "unit": "ms",
            "extra": "target=staging budget=60000ms samples=[113, 113, 113]"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Duncan Paterson",
            "username": "duncdrum",
            "email": "duncdrum@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "adb8a78fa1f25c21d9eb0efbbc6b602fdc05489f",
          "message": "Merge pull request #126 from BetaMasaheft/dependabot/npm_and_yarn/cypress-16.2.0",
          "timestamp": "2026-10-19T07:40:25Z",
          "url": "https://github.com/BetaMasaheft/betmas-e2e/commit/adb8a78fa1f25c21d9eb0efbbc6b602fdc05489f"
        },
        "date": 1793525226881,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "catalog-hp1-smoke",
            "value": 1059,
            "unit": "ms",
            "extra": "target=staging stat=p95 budget=30000ms samples=[1059, 435, 434]"
          },
          {
            "name": "catalog-hp2-institutions",
            "value": 771,
            "unit": "ms",
            "extra": "target=staging stat=p95 budget=10000ms samples=[771, 766, 747]"
          },
          {
            "name": "catalog-hp4-bibliography",
            "value": 434,
            "unit": "ms",
            "extra": "target=staging stat=p95 budget=30000ms samples=[433, 432, 434]"
          },
          {
            "name": "newsearch-mss-filter",
            "value": 144,
            "unit": "ms",
            "extra": "target=staging budget=30000ms samples=[144, 146, 144]"
          },
          {
            "name": "manuscripts-browse",
            "value": 145,
            "unit": "ms",
            "extra": "target=staging budget=10000ms samples=[145, 145, 145]"
          },
          {
            "name": "catalogues-list",
            "value": 144,
            "unit": "ms",
            "extra": "target=staging budget=5000ms samples=[144, 144, 143]"
          },
          {
            "name": "decorations",
            "value": 144,
            "unit": "ms",
            "extra": "target=staging budget=60000ms samples=[144, 144, 144]"
          },
          {
            "name": "additions",
            "value": 145,
            "unit": "ms",
            "extra": "target=staging budget=60000ms samples=[145, 145, 145]"
          },
          {
            "name": "work-text",
            "value": 144,
            "unit": "ms",
            "extra": "target=staging budget=60000ms samples=[144, 144, 144]"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Duncan Paterson",
            "username": "duncdrum",
            "email": "duncdrum@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "534092b77babac296d7dcfd9a81d9f6061905a93",
          "message": "Merge pull request #127 from BetaMasaheft/dependabot/npm_and_yarn/cypress-16.2.1",
          "timestamp": "2026-11-02T08:17:30Z",
          "url": "https://github.com/BetaMasaheft/betmas-e2e/commit/534092b77babac296d7dcfd9a81d9f6061905a93"
        },
        "date": 1793612627069,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "catalog-hp1-smoke",
            "value": 1395,
            "unit": "ms",
            "extra": "target=staging stat=p95 budget=30000ms samples=[1395, 477, 478]"
          },
          {
            "name": "catalog-hp2-institutions",
            "value": 910,
            "unit": "ms",
            "extra": "target=staging stat=p95 budget=10000ms samples=[910, 846, 826]"
          },
          {
            "name": "catalog-hp4-bibliography",
            "value": 477,
            "unit": "ms",
            "extra": "target=staging stat=p95 budget=30000ms samples=[475, 477, 476]"
          },
          {
            "name": "newsearch-mss-filter",
            "value": 159,
            "unit": "ms",
            "extra": "target=staging budget=30000ms samples=[159, 159, 159]"
          },
          {
            "name": "manuscripts-browse",
            "value": 159,
            "unit": "ms",
            "extra": "target=staging budget=10000ms samples=[159, 158, 159]"
          },
          {
            "name": "catalogues-list",
            "value": 159,
            "unit": "ms",
            "extra": "target=staging budget=5000ms samples=[158, 159, 159]"
          },
          {
            "name": "decorations",
            "value": 159,
            "unit": "ms",
            "extra": "target=staging budget=60000ms samples=[158, 159, 160]"
          },
          {
            "name": "additions",
            "value": 159,
            "unit": "ms",
            "extra": "target=staging budget=60000ms samples=[159, 159, 158]"
          },
          {
            "name": "work-text",
            "value": 158,
            "unit": "ms",
            "extra": "target=staging budget=60000ms samples=[158, 158, 159]"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Duncan Paterson",
            "username": "duncdrum",
            "email": "duncdrum@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "534092b77babac296d7dcfd9a81d9f6061905a93",
          "message": "Merge pull request #127 from BetaMasaheft/dependabot/npm_and_yarn/cypress-16.2.1",
          "timestamp": "2026-11-02T08:17:30Z",
          "url": "https://github.com/BetaMasaheft/betmas-e2e/commit/534092b77babac296d7dcfd9a81d9f6061905a93"
        },
        "date": 1793699224196,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "catalog-hp1-smoke",
            "value": 861,
            "unit": "ms",
            "extra": "target=staging stat=p95 budget=30000ms samples=[861, 331, 332]"
          },
          {
            "name": "catalog-hp2-institutions",
            "value": 629,
            "unit": "ms",
            "extra": "target=staging stat=p95 budget=10000ms samples=[629, 535, 550]"
          },
          {
            "name": "catalog-hp4-bibliography",
            "value": 330,
            "unit": "ms",
            "extra": "target=staging stat=p95 budget=30000ms samples=[329, 329, 330]"
          },
          {
            "name": "newsearch-mss-filter",
            "value": 110,
            "unit": "ms",
            "extra": "target=staging budget=30000ms samples=[110, 110, 110]"
          },
          {
            "name": "manuscripts-browse",
            "value": 110,
            "unit": "ms",
            "extra": "target=staging budget=10000ms samples=[110, 110, 110]"
          },
          {
            "name": "catalogues-list",
            "value": 110,
            "unit": "ms",
            "extra": "target=staging budget=5000ms samples=[110, 110, 110]"
          },
          {
            "name": "decorations",
            "value": 110,
            "unit": "ms",
            "extra": "target=staging budget=60000ms samples=[111, 110, 110]"
          },
          {
            "name": "additions",
            "value": 110,
            "unit": "ms",
            "extra": "target=staging budget=60000ms samples=[110, 110, 110]"
          },
          {
            "name": "work-text",
            "value": 110,
            "unit": "ms",
            "extra": "target=staging budget=60000ms samples=[110, 110, 110]"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Duncan Paterson",
            "username": "duncdrum",
            "email": "duncdrum@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "534092b77babac296d7dcfd9a81d9f6061905a93",
          "message": "Merge pull request #127 from BetaMasaheft/dependabot/npm_and_yarn/cypress-16.2.1",
          "timestamp": "2026-11-02T08:17:30Z",
          "url": "https://github.com/BetaMasaheft/betmas-e2e/commit/534092b77babac296d7dcfd9a81d9f6061905a93"
        },
        "date": 1793784785630,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "catalog-hp1-smoke",
            "value": 1071,
            "unit": "ms",
            "extra": "target=staging stat=p95 budget=30000ms samples=[1071, 354, 353]"
          },
          {
            "name": "catalog-hp2-institutions",
            "value": 767,
            "unit": "ms",
            "extra": "target=staging stat=p95 budget=10000ms samples=[767, 661, 526]"
          },
          {
            "name": "catalog-hp4-bibliography",
            "value": 351,
            "unit": "ms",
            "extra": "target=staging stat=p95 budget=30000ms samples=[351, 350, 351]"
          },
          {
            "name": "newsearch-mss-filter",
            "value": 117,
            "unit": "ms",
            "extra": "target=staging budget=30000ms samples=[117, 117, 117]"
          },
          {
            "name": "manuscripts-browse",
            "value": 116,
            "unit": "ms",
            "extra": "target=staging budget=10000ms samples=[117, 116, 116]"
          },
          {
            "name": "catalogues-list",
            "value": 117,
            "unit": "ms",
            "extra": "target=staging budget=5000ms samples=[117, 117, 117]"
          },
          {
            "name": "decorations",
            "value": 117,
            "unit": "ms",
            "extra": "target=staging budget=60000ms samples=[117, 117, 116]"
          },
          {
            "name": "additions",
            "value": 117,
            "unit": "ms",
            "extra": "target=staging budget=60000ms samples=[117, 116, 117]"
          },
          {
            "name": "work-text",
            "value": 117,
            "unit": "ms",
            "extra": "target=staging budget=60000ms samples=[117, 116, 117]"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Duncan Paterson",
            "username": "duncdrum",
            "email": "duncdrum@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "534092b77babac296d7dcfd9a81d9f6061905a93",
          "message": "Merge pull request #127 from BetaMasaheft/dependabot/npm_and_yarn/cypress-16.2.1",
          "timestamp": "2026-11-02T08:17:30Z",
          "url": "https://github.com/BetaMasaheft/betmas-e2e/commit/534092b77babac296d7dcfd9a81d9f6061905a93"
        },
        "date": 1793871681734,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "catalog-hp1-smoke",
            "value": 1097,
            "unit": "ms",
            "extra": "target=staging stat=p95 budget=30000ms samples=[1097, 553, 555]"
          },
          {
            "name": "catalog-hp2-institutions",
            "value": 869,
            "unit": "ms",
            "extra": "target=staging stat=p95 budget=10000ms samples=[869, 640, 662]"
          },
          {
            "name": "catalog-hp4-bibliography",
            "value": 553,
            "unit": "ms",
            "extra": "target=staging stat=p95 budget=30000ms samples=[553, 553, 552]"
          },
          {
            "name": "newsearch-mss-filter",
            "value": 184,
            "unit": "ms",
            "extra": "target=staging budget=30000ms samples=[184, 184, 184]"
          },
          {
            "name": "manuscripts-browse",
            "value": 184,
            "unit": "ms",
            "extra": "target=staging budget=10000ms samples=[184, 184, 185]"
          },
          {
            "name": "catalogues-list",
            "value": 185,
            "unit": "ms",
            "extra": "target=staging budget=5000ms samples=[185, 185, 184]"
          },
          {
            "name": "decorations",
            "value": 184,
            "unit": "ms",
            "extra": "target=staging budget=60000ms samples=[184, 185, 184]"
          },
          {
            "name": "additions",
            "value": 184,
            "unit": "ms",
            "extra": "target=staging budget=60000ms samples=[185, 184, 184]"
          },
          {
            "name": "work-text",
            "value": 184,
            "unit": "ms",
            "extra": "target=staging budget=60000ms samples=[184, 184, 184]"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Duncan Paterson",
            "username": "duncdrum",
            "email": "duncdrum@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "534092b77babac296d7dcfd9a81d9f6061905a93",
          "message": "Merge pull request #127 from BetaMasaheft/dependabot/npm_and_yarn/cypress-16.2.1",
          "timestamp": "2026-11-02T08:17:30Z",
          "url": "https://github.com/BetaMasaheft/betmas-e2e/commit/534092b77babac296d7dcfd9a81d9f6061905a93"
        },
        "date": 1793957743037,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "catalog-hp1-smoke",
            "value": 1117,
            "unit": "ms",
            "extra": "target=staging stat=p95 budget=30000ms samples=[1117, 353, 356]"
          },
          {
            "name": "catalog-hp2-institutions",
            "value": 662,
            "unit": "ms",
            "extra": "target=staging stat=p95 budget=10000ms samples=[662, 524, 505]"
          },
          {
            "name": "catalog-hp4-bibliography",
            "value": 354,
            "unit": "ms",
            "extra": "target=staging stat=p95 budget=30000ms samples=[353, 354, 354]"
          },
          {
            "name": "newsearch-mss-filter",
            "value": 118,
            "unit": "ms",
            "extra": "target=staging budget=30000ms samples=[118, 118, 117]"
          },
          {
            "name": "manuscripts-browse",
            "value": 117,
            "unit": "ms",
            "extra": "target=staging budget=10000ms samples=[118, 117, 117]"
          },
          {
            "name": "catalogues-list",
            "value": 117,
            "unit": "ms",
            "extra": "target=staging budget=5000ms samples=[117, 117, 118]"
          },
          {
            "name": "decorations",
            "value": 118,
            "unit": "ms",
            "extra": "target=staging budget=60000ms samples=[118, 117, 118]"
          },
          {
            "name": "additions",
            "value": 117,
            "unit": "ms",
            "extra": "target=staging budget=60000ms samples=[117, 117, 117]"
          },
          {
            "name": "work-text",
            "value": 118,
            "unit": "ms",
            "extra": "target=staging budget=60000ms samples=[118, 118, 118]"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Duncan Paterson",
            "username": "duncdrum",
            "email": "duncdrum@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "534092b77babac296d7dcfd9a81d9f6061905a93",
          "message": "Merge pull request #127 from BetaMasaheft/dependabot/npm_and_yarn/cypress-16.2.1",
          "timestamp": "2026-11-02T08:17:30Z",
          "url": "https://github.com/BetaMasaheft/betmas-e2e/commit/534092b77babac296d7dcfd9a81d9f6061905a93"
        },
        "date": 1794041944839,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "catalog-hp1-smoke",
            "value": 1130,
            "unit": "ms",
            "extra": "target=staging stat=p95 budget=30000ms samples=[1130, 387, 388]"
          },
          {
            "name": "catalog-hp2-institutions",
            "value": 802,
            "unit": "ms",
            "extra": "target=staging stat=p95 budget=10000ms samples=[736, 802, 592]"
          },
          {
            "name": "catalog-hp4-bibliography",
            "value": 387,
            "unit": "ms",
            "extra": "target=staging stat=p95 budget=30000ms samples=[387, 385, 385]"
          },
          {
            "name": "newsearch-mss-filter",
            "value": 129,
            "unit": "ms",
            "extra": "target=staging budget=30000ms samples=[129, 129, 128]"
          },
          {
            "name": "manuscripts-browse",
            "value": 129,
            "unit": "ms",
            "extra": "target=staging budget=10000ms samples=[129, 129, 128]"
          },
          {
            "name": "catalogues-list",
            "value": 129,
            "unit": "ms",
            "extra": "target=staging budget=5000ms samples=[129, 129, 128]"
          },
          {
            "name": "decorations",
            "value": 129,
            "unit": "ms",
            "extra": "target=staging budget=60000ms samples=[129, 129, 129]"
          },
          {
            "name": "additions",
            "value": 128,
            "unit": "ms",
            "extra": "target=staging budget=60000ms samples=[128, 129, 128]"
          },
          {
            "name": "work-text",
            "value": 129,
            "unit": "ms",
            "extra": "target=staging budget=60000ms samples=[129, 128, 129]"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Duncan Paterson",
            "username": "duncdrum",
            "email": "duncdrum@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "534092b77babac296d7dcfd9a81d9f6061905a93",
          "message": "Merge pull request #127 from BetaMasaheft/dependabot/npm_and_yarn/cypress-16.2.1",
          "timestamp": "2026-11-02T08:17:30Z",
          "url": "https://github.com/BetaMasaheft/betmas-e2e/commit/534092b77babac296d7dcfd9a81d9f6061905a93"
        },
        "date": 1794129335222,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "catalog-hp1-smoke",
            "value": 1069,
            "unit": "ms",
            "extra": "target=staging stat=p95 budget=30000ms samples=[1069, 359, 362]"
          },
          {
            "name": "catalog-hp2-institutions",
            "value": 687,
            "unit": "ms",
            "extra": "target=staging stat=p95 budget=10000ms samples=[687, 663, 550]"
          },
          {
            "name": "catalog-hp4-bibliography",
            "value": 359,
            "unit": "ms",
            "extra": "target=staging stat=p95 budget=30000ms samples=[358, 359, 359]"
          },
          {
            "name": "newsearch-mss-filter",
            "value": 119,
            "unit": "ms",
            "extra": "target=staging budget=30000ms samples=[120, 119, 119]"
          },
          {
            "name": "manuscripts-browse",
            "value": 120,
            "unit": "ms",
            "extra": "target=staging budget=10000ms samples=[120, 120, 119]"
          },
          {
            "name": "catalogues-list",
            "value": 120,
            "unit": "ms",
            "extra": "target=staging budget=5000ms samples=[120, 120, 119]"
          },
          {
            "name": "decorations",
            "value": 120,
            "unit": "ms",
            "extra": "target=staging budget=60000ms samples=[119, 120, 120]"
          },
          {
            "name": "additions",
            "value": 120,
            "unit": "ms",
            "extra": "target=staging budget=60000ms samples=[120, 120, 120]"
          },
          {
            "name": "work-text",
            "value": 119,
            "unit": "ms",
            "extra": "target=staging budget=60000ms samples=[119, 119, 120]"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Duncan Paterson",
            "username": "duncdrum",
            "email": "duncdrum@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "534092b77babac296d7dcfd9a81d9f6061905a93",
          "message": "Merge pull request #127 from BetaMasaheft/dependabot/npm_and_yarn/cypress-16.2.1",
          "timestamp": "2026-11-02T08:17:30Z",
          "url": "https://github.com/BetaMasaheft/betmas-e2e/commit/534092b77babac296d7dcfd9a81d9f6061905a93"
        },
        "date": 1794218351642,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "catalog-hp1-smoke",
            "value": 1128,
            "unit": "ms",
            "extra": "target=staging stat=p95 budget=30000ms samples=[1128, 412, 423]"
          },
          {
            "name": "catalog-hp2-institutions",
            "value": 832,
            "unit": "ms",
            "extra": "target=staging stat=p95 budget=10000ms samples=[832, 692, 548]"
          },
          {
            "name": "catalog-hp4-bibliography",
            "value": 410,
            "unit": "ms",
            "extra": "target=staging stat=p95 budget=30000ms samples=[410, 410, 410]"
          },
          {
            "name": "newsearch-mss-filter",
            "value": 137,
            "unit": "ms",
            "extra": "target=staging budget=30000ms samples=[137, 137, 136]"
          },
          {
            "name": "manuscripts-browse",
            "value": 136,
            "unit": "ms",
            "extra": "target=staging budget=10000ms samples=[138, 136, 136]"
          },
          {
            "name": "catalogues-list",
            "value": 137,
            "unit": "ms",
            "extra": "target=staging budget=5000ms samples=[137, 139, 136]"
          },
          {
            "name": "decorations",
            "value": 136,
            "unit": "ms",
            "extra": "target=staging budget=60000ms samples=[136, 136, 137]"
          },
          {
            "name": "additions",
            "value": 137,
            "unit": "ms",
            "extra": "target=staging budget=60000ms samples=[137, 136, 137]"
          },
          {
            "name": "work-text",
            "value": 136,
            "unit": "ms",
            "extra": "target=staging budget=60000ms samples=[136, 136, 139]"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Duncan Paterson",
            "username": "duncdrum",
            "email": "duncdrum@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "534092b77babac296d7dcfd9a81d9f6061905a93",
          "message": "Merge pull request #127 from BetaMasaheft/dependabot/npm_and_yarn/cypress-16.2.1",
          "timestamp": "2026-11-02T08:17:30Z",
          "url": "https://github.com/BetaMasaheft/betmas-e2e/commit/534092b77babac296d7dcfd9a81d9f6061905a93"
        },
        "date": 1794305326747,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "catalog-hp1-smoke",
            "value": 1288,
            "unit": "ms",
            "extra": "target=staging stat=p95 budget=30000ms samples=[1288, 458, 458]"
          },
          {
            "name": "catalog-hp2-institutions",
            "value": 1187,
            "unit": "ms",
            "extra": "target=staging stat=p95 budget=10000ms samples=[837, 795, 1187]"
          },
          {
            "name": "catalog-hp4-bibliography",
            "value": 462,
            "unit": "ms",
            "extra": "target=staging stat=p95 budget=30000ms samples=[456, 456, 462]"
          },
          {
            "name": "newsearch-mss-filter",
            "value": 154,
            "unit": "ms",
            "extra": "target=staging budget=30000ms samples=[154, 152, 154]"
          },
          {
            "name": "manuscripts-browse",
            "value": 152,
            "unit": "ms",
            "extra": "target=staging budget=10000ms samples=[152, 152, 152]"
          },
          {
            "name": "catalogues-list",
            "value": 152,
            "unit": "ms",
            "extra": "target=staging budget=5000ms samples=[153, 152, 152]"
          },
          {
            "name": "decorations",
            "value": 152,
            "unit": "ms",
            "extra": "target=staging budget=60000ms samples=[153, 152, 152]"
          },
          {
            "name": "additions",
            "value": 152,
            "unit": "ms",
            "extra": "target=staging budget=60000ms samples=[152, 152, 152]"
          },
          {
            "name": "work-text",
            "value": 153,
            "unit": "ms",
            "extra": "target=staging budget=60000ms samples=[154, 153, 152]"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Martin Middel",
            "username": "DrRataplan",
            "email": "martin@elliat.nl"
          },
          "committer": {
            "name": "Martin Middel",
            "username": "DrRataplan",
            "email": "martin@elliat.nl"
          },
          "id": "71b1541ccda548169e6bfae7fcc1c9335969afbc",
          "message": "Pass ds_verification_token cookie and referrer for endpoints\n\nThis works around the checks added in https://github.com/BetaMasaheft/BetMas/commit/38b4478537a41d63299247045f291d2b04f61cbc",
          "timestamp": "2026-11-10T13:11:03Z",
          "url": "https://github.com/BetaMasaheft/betmas-e2e/commit/71b1541ccda548169e6bfae7fcc1c9335969afbc"
        },
        "date": 1794477662623,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "catalog-hp1-smoke",
            "value": 10704,
            "unit": "ms",
            "extra": "target=staging stat=p95 budget=30000ms samples=[10704, 452, 450]"
          },
          {
            "name": "catalog-hp2-institutions",
            "value": 698,
            "unit": "ms",
            "extra": "target=staging stat=p95 budget=10000ms samples=[657, 698, 686]"
          },
          {
            "name": "catalog-hp4-bibliography",
            "value": 6563,
            "unit": "ms",
            "extra": "target=staging stat=p95 budget=30000ms samples=[6563, 459, 446]"
          },
          {
            "name": "newsearch-mss-filter",
            "value": 301,
            "unit": "ms",
            "extra": "target=staging budget=30000ms samples=[5146, 301, 298]"
          },
          {
            "name": "manuscripts-browse",
            "value": 297,
            "unit": "ms",
            "extra": "target=staging budget=10000ms samples=[1887, 297, 161]"
          },
          {
            "name": "catalogues-list",
            "value": 151,
            "unit": "ms",
            "extra": "target=staging budget=5000ms samples=[9954, 151, 149]"
          },
          {
            "name": "decorations",
            "value": 302,
            "unit": "ms",
            "extra": "target=staging budget=60000ms samples=[13878, 300, 302]"
          },
          {
            "name": "additions",
            "value": 301,
            "unit": "ms",
            "extra": "target=staging budget=60000ms samples=[13008, 301, 162]"
          },
          {
            "name": "work-text",
            "value": 155,
            "unit": "ms",
            "extra": "target=staging budget=60000ms samples=[4629, 155, 155]"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Duncan Paterson",
            "username": "duncdrum",
            "email": "duncdrum@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "3d184317acd00c45cfb07cd567aa72e9b87d50ec",
          "message": "Merge pull request #133 from BetaMasaheft/hotfix/ci-ubuntu-24.04\n\nci: pin GitHub Actions runners to ubuntu-24.04",
          "timestamp": "2026-11-16T14:39:15Z",
          "url": "https://github.com/BetaMasaheft/betmas-e2e/commit/3d184317acd00c45cfb07cd567aa72e9b87d50ec"
        },
        "date": 1794990582183,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "catalog-hp1-smoke",
            "value": 24530,
            "unit": "ms",
            "extra": "target=staging stat=p95 budget=30000ms samples=[24530, 342, 337]"
          },
          {
            "name": "catalog-hp2-institutions",
            "value": 666,
            "unit": "ms",
            "extra": "target=staging stat=p95 budget=10000ms samples=[666, 537, 538]"
          },
          {
            "name": "catalog-hp4-bibliography",
            "value": 6876,
            "unit": "ms",
            "extra": "target=staging stat=p95 budget=30000ms samples=[6876, 342, 339]"
          },
          {
            "name": "newsearch-mss-filter",
            "value": 225,
            "unit": "ms",
            "extra": "target=staging budget=30000ms samples=[5749, 225, 120]"
          },
          {
            "name": "manuscripts-browse",
            "value": 221,
            "unit": "ms",
            "extra": "target=staging budget=10000ms samples=[2257, 221, 121]"
          },
          {
            "name": "catalogues-list",
            "value": 114,
            "unit": "ms",
            "extra": "target=staging budget=5000ms samples=[9731, 114, 113]"
          },
          {
            "name": "decorations",
            "value": 119,
            "unit": "ms",
            "extra": "target=staging budget=60000ms samples=[14337, 118, 119]"
          },
          {
            "name": "additions",
            "value": 223,
            "unit": "ms",
            "extra": "target=staging budget=60000ms samples=[75754, 223, 122]"
          },
          {
            "name": "work-text",
            "value": 118,
            "unit": "ms",
            "extra": "target=staging budget=60000ms samples=[35377, 118, 116]"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Duncan Paterson",
            "username": "duncdrum",
            "email": "duncdrum@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "343dc10c6836206fd30299260695b85d5193eab5",
          "message": "Merge pull request #136 from BetaMasaheft/dependabot/npm_and_yarn/axe-core-4.14.1\n\nchore(deps-dev): bump axe-core from 4.14.0 to 4.14.1",
          "timestamp": "2026-11-23T09:21:34Z",
          "url": "https://github.com/BetaMasaheft/betmas-e2e/commit/343dc10c6836206fd30299260695b85d5193eab5"
        },
        "date": 1795524262060,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "catalog-hp1-smoke",
            "value": 6833,
            "unit": "ms",
            "extra": "target=staging stat=p95 budget=30000ms samples=[6833, 355, 356]"
          },
          {
            "name": "catalog-hp2-institutions",
            "value": 1516,
            "unit": "ms",
            "extra": "target=staging stat=p95 budget=10000ms samples=[544, 1516, 828]"
          },
          {
            "name": "catalog-hp4-bibliography",
            "value": 4426,
            "unit": "ms",
            "extra": "target=staging stat=p95 budget=30000ms samples=[4426, 353, 350]"
          },
          {
            "name": "newsearch-mss-filter",
            "value": 234,
            "unit": "ms",
            "extra": "target=staging budget=30000ms samples=[5228, 234, 130]"
          },
          {
            "name": "manuscripts-browse",
            "value": 234,
            "unit": "ms",
            "extra": "target=staging budget=10000ms samples=[1832, 234, 129]"
          },
          {
            "name": "catalogues-list",
            "value": 120,
            "unit": "ms",
            "extra": "target=staging budget=5000ms samples=[9795, 120, 117]"
          },
          {
            "name": "decorations",
            "value": 235,
            "unit": "ms",
            "extra": "target=staging budget=60000ms samples=[13956, 235, 130]"
          },
          {
            "name": "additions",
            "value": 231,
            "unit": "ms",
            "extra": "target=staging budget=60000ms samples=[12663, 231, 130]"
          },
          {
            "name": "work-text",
            "value": 125,
            "unit": "ms",
            "extra": "target=staging budget=60000ms samples=[3066, 125, 121]"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Duncan Paterson",
            "username": "duncdrum",
            "email": "duncdrum@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "343dc10c6836206fd30299260695b85d5193eab5",
          "message": "Merge pull request #136 from BetaMasaheft/dependabot/npm_and_yarn/axe-core-4.14.1\n\nchore(deps-dev): bump axe-core from 4.14.0 to 4.14.1",
          "timestamp": "2026-11-23T09:21:34Z",
          "url": "https://github.com/BetaMasaheft/betmas-e2e/commit/343dc10c6836206fd30299260695b85d5193eab5"
        },
        "date": 1795606322557,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "catalog-hp1-smoke",
            "value": 9070,
            "unit": "ms",
            "extra": "target=staging stat=p95 budget=30000ms samples=[9070, 478, 479]"
          },
          {
            "name": "catalog-hp2-institutions",
            "value": 997,
            "unit": "ms",
            "extra": "target=staging stat=p95 budget=10000ms samples=[705, 997, 832]"
          },
          {
            "name": "catalog-hp4-bibliography",
            "value": 5347,
            "unit": "ms",
            "extra": "target=staging stat=p95 budget=30000ms samples=[5347, 473, 470]"
          },
          {
            "name": "newsearch-mss-filter",
            "value": 315,
            "unit": "ms",
            "extra": "target=staging budget=30000ms samples=[4796, 315, 166]"
          },
          {
            "name": "manuscripts-browse",
            "value": 309,
            "unit": "ms",
            "extra": "target=staging budget=10000ms samples=[2400, 309, 167]"
          },
          {
            "name": "catalogues-list",
            "value": 158,
            "unit": "ms",
            "extra": "target=staging budget=5000ms samples=[759, 158, 157]"
          },
          {
            "name": "decorations",
            "value": 317,
            "unit": "ms",
            "extra": "target=staging budget=60000ms samples=[14926, 317, 165]"
          },
          {
            "name": "additions",
            "value": 311,
            "unit": "ms",
            "extra": "target=staging budget=60000ms samples=[12601, 311, 171]"
          },
          {
            "name": "work-text",
            "value": 162,
            "unit": "ms",
            "extra": "target=staging budget=60000ms samples=[3980, 162, 160]"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Duncan Paterson",
            "username": "duncdrum",
            "email": "duncdrum@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "10606298b139bb268c507a1052380112a9258ddd",
          "message": "Merge pull request #140 from BetaMasaheft/fix/container-ci-landing-mirador-morpho\n\nfix(e2e): unblock container CI for landing, text-nav, morpho",
          "timestamp": "2026-11-26T09:17:17Z",
          "url": "https://github.com/BetaMasaheft/betmas-e2e/commit/10606298b139bb268c507a1052380112a9258ddd"
        },
        "date": 1795691602045,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "catalog-hp1-smoke",
            "value": 8183,
            "unit": "ms",
            "extra": "target=staging stat=p95 budget=30000ms samples=[8183, 371, 368]"
          },
          {
            "name": "catalog-hp2-institutions",
            "value": 575,
            "unit": "ms",
            "extra": "target=staging stat=p95 budget=10000ms samples=[567, 575, 541]"
          },
          {
            "name": "catalog-hp4-bibliography",
            "value": 4243,
            "unit": "ms",
            "extra": "target=staging stat=p95 budget=30000ms samples=[4243, 376, 369]"
          },
          {
            "name": "newsearch-mss-filter",
            "value": 246,
            "unit": "ms",
            "extra": "target=staging budget=30000ms samples=[4861, 246, 133]"
          },
          {
            "name": "manuscripts-browse",
            "value": 241,
            "unit": "ms",
            "extra": "target=staging budget=10000ms samples=[1791, 241, 129]"
          },
          {
            "name": "catalogues-list",
            "value": 124,
            "unit": "ms",
            "extra": "target=staging budget=5000ms samples=[720, 124, 123]"
          },
          {
            "name": "decorations",
            "value": 131,
            "unit": "ms",
            "extra": "target=staging budget=60000ms samples=[14031, 129, 131]"
          },
          {
            "name": "additions",
            "value": 243,
            "unit": "ms",
            "extra": "target=staging budget=60000ms samples=[12836, 243, 132]"
          },
          {
            "name": "work-text",
            "value": 128,
            "unit": "ms",
            "extra": "target=staging budget=60000ms samples=[3941, 128, 126]"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Duncan Paterson",
            "username": "duncdrum",
            "email": "duncdrum@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "10606298b139bb268c507a1052380112a9258ddd",
          "message": "Merge pull request #140 from BetaMasaheft/fix/container-ci-landing-mirador-morpho\n\nfix(e2e): unblock container CI for landing, text-nav, morpho",
          "timestamp": "2026-11-26T09:17:17Z",
          "url": "https://github.com/BetaMasaheft/betmas-e2e/commit/10606298b139bb268c507a1052380112a9258ddd"
        },
        "date": 1795777516196,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "catalog-hp1-smoke",
            "value": 8049,
            "unit": "ms",
            "extra": "target=staging stat=p95 budget=30000ms samples=[8049, 577, 571]"
          },
          {
            "name": "catalog-hp2-institutions",
            "value": 709,
            "unit": "ms",
            "extra": "target=staging stat=p95 budget=10000ms samples=[686, 709, 704]"
          },
          {
            "name": "catalog-hp4-bibliography",
            "value": 3681,
            "unit": "ms",
            "extra": "target=staging stat=p95 budget=30000ms samples=[3681, 574, 569]"
          },
          {
            "name": "newsearch-mss-filter",
            "value": 379,
            "unit": "ms",
            "extra": "target=staging budget=30000ms samples=[4993, 379, 198]"
          },
          {
            "name": "manuscripts-browse",
            "value": 200,
            "unit": "ms",
            "extra": "target=staging budget=10000ms samples=[2238, 200, 200]"
          },
          {
            "name": "catalogues-list",
            "value": 191,
            "unit": "ms",
            "extra": "target=staging budget=5000ms samples=[681, 191, 191]"
          },
          {
            "name": "decorations",
            "value": 198,
            "unit": "ms",
            "extra": "target=staging budget=60000ms samples=[13002, 198, 198]"
          },
          {
            "name": "additions",
            "value": 379,
            "unit": "ms",
            "extra": "target=staging budget=60000ms samples=[12419, 379, 201]"
          },
          {
            "name": "work-text",
            "value": 195,
            "unit": "ms",
            "extra": "target=staging budget=60000ms samples=[3692, 195, 195]"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Duncan Paterson",
            "username": "duncdrum",
            "email": "duncdrum@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "10606298b139bb268c507a1052380112a9258ddd",
          "message": "Merge pull request #140 from BetaMasaheft/fix/container-ci-landing-mirador-morpho\n\nfix(e2e): unblock container CI for landing, text-nav, morpho",
          "timestamp": "2026-11-26T09:17:17Z",
          "url": "https://github.com/BetaMasaheft/betmas-e2e/commit/10606298b139bb268c507a1052380112a9258ddd"
        },
        "date": 1795862509931,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "catalog-hp1-smoke",
            "value": 7516,
            "unit": "ms",
            "extra": "target=staging stat=p95 budget=30000ms samples=[7516, 373, 371]"
          },
          {
            "name": "catalog-hp2-institutions",
            "value": 635,
            "unit": "ms",
            "extra": "target=staging stat=p95 budget=10000ms samples=[635, 567, 541]"
          },
          {
            "name": "catalog-hp4-bibliography",
            "value": 3380,
            "unit": "ms",
            "extra": "target=staging stat=p95 budget=30000ms samples=[3380, 367, 364]"
          },
          {
            "name": "newsearch-mss-filter",
            "value": 242,
            "unit": "ms",
            "extra": "target=staging budget=30000ms samples=[5639, 242, 128]"
          },
          {
            "name": "manuscripts-browse",
            "value": 240,
            "unit": "ms",
            "extra": "target=staging budget=10000ms samples=[1764, 240, 131]"
          },
          {
            "name": "catalogues-list",
            "value": 123,
            "unit": "ms",
            "extra": "target=staging budget=5000ms samples=[628, 123, 123]"
          },
          {
            "name": "decorations",
            "value": 132,
            "unit": "ms",
            "extra": "target=staging budget=60000ms samples=[13286, 132, 129]"
          },
          {
            "name": "additions",
            "value": 243,
            "unit": "ms",
            "extra": "target=staging budget=60000ms samples=[12839, 243, 132]"
          },
          {
            "name": "work-text",
            "value": 127,
            "unit": "ms",
            "extra": "target=staging budget=60000ms samples=[3961, 126, 127]"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Duncan Paterson",
            "username": "duncdrum",
            "email": "duncdrum@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "91b725f18f46310f45107a2cb00416945436ef98",
          "message": "Merge pull request #132 from BetaMasaheft/dependabot/npm_and_yarn/cypress-16.3.0",
          "timestamp": "2026-11-28T12:25:44Z",
          "url": "https://github.com/BetaMasaheft/betmas-e2e/commit/91b725f18f46310f45107a2cb00416945436ef98"
        },
        "date": 1795949125722,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "catalog-hp1-smoke",
            "value": 8048,
            "unit": "ms",
            "extra": "target=staging stat=p95 budget=30000ms samples=[8048, 494, 493]"
          },
          {
            "name": "catalog-hp2-institutions",
            "value": 1461,
            "unit": "ms",
            "extra": "target=staging stat=p95 budget=10000ms samples=[1461, 958, 651]"
          },
          {
            "name": "catalog-hp4-bibliography",
            "value": 3637,
            "unit": "ms",
            "extra": "target=staging stat=p95 budget=30000ms samples=[3637, 494, 489]"
          },
          {
            "name": "newsearch-mss-filter",
            "value": 330,
            "unit": "ms",
            "extra": "target=staging budget=30000ms samples=[6129, 328, 330]"
          },
          {
            "name": "manuscripts-browse",
            "value": 329,
            "unit": "ms",
            "extra": "target=staging budget=10000ms samples=[1911, 329, 175]"
          },
          {
            "name": "catalogues-list",
            "value": 164,
            "unit": "ms",
            "extra": "target=staging budget=5000ms samples=[740, 164, 164]"
          },
          {
            "name": "decorations",
            "value": 329,
            "unit": "ms",
            "extra": "target=staging budget=60000ms samples=[13692, 329, 172]"
          },
          {
            "name": "additions",
            "value": 329,
            "unit": "ms",
            "extra": "target=staging budget=60000ms samples=[12342, 329, 176]"
          },
          {
            "name": "work-text",
            "value": 169,
            "unit": "ms",
            "extra": "target=staging budget=60000ms samples=[4965, 169, 167]"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Duncan Paterson",
            "username": "duncdrum",
            "email": "duncdrum@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "743d0aa28add88ff3a3dae067af88c0cc5e07a2e",
          "message": "Merge pull request #142 from BetaMasaheft/chore/bibl-coverage-own-workflow\n\nci: bibliography coverage as its own workflow",
          "timestamp": "2026-11-30T11:40:01Z",
          "url": "https://github.com/BetaMasaheft/betmas-e2e/commit/743d0aa28add88ff3a3dae067af88c0cc5e07a2e"
        },
        "date": 1796039949909,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "catalog-hp1-smoke",
            "value": 8116,
            "unit": "ms",
            "extra": "target=staging stat=p95 budget=30000ms samples=[8116, 316, 315]"
          },
          {
            "name": "catalog-hp2-institutions",
            "value": 636,
            "unit": "ms",
            "extra": "target=staging stat=p95 budget=10000ms samples=[594, 547, 636]"
          },
          {
            "name": "catalog-hp4-bibliography",
            "value": 3224,
            "unit": "ms",
            "extra": "target=staging stat=p95 budget=30000ms samples=[3224, 315, 310]"
          },
          {
            "name": "newsearch-mss-filter",
            "value": 205,
            "unit": "ms",
            "extra": "target=staging budget=30000ms samples=[5645, 205, 110]"
          },
          {
            "name": "manuscripts-browse",
            "value": 203,
            "unit": "ms",
            "extra": "target=staging budget=10000ms samples=[1780, 203, 110]"
          },
          {
            "name": "catalogues-list",
            "value": 106,
            "unit": "ms",
            "extra": "target=staging budget=5000ms samples=[662, 106, 105]"
          },
          {
            "name": "decorations",
            "value": 111,
            "unit": "ms",
            "extra": "target=staging budget=60000ms samples=[14903, 111, 110]"
          },
          {
            "name": "additions",
            "value": 206,
            "unit": "ms",
            "extra": "target=staging budget=60000ms samples=[14746, 206, 113]"
          },
          {
            "name": "work-text",
            "value": 108,
            "unit": "ms",
            "extra": "target=staging budget=60000ms samples=[4026, 108, 108]"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Duncan Paterson",
            "username": "duncdrum",
            "email": "duncdrum@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "628296ba3814a6848d1b45628c49af67bea26226",
          "message": "feat(pages): unify GitHub Pages reports hub (#143)\n\nShared chrome and link-index hub for Bench, Lighthouse, and a11y; score/count chart scales; themed latest LH pages with median-aligned scores and DRY gh-pages publish.\n\nCo-authored-by: Cursor <cursoragent@cursor.com>",
          "timestamp": "2026-11-30T12:03:50Z",
          "url": "https://github.com/BetaMasaheft/betmas-e2e/commit/628296ba3814a6848d1b45628c49af67bea26226"
        },
        "date": 1796154021803,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "catalog-hp1-smoke",
            "value": 7588,
            "unit": "ms",
            "extra": "target=staging stat=p95 budget=30000ms samples=[7588, 317, 315]"
          },
          {
            "name": "catalog-hp2-institutions",
            "value": 546,
            "unit": "ms",
            "extra": "target=staging stat=p95 budget=10000ms samples=[516, 542, 546]"
          },
          {
            "name": "catalog-hp4-bibliography",
            "value": 3279,
            "unit": "ms",
            "extra": "target=staging stat=p95 budget=30000ms samples=[3279, 314, 313]"
          },
          {
            "name": "newsearch-mss-filter",
            "value": 207,
            "unit": "ms",
            "extra": "target=staging budget=30000ms samples=[6338, 207, 207]"
          },
          {
            "name": "manuscripts-browse",
            "value": 208,
            "unit": "ms",
            "extra": "target=staging budget=10000ms samples=[1736, 208, 207]"
          },
          {
            "name": "catalogues-list",
            "value": 106,
            "unit": "ms",
            "extra": "target=staging budget=5000ms samples=[620, 106, 104]"
          },
          {
            "name": "decorations",
            "value": 209,
            "unit": "ms",
            "extra": "target=staging budget=60000ms samples=[13318, 209, 112]"
          },
          {
            "name": "additions",
            "value": 218,
            "unit": "ms",
            "extra": "target=staging budget=60000ms samples=[13494, 218, 115]"
          },
          {
            "name": "work-text",
            "value": 111,
            "unit": "ms",
            "extra": "target=staging budget=60000ms samples=[3605, 111, 108]"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Duncan Paterson",
            "username": "duncdrum",
            "email": "duncdrum@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "628296ba3814a6848d1b45628c49af67bea26226",
          "message": "feat(pages): unify GitHub Pages reports hub (#143)\n\nShared chrome and link-index hub for Bench, Lighthouse, and a11y; score/count chart scales; themed latest LH pages with median-aligned scores and DRY gh-pages publish.\n\nCo-authored-by: Cursor <cursoragent@cursor.com>",
          "timestamp": "2026-11-30T12:03:50Z",
          "url": "https://github.com/BetaMasaheft/betmas-e2e/commit/628296ba3814a6848d1b45628c49af67bea26226"
        },
        "date": 1796258840554,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "catalog-hp1-smoke",
            "value": 8737,
            "unit": "ms",
            "extra": "target=staging stat=p95 budget=30000ms samples=[8737, 447, 444]"
          },
          {
            "name": "catalog-hp2-institutions",
            "value": 944,
            "unit": "ms",
            "extra": "target=staging stat=p95 budget=10000ms samples=[643, 620, 944]"
          },
          {
            "name": "catalog-hp4-bibliography",
            "value": 3677,
            "unit": "ms",
            "extra": "target=staging stat=p95 budget=30000ms samples=[3677, 444, 438]"
          },
          {
            "name": "newsearch-mss-filter",
            "value": 290,
            "unit": "ms",
            "extra": "target=staging budget=30000ms samples=[5533, 290, 154]"
          },
          {
            "name": "manuscripts-browse",
            "value": 289,
            "unit": "ms",
            "extra": "target=staging budget=10000ms samples=[1831, 289, 157]"
          },
          {
            "name": "catalogues-list",
            "value": 147,
            "unit": "ms",
            "extra": "target=staging budget=5000ms samples=[676, 147, 147]"
          },
          {
            "name": "decorations",
            "value": 152,
            "unit": "ms",
            "extra": "target=staging budget=60000ms samples=[15638, 152, 152]"
          },
          {
            "name": "additions",
            "value": 291,
            "unit": "ms",
            "extra": "target=staging budget=60000ms samples=[14620, 291, 156]"
          },
          {
            "name": "work-text",
            "value": 151,
            "unit": "ms",
            "extra": "target=staging budget=60000ms samples=[3934, 151, 150]"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Duncan Paterson",
            "username": "duncdrum",
            "email": "duncdrum@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "628296ba3814a6848d1b45628c49af67bea26226",
          "message": "feat(pages): unify GitHub Pages reports hub (#143)\n\nShared chrome and link-index hub for Bench, Lighthouse, and a11y; score/count chart scales; themed latest LH pages with median-aligned scores and DRY gh-pages publish.\n\nCo-authored-by: Cursor <cursoragent@cursor.com>",
          "timestamp": "2026-11-30T12:03:50Z",
          "url": "https://github.com/BetaMasaheft/betmas-e2e/commit/628296ba3814a6848d1b45628c49af67bea26226"
        },
        "date": 1796354678415,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "catalog-hp1-smoke",
            "value": 9014,
            "unit": "ms",
            "extra": "target=staging stat=p95 budget=30000ms samples=[9014, 512, 506]"
          },
          {
            "name": "catalog-hp2-institutions",
            "value": 657,
            "unit": "ms",
            "extra": "target=staging stat=p95 budget=10000ms samples=[657, 634, 653]"
          },
          {
            "name": "catalog-hp4-bibliography",
            "value": 4033,
            "unit": "ms",
            "extra": "target=staging stat=p95 budget=30000ms samples=[4033, 513, 505]"
          },
          {
            "name": "newsearch-mss-filter",
            "value": 336,
            "unit": "ms",
            "extra": "target=staging budget=30000ms samples=[6407, 336, 206]"
          },
          {
            "name": "manuscripts-browse",
            "value": 177,
            "unit": "ms",
            "extra": "target=staging budget=10000ms samples=[2084, 177, 174]"
          },
          {
            "name": "catalogues-list",
            "value": 169,
            "unit": "ms",
            "extra": "target=staging budget=5000ms samples=[686, 169, 168]"
          },
          {
            "name": "decorations",
            "value": 176,
            "unit": "ms",
            "extra": "target=staging budget=60000ms samples=[15420, 176, 175]"
          },
          {
            "name": "additions",
            "value": 335,
            "unit": "ms",
            "extra": "target=staging budget=60000ms samples=[13636, 335, 179]"
          },
          {
            "name": "work-text",
            "value": 173,
            "unit": "ms",
            "extra": "target=staging budget=60000ms samples=[4113, 173, 172]"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Duncan Paterson",
            "username": "duncdrum",
            "email": "duncdrum@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "82db45888b0343318161474eb12b66a21e01c72b",
          "message": "Merge pull request #145 from BetaMasaheft/dependabot/npm_and_yarn/cypress-16.5.0\n\nchore(deps-dev): bump cypress from 16.4.0 to 16.5.0",
          "timestamp": "2026-12-07T09:58:13Z",
          "url": "https://github.com/BetaMasaheft/betmas-e2e/commit/82db45888b0343318161474eb12b66a21e01c72b"
        },
        "date": 1796644330636,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "catalog-hp1-smoke",
            "value": 8846,
            "unit": "ms",
            "extra": "target=staging stat=p95 budget=30000ms samples=[8846, 375, 368]"
          },
          {
            "name": "catalog-hp2-institutions",
            "value": 708,
            "unit": "ms",
            "extra": "target=staging stat=p95 budget=10000ms samples=[581, 592, 708]"
          },
          {
            "name": "catalog-hp4-bibliography",
            "value": 4728,
            "unit": "ms",
            "extra": "target=staging stat=p95 budget=30000ms samples=[4728, 369, 365]"
          },
          {
            "name": "newsearch-mss-filter",
            "value": 242,
            "unit": "ms",
            "extra": "target=staging budget=30000ms samples=[10483, 242, 240]"
          },
          {
            "name": "manuscripts-browse",
            "value": 129,
            "unit": "ms",
            "extra": "target=staging budget=10000ms samples=[1728, 129, 129]"
          },
          {
            "name": "catalogues-list",
            "value": 124,
            "unit": "ms",
            "extra": "target=staging budget=5000ms samples=[633, 123, 124]"
          },
          {
            "name": "decorations",
            "value": 129,
            "unit": "ms",
            "extra": "target=staging budget=60000ms samples=[25307, 129, 127]"
          },
          {
            "name": "additions",
            "value": 243,
            "unit": "ms",
            "extra": "target=staging budget=60000ms samples=[24152, 243, 131]"
          },
          {
            "name": "work-text",
            "value": 153,
            "unit": "ms",
            "extra": "target=staging budget=60000ms samples=[3955, 125, 153]"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Duncan Paterson",
            "username": "duncdrum",
            "email": "duncdrum@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "82db45888b0343318161474eb12b66a21e01c72b",
          "message": "Merge pull request #145 from BetaMasaheft/dependabot/npm_and_yarn/cypress-16.5.0\n\nchore(deps-dev): bump cypress from 16.4.0 to 16.5.0",
          "timestamp": "2026-12-07T09:58:13Z",
          "url": "https://github.com/BetaMasaheft/betmas-e2e/commit/82db45888b0343318161474eb12b66a21e01c72b"
        },
        "date": 1796736660502,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "catalog-hp1-smoke",
            "value": 8288,
            "unit": "ms",
            "extra": "target=staging stat=p95 budget=30000ms samples=[8288, 338, 332]"
          },
          {
            "name": "catalog-hp2-institutions",
            "value": 552,
            "unit": "ms",
            "extra": "target=staging stat=p95 budget=10000ms samples=[531, 515, 552]"
          },
          {
            "name": "catalog-hp4-bibliography",
            "value": 4141,
            "unit": "ms",
            "extra": "target=staging stat=p95 budget=30000ms samples=[4141, 336, 330]"
          },
          {
            "name": "newsearch-mss-filter",
            "value": 222,
            "unit": "ms",
            "extra": "target=staging budget=30000ms samples=[9108, 222, 217]"
          },
          {
            "name": "manuscripts-browse",
            "value": 221,
            "unit": "ms",
            "extra": "target=staging budget=10000ms samples=[2074, 221, 121]"
          },
          {
            "name": "catalogues-list",
            "value": 114,
            "unit": "ms",
            "extra": "target=staging budget=5000ms samples=[662, 114, 111]"
          },
          {
            "name": "decorations",
            "value": 224,
            "unit": "ms",
            "extra": "target=staging budget=60000ms samples=[23542, 221, 224]"
          },
          {
            "name": "additions",
            "value": 224,
            "unit": "ms",
            "extra": "target=staging budget=60000ms samples=[22181, 224, 124]"
          },
          {
            "name": "work-text",
            "value": 119,
            "unit": "ms",
            "extra": "target=staging budget=60000ms samples=[4267, 119, 114]"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Duncan Paterson",
            "username": "duncdrum",
            "email": "duncdrum@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "82db45888b0343318161474eb12b66a21e01c72b",
          "message": "Merge pull request #145 from BetaMasaheft/dependabot/npm_and_yarn/cypress-16.5.0\n\nchore(deps-dev): bump cypress from 16.4.0 to 16.5.0",
          "timestamp": "2026-12-07T09:58:13Z",
          "url": "https://github.com/BetaMasaheft/betmas-e2e/commit/82db45888b0343318161474eb12b66a21e01c72b"
        },
        "date": 1796829083059,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "catalog-hp1-smoke",
            "value": 9382,
            "unit": "ms",
            "extra": "target=staging stat=p95 budget=30000ms samples=[9382, 403, 392]"
          },
          {
            "name": "catalog-hp2-institutions",
            "value": 603,
            "unit": "ms",
            "extra": "target=staging stat=p95 budget=10000ms samples=[603, 574, 566]"
          },
          {
            "name": "catalog-hp4-bibliography",
            "value": 3672,
            "unit": "ms",
            "extra": "target=staging stat=p95 budget=30000ms samples=[3672, 397, 388]"
          },
          {
            "name": "newsearch-mss-filter",
            "value": 260,
            "unit": "ms",
            "extra": "target=staging budget=30000ms samples=[9548, 260, 138]"
          },
          {
            "name": "manuscripts-browse",
            "value": 255,
            "unit": "ms",
            "extra": "target=staging budget=10000ms samples=[1824, 255, 141]"
          },
          {
            "name": "catalogues-list",
            "value": 132,
            "unit": "ms",
            "extra": "target=staging budget=5000ms samples=[700, 132, 130]"
          },
          {
            "name": "decorations",
            "value": 260,
            "unit": "ms",
            "extra": "target=staging budget=60000ms samples=[24076, 260, 137]"
          },
          {
            "name": "additions",
            "value": 257,
            "unit": "ms",
            "extra": "target=staging budget=60000ms samples=[25696, 257, 142]"
          },
          {
            "name": "work-text",
            "value": 136,
            "unit": "ms",
            "extra": "target=staging budget=60000ms samples=[4171, 136, 134]"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Duncan Paterson",
            "username": "duncdrum",
            "email": "duncdrum@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "82db45888b0343318161474eb12b66a21e01c72b",
          "message": "Merge pull request #145 from BetaMasaheft/dependabot/npm_and_yarn/cypress-16.5.0\n\nchore(deps-dev): bump cypress from 16.4.0 to 16.5.0",
          "timestamp": "2026-12-07T09:58:13Z",
          "url": "https://github.com/BetaMasaheft/betmas-e2e/commit/82db45888b0343318161474eb12b66a21e01c72b"
        },
        "date": 1796922253798,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "catalog-hp1-smoke",
            "value": 9425,
            "unit": "ms",
            "extra": "target=staging stat=p95 budget=30000ms samples=[9425, 522, 518]"
          },
          {
            "name": "catalog-hp2-institutions",
            "value": 672,
            "unit": "ms",
            "extra": "target=staging stat=p95 budget=10000ms samples=[672, 608, 636]"
          },
          {
            "name": "catalog-hp4-bibliography",
            "value": 4087,
            "unit": "ms",
            "extra": "target=staging stat=p95 budget=30000ms samples=[4087, 523, 517]"
          },
          {
            "name": "newsearch-mss-filter",
            "value": 347,
            "unit": "ms",
            "extra": "target=staging budget=30000ms samples=[8893, 347, 182]"
          },
          {
            "name": "manuscripts-browse",
            "value": 181,
            "unit": "ms",
            "extra": "target=staging budget=10000ms samples=[1950, 181, 180]"
          },
          {
            "name": "catalogues-list",
            "value": 173,
            "unit": "ms",
            "extra": "target=staging budget=5000ms samples=[699, 173, 173]"
          },
          {
            "name": "decorations",
            "value": 181,
            "unit": "ms",
            "extra": "target=staging budget=60000ms samples=[23281, 179, 181]"
          },
          {
            "name": "additions",
            "value": 342,
            "unit": "ms",
            "extra": "target=staging budget=60000ms samples=[20745, 342, 182]"
          },
          {
            "name": "work-text",
            "value": 177,
            "unit": "ms",
            "extra": "target=staging budget=60000ms samples=[4115, 177, 175]"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Duncan Paterson",
            "username": "duncdrum",
            "email": "duncdrum@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "82db45888b0343318161474eb12b66a21e01c72b",
          "message": "Merge pull request #145 from BetaMasaheft/dependabot/npm_and_yarn/cypress-16.5.0\n\nchore(deps-dev): bump cypress from 16.4.0 to 16.5.0",
          "timestamp": "2026-12-07T09:58:13Z",
          "url": "https://github.com/BetaMasaheft/betmas-e2e/commit/82db45888b0343318161474eb12b66a21e01c72b"
        },
        "date": 1797013691126,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "catalog-hp1-smoke",
            "value": 8861,
            "unit": "ms",
            "extra": "target=staging stat=p95 budget=30000ms samples=[8861, 408, 406]"
          },
          {
            "name": "catalog-hp2-institutions",
            "value": 624,
            "unit": "ms",
            "extra": "target=staging stat=p95 budget=10000ms samples=[607, 559, 624]"
          },
          {
            "name": "catalog-hp4-bibliography",
            "value": 3556,
            "unit": "ms",
            "extra": "target=staging stat=p95 budget=30000ms samples=[3556, 407, 402]"
          },
          {
            "name": "newsearch-mss-filter",
            "value": 141,
            "unit": "ms",
            "extra": "target=staging budget=30000ms samples=[11969, 141, 141]"
          },
          {
            "name": "manuscripts-browse",
            "value": 266,
            "unit": "ms",
            "extra": "target=staging budget=10000ms samples=[2022, 266, 140]"
          },
          {
            "name": "catalogues-list",
            "value": 136,
            "unit": "ms",
            "extra": "target=staging budget=5000ms samples=[668, 135, 136]"
          },
          {
            "name": "decorations",
            "value": 141,
            "unit": "ms",
            "extra": "target=staging budget=60000ms samples=[25026, 139, 141]"
          },
          {
            "name": "additions",
            "value": 267,
            "unit": "ms",
            "extra": "target=staging budget=60000ms samples=[22055, 267, 143]"
          },
          {
            "name": "work-text",
            "value": 138,
            "unit": "ms",
            "extra": "target=staging budget=60000ms samples=[5300, 138, 137]"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Duncan Paterson",
            "username": "duncdrum",
            "email": "duncdrum@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "82db45888b0343318161474eb12b66a21e01c72b",
          "message": "Merge pull request #145 from BetaMasaheft/dependabot/npm_and_yarn/cypress-16.5.0\n\nchore(deps-dev): bump cypress from 16.4.0 to 16.5.0",
          "timestamp": "2026-12-07T09:58:13Z",
          "url": "https://github.com/BetaMasaheft/betmas-e2e/commit/82db45888b0343318161474eb12b66a21e01c72b"
        },
        "date": 1797095183739,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "catalog-hp1-smoke",
            "value": 8946,
            "unit": "ms",
            "extra": "target=staging stat=p95 budget=30000ms samples=[8946, 400, 396]"
          },
          {
            "name": "catalog-hp2-institutions",
            "value": 586,
            "unit": "ms",
            "extra": "target=staging stat=p95 budget=10000ms samples=[575, 586, 582]"
          },
          {
            "name": "catalog-hp4-bibliography",
            "value": 3624,
            "unit": "ms",
            "extra": "target=staging stat=p95 budget=30000ms samples=[3624, 397, 393]"
          },
          {
            "name": "newsearch-mss-filter",
            "value": 258,
            "unit": "ms",
            "extra": "target=staging budget=30000ms samples=[9886, 258, 140]"
          },
          {
            "name": "manuscripts-browse",
            "value": 259,
            "unit": "ms",
            "extra": "target=staging budget=10000ms samples=[2362, 259, 140]"
          },
          {
            "name": "catalogues-list",
            "value": 132,
            "unit": "ms",
            "extra": "target=staging budget=5000ms samples=[633, 132, 132]"
          },
          {
            "name": "decorations",
            "value": 264,
            "unit": "ms",
            "extra": "target=staging budget=60000ms samples=[24065, 264, 139]"
          },
          {
            "name": "additions",
            "value": 260,
            "unit": "ms",
            "extra": "target=staging budget=60000ms samples=[20716, 260, 141]"
          },
          {
            "name": "work-text",
            "value": 137,
            "unit": "ms",
            "extra": "target=staging budget=60000ms samples=[4085, 136, 137]"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Duncan Paterson",
            "username": "duncdrum",
            "email": "duncdrum@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "499ec367859e8bb032a006074444cc6267a2cc05",
          "message": "Merge pull request #147 from BetaMasaheft/dependabot/npm_and_yarn/cypress-16.5.1\n\nchore(deps-dev): bump cypress from 16.5.0 to 16.5.1",
          "timestamp": "2026-12-14T09:34:20Z",
          "url": "https://github.com/BetaMasaheft/betmas-e2e/commit/499ec367859e8bb032a006074444cc6267a2cc05"
        },
        "date": 1797270432530,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "catalog-hp1-smoke",
            "value": 10078,
            "unit": "ms",
            "extra": "target=staging stat=p95 budget=30000ms samples=[10078, 550, 545]"
          },
          {
            "name": "catalog-hp2-institutions",
            "value": 973,
            "unit": "ms",
            "extra": "target=staging stat=p95 budget=10000ms samples=[973, 698, 690]"
          },
          {
            "name": "catalog-hp4-bibliography",
            "value": 4702,
            "unit": "ms",
            "extra": "target=staging stat=p95 budget=30000ms samples=[4702, 549, 542]"
          },
          {
            "name": "newsearch-mss-filter",
            "value": 360,
            "unit": "ms",
            "extra": "target=staging budget=30000ms samples=[12371, 360, 188]"
          },
          {
            "name": "manuscripts-browse",
            "value": 188,
            "unit": "ms",
            "extra": "target=staging budget=10000ms samples=[2193, 188, 188]"
          },
          {
            "name": "catalogues-list",
            "value": 182,
            "unit": "ms",
            "extra": "target=staging budget=5000ms samples=[695, 182, 182]"
          },
          {
            "name": "decorations",
            "value": 358,
            "unit": "ms",
            "extra": "target=staging budget=60000ms samples=[25138, 358, 189]"
          },
          {
            "name": "additions",
            "value": 361,
            "unit": "ms",
            "extra": "target=staging budget=60000ms samples=[21319, 361, 190]"
          },
          {
            "name": "work-text",
            "value": 184,
            "unit": "ms",
            "extra": "target=staging budget=60000ms samples=[5533, 184, 183]"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Duncan Paterson",
            "username": "duncdrum",
            "email": "duncdrum@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "499ec367859e8bb032a006074444cc6267a2cc05",
          "message": "Merge pull request #147 from BetaMasaheft/dependabot/npm_and_yarn/cypress-16.5.1\n\nchore(deps-dev): bump cypress from 16.5.0 to 16.5.1",
          "timestamp": "2026-12-14T09:34:20Z",
          "url": "https://github.com/BetaMasaheft/betmas-e2e/commit/499ec367859e8bb032a006074444cc6267a2cc05"
        },
        "date": 1797371829783,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "catalog-hp1-smoke",
            "value": 8951,
            "unit": "ms",
            "extra": "target=staging stat=p95 budget=30000ms samples=[8951, 341, 339]"
          },
          {
            "name": "catalog-hp2-institutions",
            "value": 676,
            "unit": "ms",
            "extra": "target=staging stat=p95 budget=10000ms samples=[676, 544, 530]"
          },
          {
            "name": "catalog-hp4-bibliography",
            "value": 3560,
            "unit": "ms",
            "extra": "target=staging stat=p95 budget=30000ms samples=[3560, 339, 333]"
          },
          {
            "name": "newsearch-mss-filter",
            "value": 225,
            "unit": "ms",
            "extra": "target=staging budget=30000ms samples=[8471, 225, 120]"
          },
          {
            "name": "manuscripts-browse",
            "value": 220,
            "unit": "ms",
            "extra": "target=staging budget=10000ms samples=[2334, 220, 118]"
          },
          {
            "name": "catalogues-list",
            "value": 114,
            "unit": "ms",
            "extra": "target=staging budget=5000ms samples=[612, 114, 112]"
          },
          {
            "name": "decorations",
            "value": 121,
            "unit": "ms",
            "extra": "target=staging budget=60000ms samples=[21224, 121, 119]"
          },
          {
            "name": "additions",
            "value": 221,
            "unit": "ms",
            "extra": "target=staging budget=60000ms samples=[20476, 221, 121]"
          },
          {
            "name": "work-text",
            "value": 116,
            "unit": "ms",
            "extra": "target=staging budget=60000ms samples=[3952, 116, 116]"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Duncan Paterson",
            "username": "duncdrum",
            "email": "duncdrum@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "499ec367859e8bb032a006074444cc6267a2cc05",
          "message": "Merge pull request #147 from BetaMasaheft/dependabot/npm_and_yarn/cypress-16.5.1\n\nchore(deps-dev): bump cypress from 16.5.0 to 16.5.1",
          "timestamp": "2026-12-14T09:34:20Z",
          "url": "https://github.com/BetaMasaheft/betmas-e2e/commit/499ec367859e8bb032a006074444cc6267a2cc05"
        },
        "date": 1797428353611,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "catalog-hp1-smoke",
            "value": 9304,
            "unit": "ms",
            "extra": "target=staging stat=p95 budget=30000ms samples=[9304, 517, 512]"
          },
          {
            "name": "catalog-hp2-institutions",
            "value": 658,
            "unit": "ms",
            "extra": "target=staging stat=p95 budget=10000ms samples=[658, 635, 625]"
          },
          {
            "name": "catalog-hp4-bibliography",
            "value": 3548,
            "unit": "ms",
            "extra": "target=staging stat=p95 budget=30000ms samples=[3548, 513, 509]"
          },
          {
            "name": "newsearch-mss-filter",
            "value": 341,
            "unit": "ms",
            "extra": "target=staging budget=30000ms samples=[9135, 341, 178]"
          },
          {
            "name": "manuscripts-browse",
            "value": 177,
            "unit": "ms",
            "extra": "target=staging budget=10000ms samples=[1903, 177, 176]"
          },
          {
            "name": "catalogues-list",
            "value": 171,
            "unit": "ms",
            "extra": "target=staging budget=5000ms samples=[688, 171, 170]"
          },
          {
            "name": "decorations",
            "value": 179,
            "unit": "ms",
            "extra": "target=staging budget=60000ms samples=[22125, 179, 177]"
          },
          {
            "name": "additions",
            "value": 339,
            "unit": "ms",
            "extra": "target=staging budget=60000ms samples=[22556, 339, 179]"
          },
          {
            "name": "work-text",
            "value": 175,
            "unit": "ms",
            "extra": "target=staging budget=60000ms samples=[4059, 175, 173]"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Duncan Paterson",
            "username": "duncdrum",
            "email": "duncdrum@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "499ec367859e8bb032a006074444cc6267a2cc05",
          "message": "Merge pull request #147 from BetaMasaheft/dependabot/npm_and_yarn/cypress-16.5.1\n\nchore(deps-dev): bump cypress from 16.5.0 to 16.5.1",
          "timestamp": "2026-12-14T09:34:20Z",
          "url": "https://github.com/BetaMasaheft/betmas-e2e/commit/499ec367859e8bb032a006074444cc6267a2cc05"
        },
        "date": 1797496900737,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "catalog-hp1-smoke",
            "value": 10383,
            "unit": "ms",
            "extra": "target=staging stat=p95 budget=30000ms samples=[10383, 372, 367]"
          },
          {
            "name": "catalog-hp2-institutions",
            "value": 647,
            "unit": "ms",
            "extra": "target=staging stat=p95 budget=10000ms samples=[647, 554, 573]"
          },
          {
            "name": "catalog-hp4-bibliography",
            "value": 3910,
            "unit": "ms",
            "extra": "target=staging stat=p95 budget=30000ms samples=[3910, 374, 364]"
          },
          {
            "name": "newsearch-mss-filter",
            "value": 247,
            "unit": "ms",
            "extra": "target=staging budget=30000ms samples=[9224, 247, 133]"
          },
          {
            "name": "manuscripts-browse",
            "value": 240,
            "unit": "ms",
            "extra": "target=staging budget=10000ms samples=[3133, 240, 132]"
          },
          {
            "name": "catalogues-list",
            "value": 123,
            "unit": "ms",
            "extra": "target=staging budget=5000ms samples=[625, 123, 123]"
          },
          {
            "name": "decorations",
            "value": 245,
            "unit": "ms",
            "extra": "target=staging budget=60000ms samples=[22407, 245, 134]"
          },
          {
            "name": "additions",
            "value": 241,
            "unit": "ms",
            "extra": "target=staging budget=60000ms samples=[24317, 241, 135]"
          },
          {
            "name": "work-text",
            "value": 129,
            "unit": "ms",
            "extra": "target=staging budget=60000ms samples=[4081, 129, 126]"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Duncan Paterson",
            "username": "duncdrum",
            "email": "duncdrum@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "499ec367859e8bb032a006074444cc6267a2cc05",
          "message": "Merge pull request #147 from BetaMasaheft/dependabot/npm_and_yarn/cypress-16.5.1\n\nchore(deps-dev): bump cypress from 16.5.0 to 16.5.1",
          "timestamp": "2026-12-14T09:34:20Z",
          "url": "https://github.com/BetaMasaheft/betmas-e2e/commit/499ec367859e8bb032a006074444cc6267a2cc05"
        },
        "date": 1797582879119,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "catalog-hp1-smoke",
            "value": 8895,
            "unit": "ms",
            "extra": "target=staging stat=p95 budget=30000ms samples=[8895, 417, 416]"
          },
          {
            "name": "catalog-hp2-institutions",
            "value": 714,
            "unit": "ms",
            "extra": "target=staging stat=p95 budget=10000ms samples=[714, 602, 567]"
          },
          {
            "name": "catalog-hp4-bibliography",
            "value": 3660,
            "unit": "ms",
            "extra": "target=staging stat=p95 budget=30000ms samples=[3660, 419, 411]"
          },
          {
            "name": "newsearch-mss-filter",
            "value": 277,
            "unit": "ms",
            "extra": "target=staging budget=30000ms samples=[9434, 277, 146]"
          },
          {
            "name": "manuscripts-browse",
            "value": 273,
            "unit": "ms",
            "extra": "target=staging budget=10000ms samples=[1992, 273, 147]"
          },
          {
            "name": "catalogues-list",
            "value": 140,
            "unit": "ms",
            "extra": "target=staging budget=5000ms samples=[1054, 140, 139]"
          },
          {
            "name": "decorations",
            "value": 146,
            "unit": "ms",
            "extra": "target=staging budget=60000ms samples=[23482, 146, 144]"
          },
          {
            "name": "additions",
            "value": 272,
            "unit": "ms",
            "extra": "target=staging budget=60000ms samples=[20654, 272, 150]"
          },
          {
            "name": "work-text",
            "value": 143,
            "unit": "ms",
            "extra": "target=staging budget=60000ms samples=[4454, 143, 141]"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Duncan Paterson",
            "username": "duncdrum",
            "email": "duncdrum@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "499ec367859e8bb032a006074444cc6267a2cc05",
          "message": "Merge pull request #147 from BetaMasaheft/dependabot/npm_and_yarn/cypress-16.5.1\n\nchore(deps-dev): bump cypress from 16.5.0 to 16.5.1",
          "timestamp": "2026-12-14T09:34:20Z",
          "url": "https://github.com/BetaMasaheft/betmas-e2e/commit/499ec367859e8bb032a006074444cc6267a2cc05"
        },
        "date": 1797668109393,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "catalog-hp1-smoke",
            "value": 9753,
            "unit": "ms",
            "extra": "target=staging stat=p95 budget=30000ms samples=[9753, 434, 428]"
          },
          {
            "name": "catalog-hp2-institutions",
            "value": 650,
            "unit": "ms",
            "extra": "target=staging stat=p95 budget=10000ms samples=[632, 629, 650]"
          },
          {
            "name": "catalog-hp4-bibliography",
            "value": 3506,
            "unit": "ms",
            "extra": "target=staging stat=p95 budget=30000ms samples=[3506, 431, 430]"
          },
          {
            "name": "newsearch-mss-filter",
            "value": 281,
            "unit": "ms",
            "extra": "target=staging budget=30000ms samples=[10280, 281, 151]"
          },
          {
            "name": "manuscripts-browse",
            "value": 151,
            "unit": "ms",
            "extra": "target=staging budget=10000ms samples=[1863, 150, 151]"
          },
          {
            "name": "catalogues-list",
            "value": 144,
            "unit": "ms",
            "extra": "target=staging budget=5000ms samples=[669, 144, 142]"
          },
          {
            "name": "decorations",
            "value": 286,
            "unit": "ms",
            "extra": "target=staging budget=60000ms samples=[23479, 286, 151]"
          },
          {
            "name": "additions",
            "value": 285,
            "unit": "ms",
            "extra": "target=staging budget=60000ms samples=[21041, 285, 154]"
          },
          {
            "name": "work-text",
            "value": 147,
            "unit": "ms",
            "extra": "target=staging budget=60000ms samples=[4213, 147, 147]"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Duncan Paterson",
            "username": "duncdrum",
            "email": "duncdrum@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "499ec367859e8bb032a006074444cc6267a2cc05",
          "message": "Merge pull request #147 from BetaMasaheft/dependabot/npm_and_yarn/cypress-16.5.1\n\nchore(deps-dev): bump cypress from 16.5.0 to 16.5.1",
          "timestamp": "2026-12-14T09:34:20Z",
          "url": "https://github.com/BetaMasaheft/betmas-e2e/commit/499ec367859e8bb032a006074444cc6267a2cc05"
        },
        "date": 1797755481432,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "catalog-hp1-smoke",
            "value": 8957,
            "unit": "ms",
            "extra": "target=staging stat=p95 budget=30000ms samples=[8957, 349, 345]"
          },
          {
            "name": "catalog-hp2-institutions",
            "value": 559,
            "unit": "ms",
            "extra": "target=staging stat=p95 budget=10000ms samples=[559, 511, 550]"
          },
          {
            "name": "catalog-hp4-bibliography",
            "value": 3728,
            "unit": "ms",
            "extra": "target=staging stat=p95 budget=30000ms samples=[3728, 345, 341]"
          },
          {
            "name": "newsearch-mss-filter",
            "value": 229,
            "unit": "ms",
            "extra": "target=staging budget=30000ms samples=[9231, 229, 229]"
          },
          {
            "name": "manuscripts-browse",
            "value": 230,
            "unit": "ms",
            "extra": "target=staging budget=10000ms samples=[1754, 230, 124]"
          },
          {
            "name": "catalogues-list",
            "value": 116,
            "unit": "ms",
            "extra": "target=staging budget=5000ms samples=[619, 116, 114]"
          },
          {
            "name": "decorations",
            "value": 229,
            "unit": "ms",
            "extra": "target=staging budget=60000ms samples=[21393, 229, 125]"
          },
          {
            "name": "additions",
            "value": 232,
            "unit": "ms",
            "extra": "target=staging budget=60000ms samples=[21534, 232, 129]"
          },
          {
            "name": "work-text",
            "value": 119,
            "unit": "ms",
            "extra": "target=staging budget=60000ms samples=[3944, 119, 117]"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Duncan Paterson",
            "username": "duncdrum",
            "email": "duncdrum@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "499ec367859e8bb032a006074444cc6267a2cc05",
          "message": "Merge pull request #147 from BetaMasaheft/dependabot/npm_and_yarn/cypress-16.5.1\n\nchore(deps-dev): bump cypress from 16.5.0 to 16.5.1",
          "timestamp": "2026-12-14T09:34:20Z",
          "url": "https://github.com/BetaMasaheft/betmas-e2e/commit/499ec367859e8bb032a006074444cc6267a2cc05"
        },
        "date": 1797844770635,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "catalog-hp1-smoke",
            "value": 8403,
            "unit": "ms",
            "extra": "target=staging stat=p95 budget=30000ms samples=[8403, 335, 332]"
          },
          {
            "name": "catalog-hp2-institutions",
            "value": 544,
            "unit": "ms",
            "extra": "target=staging stat=p95 budget=10000ms samples=[544, 511, 522]"
          },
          {
            "name": "catalog-hp4-bibliography",
            "value": 3241,
            "unit": "ms",
            "extra": "target=staging stat=p95 budget=30000ms samples=[3241, 335, 329]"
          },
          {
            "name": "newsearch-mss-filter",
            "value": 216,
            "unit": "ms",
            "extra": "target=staging budget=30000ms samples=[9654, 216, 116]"
          },
          {
            "name": "manuscripts-browse",
            "value": 117,
            "unit": "ms",
            "extra": "target=staging budget=10000ms samples=[1663, 117, 115]"
          },
          {
            "name": "catalogues-list",
            "value": 110,
            "unit": "ms",
            "extra": "target=staging budget=5000ms samples=[673, 110, 110]"
          },
          {
            "name": "decorations",
            "value": 117,
            "unit": "ms",
            "extra": "target=staging budget=60000ms samples=[21535, 115, 117]"
          },
          {
            "name": "additions",
            "value": 216,
            "unit": "ms",
            "extra": "target=staging budget=60000ms samples=[21846, 216, 117]"
          },
          {
            "name": "work-text",
            "value": 114,
            "unit": "ms",
            "extra": "target=staging budget=60000ms samples=[4240, 114, 114]"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Duncan Paterson",
            "username": "duncdrum",
            "email": "duncdrum@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "499ec367859e8bb032a006074444cc6267a2cc05",
          "message": "Merge pull request #147 from BetaMasaheft/dependabot/npm_and_yarn/cypress-16.5.1\n\nchore(deps-dev): bump cypress from 16.5.0 to 16.5.1",
          "timestamp": "2026-12-14T09:34:20Z",
          "url": "https://github.com/BetaMasaheft/betmas-e2e/commit/499ec367859e8bb032a006074444cc6267a2cc05"
        },
        "date": 1797931135436,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "catalog-hp1-smoke",
            "value": 9683,
            "unit": "ms",
            "extra": "target=staging stat=p95 budget=30000ms samples=[9683, 344, 338]"
          },
          {
            "name": "catalog-hp2-institutions",
            "value": 651,
            "unit": "ms",
            "extra": "target=staging stat=p95 budget=10000ms samples=[588, 522, 651]"
          },
          {
            "name": "catalog-hp4-bibliography",
            "value": 3598,
            "unit": "ms",
            "extra": "target=staging stat=p95 budget=30000ms samples=[3598, 341, 336]"
          },
          {
            "name": "newsearch-mss-filter",
            "value": 223,
            "unit": "ms",
            "extra": "target=staging budget=30000ms samples=[9270, 223, 120]"
          },
          {
            "name": "manuscripts-browse",
            "value": 220,
            "unit": "ms",
            "extra": "target=staging budget=10000ms samples=[1901, 220, 122]"
          },
          {
            "name": "catalogues-list",
            "value": 116,
            "unit": "ms",
            "extra": "target=staging budget=5000ms samples=[660, 116, 113]"
          },
          {
            "name": "decorations",
            "value": 225,
            "unit": "ms",
            "extra": "target=staging budget=60000ms samples=[22744, 225, 122]"
          },
          {
            "name": "additions",
            "value": 225,
            "unit": "ms",
            "extra": "target=staging budget=60000ms samples=[20525, 225, 122]"
          },
          {
            "name": "work-text",
            "value": 116,
            "unit": "ms",
            "extra": "target=staging budget=60000ms samples=[4176, 116, 116]"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Duncan Paterson",
            "username": "duncdrum",
            "email": "duncdrum@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "499ec367859e8bb032a006074444cc6267a2cc05",
          "message": "Merge pull request #147 from BetaMasaheft/dependabot/npm_and_yarn/cypress-16.5.1\n\nchore(deps-dev): bump cypress from 16.5.0 to 16.5.1",
          "timestamp": "2026-12-14T09:34:20Z",
          "url": "https://github.com/BetaMasaheft/betmas-e2e/commit/499ec367859e8bb032a006074444cc6267a2cc05"
        },
        "date": 1798016288990,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "catalog-hp1-smoke",
            "value": 9095,
            "unit": "ms",
            "extra": "target=staging stat=p95 budget=30000ms samples=[9095, 578, 573]"
          },
          {
            "name": "catalog-hp2-institutions",
            "value": 718,
            "unit": "ms",
            "extra": "target=staging stat=p95 budget=10000ms samples=[718, 681, 673]"
          },
          {
            "name": "catalog-hp4-bibliography",
            "value": 4123,
            "unit": "ms",
            "extra": "target=staging stat=p95 budget=30000ms samples=[4123, 574, 572]"
          },
          {
            "name": "newsearch-mss-filter",
            "value": 381,
            "unit": "ms",
            "extra": "target=staging budget=30000ms samples=[9246, 381, 199]"
          },
          {
            "name": "manuscripts-browse",
            "value": 198,
            "unit": "ms",
            "extra": "target=staging budget=10000ms samples=[2115, 198, 198]"
          },
          {
            "name": "catalogues-list",
            "value": 193,
            "unit": "ms",
            "extra": "target=staging budget=5000ms samples=[694, 193, 192]"
          },
          {
            "name": "decorations",
            "value": 199,
            "unit": "ms",
            "extra": "target=staging budget=60000ms samples=[23509, 198, 199]"
          },
          {
            "name": "additions",
            "value": 379,
            "unit": "ms",
            "extra": "target=staging budget=60000ms samples=[20688, 379, 205]"
          },
          {
            "name": "work-text",
            "value": 196,
            "unit": "ms",
            "extra": "target=staging budget=60000ms samples=[4570, 196, 195]"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Duncan Paterson",
            "username": "duncdrum",
            "email": "duncdrum@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "499ec367859e8bb032a006074444cc6267a2cc05",
          "message": "Merge pull request #147 from BetaMasaheft/dependabot/npm_and_yarn/cypress-16.5.1\n\nchore(deps-dev): bump cypress from 16.5.0 to 16.5.1",
          "timestamp": "2026-12-14T09:34:20Z",
          "url": "https://github.com/BetaMasaheft/betmas-e2e/commit/499ec367859e8bb032a006074444cc6267a2cc05"
        },
        "date": 1798103096320,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "catalog-hp1-smoke",
            "value": 8685,
            "unit": "ms",
            "extra": "target=staging stat=p95 budget=30000ms samples=[8685, 337, 331]"
          },
          {
            "name": "catalog-hp2-institutions",
            "value": 1033,
            "unit": "ms",
            "extra": "target=staging stat=p95 budget=10000ms samples=[1033, 651, 603]"
          },
          {
            "name": "catalog-hp4-bibliography",
            "value": 3644,
            "unit": "ms",
            "extra": "target=staging stat=p95 budget=30000ms samples=[3644, 335, 330]"
          },
          {
            "name": "newsearch-mss-filter",
            "value": 218,
            "unit": "ms",
            "extra": "target=staging budget=30000ms samples=[9100, 218, 118]"
          },
          {
            "name": "manuscripts-browse",
            "value": 218,
            "unit": "ms",
            "extra": "target=staging budget=10000ms samples=[1824, 218, 115]"
          },
          {
            "name": "catalogues-list",
            "value": 111,
            "unit": "ms",
            "extra": "target=staging budget=5000ms samples=[657, 111, 111]"
          },
          {
            "name": "decorations",
            "value": 117,
            "unit": "ms",
            "extra": "target=staging budget=60000ms samples=[21969, 117, 117]"
          },
          {
            "name": "additions",
            "value": 218,
            "unit": "ms",
            "extra": "target=staging budget=60000ms samples=[20317, 218, 120]"
          },
          {
            "name": "work-text",
            "value": 114,
            "unit": "ms",
            "extra": "target=staging budget=60000ms samples=[3871, 114, 113]"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Duncan Paterson",
            "username": "duncdrum",
            "email": "duncdrum@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "499ec367859e8bb032a006074444cc6267a2cc05",
          "message": "Merge pull request #147 from BetaMasaheft/dependabot/npm_and_yarn/cypress-16.5.1\n\nchore(deps-dev): bump cypress from 16.5.0 to 16.5.1",
          "timestamp": "2026-12-14T09:34:20Z",
          "url": "https://github.com/BetaMasaheft/betmas-e2e/commit/499ec367859e8bb032a006074444cc6267a2cc05"
        },
        "date": 1798190270593,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "catalog-hp1-smoke",
            "value": 8983,
            "unit": "ms",
            "extra": "target=staging stat=p95 budget=30000ms samples=[8983, 347, 344]"
          },
          {
            "name": "catalog-hp2-institutions",
            "value": 568,
            "unit": "ms",
            "extra": "target=staging stat=p95 budget=10000ms samples=[568, 564, 541]"
          },
          {
            "name": "catalog-hp4-bibliography",
            "value": 3551,
            "unit": "ms",
            "extra": "target=staging stat=p95 budget=30000ms samples=[3551, 347, 340]"
          },
          {
            "name": "newsearch-mss-filter",
            "value": 226,
            "unit": "ms",
            "extra": "target=staging budget=30000ms samples=[8728, 226, 120]"
          },
          {
            "name": "manuscripts-browse",
            "value": 223,
            "unit": "ms",
            "extra": "target=staging budget=10000ms samples=[1737, 223, 121]"
          },
          {
            "name": "catalogues-list",
            "value": 115,
            "unit": "ms",
            "extra": "target=staging budget=5000ms samples=[641, 115, 115]"
          },
          {
            "name": "decorations",
            "value": 122,
            "unit": "ms",
            "extra": "target=staging budget=60000ms samples=[25527, 122, 121]"
          },
          {
            "name": "additions",
            "value": 225,
            "unit": "ms",
            "extra": "target=staging budget=60000ms samples=[22055, 225, 123]"
          },
          {
            "name": "work-text",
            "value": 118,
            "unit": "ms",
            "extra": "target=staging budget=60000ms samples=[4062, 118, 118]"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Duncan Paterson",
            "username": "duncdrum",
            "email": "duncdrum@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "499ec367859e8bb032a006074444cc6267a2cc05",
          "message": "Merge pull request #147 from BetaMasaheft/dependabot/npm_and_yarn/cypress-16.5.1\n\nchore(deps-dev): bump cypress from 16.5.0 to 16.5.1",
          "timestamp": "2026-12-14T09:34:20Z",
          "url": "https://github.com/BetaMasaheft/betmas-e2e/commit/499ec367859e8bb032a006074444cc6267a2cc05"
        },
        "date": 1798275184022,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "catalog-hp1-smoke",
            "value": 9061,
            "unit": "ms",
            "extra": "target=staging stat=p95 budget=30000ms samples=[9061, 465, 461]"
          },
          {
            "name": "catalog-hp2-institutions",
            "value": 795,
            "unit": "ms",
            "extra": "target=staging stat=p95 budget=10000ms samples=[795, 685, 617]"
          },
          {
            "name": "catalog-hp4-bibliography",
            "value": 3648,
            "unit": "ms",
            "extra": "target=staging stat=p95 budget=30000ms samples=[3648, 462, 458]"
          },
          {
            "name": "newsearch-mss-filter",
            "value": 302,
            "unit": "ms",
            "extra": "target=staging budget=30000ms samples=[9085, 302, 162]"
          },
          {
            "name": "manuscripts-browse",
            "value": 162,
            "unit": "ms",
            "extra": "target=staging budget=10000ms samples=[1896, 162, 162]"
          },
          {
            "name": "catalogues-list",
            "value": 155,
            "unit": "ms",
            "extra": "target=staging budget=5000ms samples=[696, 155, 153]"
          },
          {
            "name": "decorations",
            "value": 161,
            "unit": "ms",
            "extra": "target=staging budget=60000ms samples=[22697, 160, 161]"
          },
          {
            "name": "additions",
            "value": 305,
            "unit": "ms",
            "extra": "target=staging budget=60000ms samples=[21908, 305, 164]"
          },
          {
            "name": "work-text",
            "value": 164,
            "unit": "ms",
            "extra": "target=staging budget=60000ms samples=[4121, 156, 164]"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Duncan Paterson",
            "username": "duncdrum",
            "email": "duncdrum@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "499ec367859e8bb032a006074444cc6267a2cc05",
          "message": "Merge pull request #147 from BetaMasaheft/dependabot/npm_and_yarn/cypress-16.5.1\n\nchore(deps-dev): bump cypress from 16.5.0 to 16.5.1",
          "timestamp": "2026-12-14T09:34:20Z",
          "url": "https://github.com/BetaMasaheft/betmas-e2e/commit/499ec367859e8bb032a006074444cc6267a2cc05"
        },
        "date": 1798362401112,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "catalog-hp1-smoke",
            "value": 9405,
            "unit": "ms",
            "extra": "target=staging stat=p95 budget=30000ms samples=[9405, 412, 409]"
          },
          {
            "name": "catalog-hp2-institutions",
            "value": 710,
            "unit": "ms",
            "extra": "target=staging stat=p95 budget=10000ms samples=[710, 577, 557]"
          },
          {
            "name": "catalog-hp4-bibliography",
            "value": 4036,
            "unit": "ms",
            "extra": "target=staging stat=p95 budget=30000ms samples=[4036, 409, 405]"
          },
          {
            "name": "newsearch-mss-filter",
            "value": 266,
            "unit": "ms",
            "extra": "target=staging budget=30000ms samples=[15728, 266, 143]"
          },
          {
            "name": "manuscripts-browse",
            "value": 267,
            "unit": "ms",
            "extra": "target=staging budget=10000ms samples=[9553, 267, 146]"
          },
          {
            "name": "catalogues-list",
            "value": 138,
            "unit": "ms",
            "extra": "target=staging budget=5000ms samples=[1094, 138, 136]"
          },
          {
            "name": "decorations",
            "value": 271,
            "unit": "ms",
            "extra": "target=staging budget=60000ms samples=[25201, 271, 145]"
          },
          {
            "name": "additions",
            "value": 267,
            "unit": "ms",
            "extra": "target=staging budget=60000ms samples=[36371, 267, 147]"
          },
          {
            "name": "work-text",
            "value": 141,
            "unit": "ms",
            "extra": "target=staging budget=60000ms samples=[4356, 140, 141]"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Duncan Paterson",
            "username": "duncdrum",
            "email": "duncdrum@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "499ec367859e8bb032a006074444cc6267a2cc05",
          "message": "Merge pull request #147 from BetaMasaheft/dependabot/npm_and_yarn/cypress-16.5.1\n\nchore(deps-dev): bump cypress from 16.5.0 to 16.5.1",
          "timestamp": "2026-12-14T09:34:20Z",
          "url": "https://github.com/BetaMasaheft/betmas-e2e/commit/499ec367859e8bb032a006074444cc6267a2cc05"
        },
        "date": 1798452174374,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "catalog-hp1-smoke",
            "value": 9330,
            "unit": "ms",
            "extra": "target=staging stat=p95 budget=30000ms samples=[9330, 378, 376]"
          },
          {
            "name": "catalog-hp2-institutions",
            "value": 637,
            "unit": "ms",
            "extra": "target=staging stat=p95 budget=10000ms samples=[637, 573, 563]"
          },
          {
            "name": "catalog-hp4-bibliography",
            "value": 3985,
            "unit": "ms",
            "extra": "target=staging stat=p95 budget=30000ms samples=[3985, 374, 372]"
          },
          {
            "name": "newsearch-mss-filter",
            "value": 249,
            "unit": "ms",
            "extra": "target=staging budget=30000ms samples=[10080, 249, 248]"
          },
          {
            "name": "manuscripts-browse",
            "value": 252,
            "unit": "ms",
            "extra": "target=staging budget=10000ms samples=[1799, 252, 247]"
          },
          {
            "name": "catalogues-list",
            "value": 125,
            "unit": "ms",
            "extra": "target=staging budget=5000ms samples=[640, 125, 125]"
          },
          {
            "name": "decorations",
            "value": 253,
            "unit": "ms",
            "extra": "target=staging budget=60000ms samples=[22781, 253, 251]"
          },
          {
            "name": "additions",
            "value": 251,
            "unit": "ms",
            "extra": "target=staging budget=60000ms samples=[20908, 251, 138]"
          },
          {
            "name": "work-text",
            "value": 131,
            "unit": "ms",
            "extra": "target=staging budget=60000ms samples=[4460, 131, 130]"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Duncan Paterson",
            "username": "duncdrum",
            "email": "duncdrum@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "499ec367859e8bb032a006074444cc6267a2cc05",
          "message": "Merge pull request #147 from BetaMasaheft/dependabot/npm_and_yarn/cypress-16.5.1\n\nchore(deps-dev): bump cypress from 16.5.0 to 16.5.1",
          "timestamp": "2026-12-14T09:34:20Z",
          "url": "https://github.com/BetaMasaheft/betmas-e2e/commit/499ec367859e8bb032a006074444cc6267a2cc05"
        },
        "date": 1798623632210,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "catalog-hp1-smoke",
            "value": 9982,
            "unit": "ms",
            "extra": "target=staging stat=p95 budget=30000ms samples=[9982, 310, 308]"
          },
          {
            "name": "catalog-hp2-institutions",
            "value": 653,
            "unit": "ms",
            "extra": "target=staging stat=p95 budget=10000ms samples=[596, 556, 653]"
          },
          {
            "name": "catalog-hp4-bibliography",
            "value": 3795,
            "unit": "ms",
            "extra": "target=staging stat=p95 budget=30000ms samples=[3795, 308, 304]"
          },
          {
            "name": "newsearch-mss-filter",
            "value": 206,
            "unit": "ms",
            "extra": "target=staging budget=30000ms samples=[10538, 204, 206]"
          },
          {
            "name": "manuscripts-browse",
            "value": 205,
            "unit": "ms",
            "extra": "target=staging budget=10000ms samples=[1698, 205, 112]"
          },
          {
            "name": "catalogues-list",
            "value": 104,
            "unit": "ms",
            "extra": "target=staging budget=5000ms samples=[634, 104, 104]"
          },
          {
            "name": "decorations",
            "value": 206,
            "unit": "ms",
            "extra": "target=staging budget=60000ms samples=[24036, 206, 205]"
          },
          {
            "name": "additions",
            "value": 202,
            "unit": "ms",
            "extra": "target=staging budget=60000ms samples=[21235, 202, 115]"
          },
          {
            "name": "work-text",
            "value": 107,
            "unit": "ms",
            "extra": "target=staging budget=60000ms samples=[4177, 107, 107]"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Duncan Paterson",
            "username": "duncdrum",
            "email": "duncdrum@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "499ec367859e8bb032a006074444cc6267a2cc05",
          "message": "Merge pull request #147 from BetaMasaheft/dependabot/npm_and_yarn/cypress-16.5.1\n\nchore(deps-dev): bump cypress from 16.5.0 to 16.5.1",
          "timestamp": "2026-12-14T09:34:20Z",
          "url": "https://github.com/BetaMasaheft/betmas-e2e/commit/499ec367859e8bb032a006074444cc6267a2cc05"
        },
        "date": 1798710039860,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "catalog-hp1-smoke",
            "value": 9029,
            "unit": "ms",
            "extra": "target=staging stat=p95 budget=30000ms samples=[9029, 319, 320]"
          },
          {
            "name": "catalog-hp2-institutions",
            "value": 1153,
            "unit": "ms",
            "extra": "target=staging stat=p95 budget=10000ms samples=[514, 1153, 608]"
          },
          {
            "name": "catalog-hp4-bibliography",
            "value": 3665,
            "unit": "ms",
            "extra": "target=staging stat=p95 budget=30000ms samples=[3665, 315, 311]"
          },
          {
            "name": "newsearch-mss-filter",
            "value": 209,
            "unit": "ms",
            "extra": "target=staging budget=30000ms samples=[8959, 209, 209]"
          },
          {
            "name": "manuscripts-browse",
            "value": 209,
            "unit": "ms",
            "extra": "target=staging budget=10000ms samples=[1767, 209, 207]"
          },
          {
            "name": "catalogues-list",
            "value": 106,
            "unit": "ms",
            "extra": "target=staging budget=5000ms samples=[615, 106, 105]"
          },
          {
            "name": "decorations",
            "value": 241,
            "unit": "ms",
            "extra": "target=staging budget=60000ms samples=[23019, 210, 241]"
          },
          {
            "name": "additions",
            "value": 215,
            "unit": "ms",
            "extra": "target=staging budget=60000ms samples=[20777, 213, 215]"
          },
          {
            "name": "work-text",
            "value": 109,
            "unit": "ms",
            "extra": "target=staging budget=60000ms samples=[4263, 109, 108]"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Duncan Paterson",
            "username": "duncdrum",
            "email": "duncdrum@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "499ec367859e8bb032a006074444cc6267a2cc05",
          "message": "Merge pull request #147 from BetaMasaheft/dependabot/npm_and_yarn/cypress-16.5.1\n\nchore(deps-dev): bump cypress from 16.5.0 to 16.5.1",
          "timestamp": "2026-12-14T09:34:20Z",
          "url": "https://github.com/BetaMasaheft/betmas-e2e/commit/499ec367859e8bb032a006074444cc6267a2cc05"
        },
        "date": 1798797567478,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "catalog-hp1-smoke",
            "value": 9478,
            "unit": "ms",
            "extra": "target=staging stat=p95 budget=30000ms samples=[9478, 361, 359]"
          },
          {
            "name": "catalog-hp2-institutions",
            "value": 776,
            "unit": "ms",
            "extra": "target=staging stat=p95 budget=10000ms samples=[776, 563, 703]"
          },
          {
            "name": "catalog-hp4-bibliography",
            "value": 3852,
            "unit": "ms",
            "extra": "target=staging stat=p95 budget=30000ms samples=[3852, 362, 355]"
          },
          {
            "name": "newsearch-mss-filter",
            "value": 238,
            "unit": "ms",
            "extra": "target=staging budget=30000ms samples=[9443, 238, 236]"
          },
          {
            "name": "manuscripts-browse",
            "value": 240,
            "unit": "ms",
            "extra": "target=staging budget=10000ms samples=[1768, 240, 236]"
          },
          {
            "name": "catalogues-list",
            "value": 121,
            "unit": "ms",
            "extra": "target=staging budget=5000ms samples=[686, 121, 119]"
          },
          {
            "name": "decorations",
            "value": 239,
            "unit": "ms",
            "extra": "target=staging budget=60000ms samples=[24382, 239, 237]"
          },
          {
            "name": "additions",
            "value": 240,
            "unit": "ms",
            "extra": "target=staging budget=60000ms samples=[21827, 240, 133]"
          },
          {
            "name": "work-text",
            "value": 125,
            "unit": "ms",
            "extra": "target=staging budget=60000ms samples=[4425, 125, 122]"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Duncan Paterson",
            "username": "duncdrum",
            "email": "duncdrum@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "499ec367859e8bb032a006074444cc6267a2cc05",
          "message": "Merge pull request #147 from BetaMasaheft/dependabot/npm_and_yarn/cypress-16.5.1\n\nchore(deps-dev): bump cypress from 16.5.0 to 16.5.1",
          "timestamp": "2026-12-14T09:34:20Z",
          "url": "https://github.com/BetaMasaheft/betmas-e2e/commit/499ec367859e8bb032a006074444cc6267a2cc05"
        },
        "date": 1798881986855,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "catalog-hp1-smoke",
            "value": 10421,
            "unit": "ms",
            "extra": "target=staging stat=p95 budget=30000ms samples=[10421, 320, 319]"
          },
          {
            "name": "catalog-hp2-institutions",
            "value": 583,
            "unit": "ms",
            "extra": "target=staging stat=p95 budget=10000ms samples=[583, 488, 503]"
          },
          {
            "name": "catalog-hp4-bibliography",
            "value": 3625,
            "unit": "ms",
            "extra": "target=staging stat=p95 budget=30000ms samples=[3625, 319, 313]"
          },
          {
            "name": "newsearch-mss-filter",
            "value": 206,
            "unit": "ms",
            "extra": "target=staging budget=30000ms samples=[9195, 206, 114]"
          },
          {
            "name": "manuscripts-browse",
            "value": 208,
            "unit": "ms",
            "extra": "target=staging budget=10000ms samples=[1720, 208, 112]"
          },
          {
            "name": "catalogues-list",
            "value": 106,
            "unit": "ms",
            "extra": "target=staging budget=5000ms samples=[645, 106, 106]"
          },
          {
            "name": "decorations",
            "value": 113,
            "unit": "ms",
            "extra": "target=staging budget=60000ms samples=[23387, 113, 112]"
          },
          {
            "name": "additions",
            "value": 209,
            "unit": "ms",
            "extra": "target=staging budget=60000ms samples=[20572, 209, 115]"
          },
          {
            "name": "work-text",
            "value": 109,
            "unit": "ms",
            "extra": "target=staging budget=60000ms samples=[4029, 109, 108]"
          }
        ]
      }
    ]
  }
}